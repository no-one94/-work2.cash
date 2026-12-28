import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { handleFirestoreError, OperationType } from "../lib/firestoreError";

export type BuddyPostType = "buddy_goal" | "mentor_offer" | "review_request";

export interface BuddyCheckin {
  id: string;
  ownerId: string;
  displayName: string;
  postType: BuddyPostType;
  skillFocus: string;
  goalText: string;
  commitmentDays: number;
  certificateBadge: string;
  isActive: boolean;
  createdAtMs: number;
  updatedAtMs: number;
  isLocalOnly?: boolean;
}

export interface CreateBuddyCheckinInput {
  displayName: string;
  postType: BuddyPostType;
  skillFocus: string;
  goalText: string;
  commitmentDays: number;
  certificateBadge: string;
}

const LOCAL_BUDDY_KEY = "saedni_local_buddy_pledges_v1";

function clip(value: string, max: number, fallback = ""): string {
  const cleaned = (value ?? "").trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, max);
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function createCheckinId(): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `buddy_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, "_");
}

function toMs(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === "number" && Number.isFinite(val)) return val;
  return Date.now();
}

export async function loadCommunityCheckins(): Promise<BuddyCheckin[]> {
  const path = "buddyCheckins";
  try {
    const q = query(
      collection(db, "buddyCheckins"),
      where("isActive", "==", true),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          ownerId: String(data.ownerId ?? ""),
          displayName: String(data.displayName ?? "عضو ساعدني"),
          postType: (data.postType as BuddyPostType) || "buddy_goal",
          skillFocus: String(data.skillFocus ?? ""),
          goalText: String(data.goalText ?? ""),
          commitmentDays: Number(data.commitmentDays ?? 3),
          certificateBadge: String(data.certificateBadge ?? ""),
          isActive: Boolean(data.isActive ?? true),
          createdAtMs: toMs(data.createdAt),
          updatedAtMs: toMs(data.updatedAt),
        } satisfies BuddyCheckin;
      })
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createCommunityCheckin(
  uid: string,
  input: CreateBuddyCheckinInput
): Promise<BuddyCheckin> {
  const id = createCheckinId();
  const path = `buddyCheckins/${id}`;
  const cleanDisplayName = clip(input.displayName, 80, "عضو ساعدني");
  const cleanSkill = clip(input.skillFocus, 100, "تطوير المهارات والعمل الحر");
  const cleanGoal = clip(input.goalText, 500);
  if (cleanGoal.length < 5) {
    throw new Error("يرجى كتابة هدف أو طلب مراجعة واضح (5 أحرف على الأقل).");
  }
  const cleanBadge = clip(input.certificateBadge, 120, "");
  const cleanDays = clampInt(input.commitmentDays, 1, 30);

  try {
    await setDoc(doc(db, "buddyCheckins", id), {
      ownerId: uid,
      displayName: cleanDisplayName,
      postType: input.postType,
      skillFocus: cleanSkill,
      goalText: cleanGoal,
      commitmentDays: cleanDays,
      certificateBadge: cleanBadge,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const now = Date.now();
    return {
      id,
      ownerId: uid,
      displayName: cleanDisplayName,
      postType: input.postType,
      skillFocus: cleanSkill,
      goalText: cleanGoal,
      commitmentDays: cleanDays,
      certificateBadge: cleanBadge,
      isActive: true,
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCommunityCheckinGoal(
  checkinId: string,
  updates: { goalText: string; certificateBadge: string; isActive: boolean }
): Promise<void> {
  const path = `buddyCheckins/${checkinId}`;
  const cleanGoal = clip(updates.goalText, 500);
  if (cleanGoal.length < 5) {
    throw new Error("يرجى كتابة نص لا يقل عن 5 أحرف.");
  }
  try {
    await updateDoc(doc(db, "buddyCheckins", checkinId), {
      goalText: cleanGoal,
      certificateBadge: clip(updates.certificateBadge, 120, ""),
      isActive: updates.isActive,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCommunityCheckin(checkinId: string): Promise<void> {
  const path = `buddyCheckins/${checkinId}`;
  try {
    await deleteDoc(doc(db, "buddyCheckins", checkinId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function loadLocalBuddyCheckins(): BuddyCheckin[] {
  try {
    const raw = localStorage.getItem(LOCAL_BUDDY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalBuddyCheckin(input: CreateBuddyCheckinInput): BuddyCheckin {
  const cleanGoal = clip(input.goalText, 500);
  if (cleanGoal.length < 5) {
    throw new Error("يرجى كتابة هدف أو تعهّد واضح (5 أحرف على الأقل).");
  }
  const now = Date.now();
  const item: BuddyCheckin = {
    id: createCheckinId(),
    ownerId: "local",
    displayName: clip(input.displayName, 80, "تعهّدي الشخصي"),
    postType: input.postType,
    skillFocus: clip(input.skillFocus, 100, "تطوير المهارات"),
    goalText: cleanGoal,
    commitmentDays: clampInt(input.commitmentDays, 1, 30),
    certificateBadge: clip(input.certificateBadge, 120, ""),
    isActive: true,
    createdAtMs: now,
    updatedAtMs: now,
    isLocalOnly: true,
  };
  const next = [item, ...loadLocalBuddyCheckins()].slice(0, 20);
  try {
    localStorage.setItem(LOCAL_BUDDY_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return item;
}

export function removeLocalBuddyCheckin(id: string): BuddyCheckin[] {
  const next = loadLocalBuddyCheckins().filter((c) => c.id !== id);
  try {
    localStorage.setItem(LOCAL_BUDDY_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}
