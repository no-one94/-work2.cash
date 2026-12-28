import type { User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { handleFirestoreError, OperationType } from "../lib/firestoreError";
import { markHasJoinedBuddyLocal } from "./userBadgesService";

export type BuddyPairStatus = "searching" | "active" | "completed" | "archived";

export interface BuddyProgress {
  currentAmount: number;
  targetAmount: number;
  completedTasks: number;
}

export interface BuddyPair {
  id: string;
  user1Id: string;
  user1Name: string;
  user1Avatar: string;
  user2Id: string;
  user2Name: string;
  user2Avatar: string;
  sharedGoal: string;
  status: BuddyPairStatus;
  createdAtMs: number;
  lastActiveMs: number;
  user1Progress: BuddyProgress;
  user2Progress: BuddyProgress;
}

export interface BuddyPairMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestampMs: number;
  isRead: boolean;
}

function clip(value: string, max: number, fallback = ""): string {
  const cleaned = (value ?? "").trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, max);
}

function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value * 100) / 100));
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function safeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, "_");
}

function toMs(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === "number" && Number.isFinite(val)) return val;
  return Date.now();
}

function sanitizeAvatar(url: string | null | undefined): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed.startsWith("https://")) return "";
  return trimmed.slice(0, 400);
}

function normalizeProgress(raw: unknown): BuddyProgress {
  const rec = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    currentAmount: clampNumber(Number(rec.currentAmount ?? 0), 0, 5000),
    targetAmount: clampNumber(Number(rec.targetAmount ?? 50), 5, 5000),
    completedTasks: clampInt(Number(rec.completedTasks ?? 0), 0, 500),
  };
}

function mapDocToBuddyPair(id: string, data: Record<string, unknown>): BuddyPair {
  return {
    id,
    user1Id: String(data.user1Id ?? ""),
    user1Name: String(data.user1Name ?? "عضو ساعدني"),
    user1Avatar: String(data.user1Avatar ?? ""),
    user2Id: String(data.user2Id ?? ""),
    user2Name: String(data.user2Name ?? ""),
    user2Avatar: String(data.user2Avatar ?? ""),
    sharedGoal: String(data.sharedGoal ?? "تحقيق أول 50$ من العمل الحر"),
    status: (data.status as BuddyPairStatus) || "searching",
    createdAtMs: toMs(data.createdAt),
    lastActiveMs: toMs(data.lastActive),
    user1Progress: normalizeProgress(data.user1Progress),
    user2Progress: normalizeProgress(data.user2Progress),
  };
}

function reportSnapshotError(
  error: unknown,
  op: OperationType,
  path: string,
  onError: (err: Error) => void
) {
  try {
    handleFirestoreError(error, op, path);
  } catch (wrapped) {
    onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
  }
}

export function subscribeUserBuddyPair(
  uid: string,
  onPair: (pair: BuddyPair | null) => void,
  onError: (err: Error) => void
): () => void {
  const mapAsUser1 = new Map<string, BuddyPair>();
  const mapAsUser2 = new Map<string, BuddyPair>();

  const emitBestPair = () => {
    const merged = new Map<string, BuddyPair>([...mapAsUser1, ...mapAsUser2]);
    const candidates = Array.from(merged.values()).filter((p) => p.status !== "archived");
    if (candidates.length === 0) {
      onPair(null);
      return;
    }
    const rank: Record<BuddyPairStatus, number> = {
      active: 3,
      searching: 2,
      completed: 1,
      archived: 0,
    };
    candidates.sort((a, b) => {
      const statusDiff = rank[b.status] - rank[a.status];
      if (statusDiff !== 0) return statusDiff;
      return b.lastActiveMs - a.lastActiveMs;
    });
    onPair(candidates[0]);
  };

  const q1 = query(
    collection(db, "buddyPairs"),
    where("user1Id", "==", uid),
    limit(10)
  );
  const q2 = query(
    collection(db, "buddyPairs"),
    where("user2Id", "==", uid),
    limit(10)
  );

  const unsub1 = onSnapshot(
    q1,
    (snap) => {
      mapAsUser1.clear();
      for (const d of snap.docs) {
        mapAsUser1.set(d.id, mapDocToBuddyPair(d.id, d.data() as Record<string, unknown>));
      }
      emitBestPair();
    },
    (err) => reportSnapshotError(err, OperationType.LIST, "buddyPairs", onError)
  );

  const unsub2 = onSnapshot(
    q2,
    (snap) => {
      mapAsUser2.clear();
      for (const d of snap.docs) {
        mapAsUser2.set(d.id, mapDocToBuddyPair(d.id, d.data() as Record<string, unknown>));
      }
      emitBestPair();
    },
    (err) => reportSnapshotError(err, OperationType.LIST, "buddyPairs", onError)
  );

  return () => {
    unsub1();
    unsub2();
  };
}

export async function startOrJoinBuddyMatch(
  user: User,
  input: {
    sharedGoal: string;
    targetAmount: number;
    currentAmount: number;
    completedTasks: number;
  }
): Promise<BuddyPair> {
  const cleanGoal = clip(input.sharedGoal, 200);
  if (cleanGoal.length < 3) {
    throw new Error("يرجى كتابة هدف مشترك واضح (3 أحرف على الأقل).");
  }

  const myName = clip(user.displayName || user.email?.split("@")[0] || "عضو ساعدني", 80, "عضو ساعدني");
  const myAvatar = sanitizeAvatar(user.photoURL);
  const myProgress: BuddyProgress = {
    currentAmount: clampNumber(input.currentAmount, 0, 5000),
    targetAmount: clampNumber(input.targetAmount, 5, 5000),
    completedTasks: clampInt(input.completedTasks, 0, 500),
  };

  // Prevent duplicate open pairs for the same user
  try {
    const [own1, own2] = await Promise.all([
      getDocs(query(collection(db, "buddyPairs"), where("user1Id", "==", user.uid), limit(5))),
      getDocs(query(collection(db, "buddyPairs"), where("user2Id", "==", user.uid), limit(5))),
    ]);
    for (const d of [...own1.docs, ...own2.docs]) {
      const existing = mapDocToBuddyPair(d.id, d.data() as Record<string, unknown>);
      if (existing.status === "active" || existing.status === "searching") {
        markHasJoinedBuddyLocal();
        return existing;
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, "buddyPairs");
  }

  // Search for a waiting peer
  let waitingCandidate: BuddyPair | null = null;
  try {
    const searchSnap = await getDocs(
      query(collection(db, "buddyPairs"), where("status", "==", "searching"), limit(10))
    );
    const others = searchSnap.docs
      .map((d) => mapDocToBuddyPair(d.id, d.data() as Record<string, unknown>))
      .filter((p) => p.user1Id !== user.uid && p.user2Id === "")
      .sort((a, b) => a.createdAtMs - b.createdAtMs);
    if (others.length > 0) {
      waitingCandidate = others[0];
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, "buddyPairs");
  }

  if (waitingCandidate) {
    const joinPath = `buddyPairs/${waitingCandidate.id}`;
    try {
      await updateDoc(doc(db, "buddyPairs", waitingCandidate.id), {
        user2Id: user.uid,
        user2Name: myName,
        user2Avatar: myAvatar,
        user2Progress: myProgress,
        status: "active",
        lastActive: serverTimestamp(),
      });
      markHasJoinedBuddyLocal();
      return {
        ...waitingCandidate,
        user2Id: user.uid,
        user2Name: myName,
        user2Avatar: myAvatar,
        user2Progress: myProgress,
        status: "active",
        lastActiveMs: Date.now(),
      };
    } catch {
      // Another user may have matched with this candidate simultaneously; fall through to create own search doc
    }
  }

  const pairId = safeId("pair");
  const createPath = `buddyPairs/${pairId}`;
  const zeroPeerProgress: BuddyProgress = {
    currentAmount: 0,
    targetAmount: myProgress.targetAmount,
    completedTasks: 0,
  };

  try {
    await setDoc(doc(db, "buddyPairs", pairId), {
      id: pairId,
      user1Id: user.uid,
      user1Name: myName,
      user1Avatar: myAvatar,
      user2Id: "",
      user2Name: "",
      user2Avatar: "",
      sharedGoal: cleanGoal,
      status: "searching",
      createdAt: serverTimestamp(),
      lastActive: serverTimestamp(),
      user1Progress: myProgress,
      user2Progress: zeroPeerProgress,
    });

    markHasJoinedBuddyLocal();
    const now = Date.now();
    return {
      id: pairId,
      user1Id: user.uid,
      user1Name: myName,
      user1Avatar: myAvatar,
      user2Id: "",
      user2Name: "",
      user2Avatar: "",
      sharedGoal: cleanGoal,
      status: "searching",
      createdAtMs: now,
      lastActiveMs: now,
      user1Progress: myProgress,
      user2Progress: zeroPeerProgress,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, createPath);
  }
}

export async function cancelBuddySearch(pairId: string): Promise<void> {
  const path = `buddyPairs/${pairId}`;
  try {
    await deleteDoc(doc(db, "buddyPairs", pairId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function syncMyBuddyProgress(
  pairId: string,
  slot: "user1" | "user2",
  progress: BuddyProgress
): Promise<void> {
  const path = `buddyPairs/${pairId}`;
  const cleanProgress: BuddyProgress = {
    currentAmount: clampNumber(progress.currentAmount, 0, 5000),
    targetAmount: clampNumber(progress.targetAmount, 5, 5000),
    completedTasks: clampInt(progress.completedTasks, 0, 500),
  };
  const fieldName = slot === "user1" ? "user1Progress" : "user2Progress";
  try {
    await updateDoc(doc(db, "buddyPairs", pairId), {
      [fieldName]: cleanProgress,
      lastActive: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function archiveOrCompleteBuddyPair(
  pairId: string,
  nextStatus: "completed" | "archived"
): Promise<void> {
  const path = `buddyPairs/${pairId}`;
  try {
    await updateDoc(doc(db, "buddyPairs", pairId), {
      status: nextStatus,
      lastActive: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeBuddyMessages(
  pairId: string,
  onMessages: (messages: BuddyPairMessage[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = `buddyPairs/${pairId}/messages`;
  const q = query(
    collection(db, "buddyPairs", pairId, "messages"),
    orderBy("timestamp", "asc"),
    limit(60)
  );

  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          senderId: String(data.senderId ?? ""),
          senderName: String(data.senderName ?? "رفيق"),
          text: String(data.text ?? ""),
          timestampMs: toMs(data.timestamp),
          isRead: Boolean(data.isRead),
        } satisfies BuddyPairMessage;
      });
      onMessages(list);
    },
    (err) => reportSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function sendBuddyMessage(
  pairId: string,
  senderId: string,
  senderName: string,
  text: string
): Promise<BuddyPairMessage> {
  const cleanText = clip(text, 1000);
  if (!cleanText) {
    throw new Error("لا يمكن إرسال رسالة فارغة.");
  }
  const cleanName = clip(senderName, 80, "عضو ساعدني");
  const messageId = safeId("msg");
  const path = `buddyPairs/${pairId}/messages/${messageId}`;

  try {
    await setDoc(doc(db, "buddyPairs", pairId, "messages", messageId), {
      id: messageId,
      senderId,
      senderName: cleanName,
      text: cleanText,
      timestamp: serverTimestamp(),
      isRead: false,
    });
    return {
      id: messageId,
      senderId,
      senderName: cleanName,
      text: cleanText,
      timestampMs: Date.now(),
      isRead: false,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function markBuddyMessagesRead(
  pairId: string,
  messageIds: string[]
): Promise<void> {
  if (messageIds.length === 0) return;
  const path = `buddyPairs/${pairId}/messages`;
  try {
    const batch = writeBatch(db);
    for (const id of messageIds.slice(0, 20)) {
      batch.update(doc(db, "buddyPairs", pairId, "messages", id), { isRead: true });
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function submitBuddySafetyReport(
  reporterId: string,
  pairId: string,
  reason: string,
  details: string,
  alsoArchive = true
): Promise<void> {
  const cleanReason = clip(reason, 120, "سلوك غير لائق");
  if (cleanReason.length < 2) {
    throw new Error("يرجى اختيار سبب البلاغ.");
  }
  const cleanDetails = clip(details, 600, "");
  const reportId = safeId("rep");
  const path = `buddyReports/${reportId}`;

  try {
    await setDoc(doc(db, "buddyReports", reportId), {
      reporterId,
      pairId,
      reason: cleanReason,
      details: cleanDetails,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }

  if (alsoArchive) {
    try {
      await archiveOrCompleteBuddyPair(pairId, "archived");
    } catch {
      // Best-effort archive after successful report submission
    }
  }
}
