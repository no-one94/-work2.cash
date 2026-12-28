import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { handleFirestoreError, OperationType } from "../lib/firestoreError";
import type {
  CoachMessage,
  EarningEntry,
  GeneratedPlanResponse,
  PlanConfigInput,
  StoredPlan,
  StoredStep,
} from "../types/plan";

const MAX_TITLE = 160;
const MAX_LABEL = 160;
const MAX_SHORT = 80;
const MAX_SUMMARY = 2500;
const MAX_SAFETY = 1200;
const MAX_STEP_TITLE = 200;
const MAX_PLATFORM = 120;
const MAX_URL = 300;
const MAX_INSTRUCTIONS = 2500;
const MAX_TEMPLATE = 2000;
const MAX_TIP = 1000;
const MAX_NOTE = 300;
const MAX_CHAT = 4500;

function clip(value: string, max: number, fallback = ""): string {
  const cleaned = (value ?? "").trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, max);
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function createId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, "_");
}

export async function ensureUserWorkspace(uid: string, displayName: string): Promise<void> {
  const userPath = `users/${uid}`;
  try {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    const safeName = clip(displayName, 100, "مستخدم ساعدني");
    if (!snap.exists()) {
      await setDoc(ref, {
        uid,
        displayName: safeName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function loadUserPlans(uid: string): Promise<StoredPlan[]> {
  const path = `users/${uid}/plans`;
  try {
    const q = query(
      collection(db, "users", uid, "plans"),
      where("ownerId", "==", uid),
      orderBy("createdAt", "desc"),
      limit(15)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoredPlan, "id">),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createPlanWithSteps(
  uid: string,
  config: PlanConfigInput,
  generated: GeneratedPlanResponse
): Promise<{ plan: StoredPlan; steps: StoredStep[] }> {
  const planId = createId("plan");
  const planPath = `users/${uid}/plans/${planId}`;
  try {
    const batch = writeBatch(db);
    const planRef = doc(db, "users", uid, "plans", planId);

    const planPayload = {
      ownerId: uid,
      planTitle: clip(generated.planTitle, MAX_TITLE, "خطة الـ 3 أيام للعمل أونلاين"),
      expenseLabel: clip(config.expenseLabel, MAX_LABEL, "مصاريف شهرية عاجلة"),
      targetAmount: clamp(Number(config.targetAmount), 5, 5000),
      capitalBudget: clamp(Number(config.capitalBudget), 0, 5),
      dailyHours: clip(config.dailyHours, MAX_SHORT, "4-6 ساعات"),
      device: clip(config.device, MAX_SHORT, "هاتف أو كمبيوتر"),
      languageLevel: clip(config.languageLevel, MAX_SHORT, "متوسط"),
      payoutMethod: clip(config.payoutMethod, MAX_SHORT, "PayPal"),
      summary: clip(generated.summary, MAX_SUMMARY, "خطة عملية موزعة على ثلاثة أيام."),
      safetyReminder: clip(
        generated.safetyReminder,
        MAX_SAFETY,
        "تجنب دفع أي رسوم مسبقة فوق 5 دولارات أو مشاركة بياناتك البنكية."
      ),
      status: "active" as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    batch.set(planRef, planPayload);

    const createdSteps: StoredStep[] = [];
    let globalOrder = 0;

    for (const day of generated.days.slice(0, 3)) {
      const dayNumber = clamp(Math.round(Number(day.dayNumber)), 1, 3);
      for (const step of (day.steps || []).slice(0, 8)) {
        const stepId = createId(`d${dayNumber}_s${globalOrder}`);
        const stepRef = doc(db, "users", uid, "plans", planId, "steps", stepId);
        const stepPayload = {
          ownerId: uid,
          planId,
          dayNumber,
          stepOrder: globalOrder,
          title: clip(step.title, MAX_STEP_TITLE, "خطوة تنفيذية"),
          platformName: clip(step.platformName, MAX_PLATFORM, "منصة عمل حر"),
          platformUrl: clip(step.platformUrl, MAX_URL, "https://khamsat.com"),
          estimatedMinutes: clamp(Math.round(Number(step.estimatedMinutes) || 30), 5, 720),
          expectedEarningUsd: clamp(Number(step.expectedEarningUsd) || 0, 0, 5000),
          capitalCostUsd: clamp(Number(step.capitalCostUsd) || 0, 0, 5),
          instructions: clip(step.instructions, MAX_INSTRUCTIONS, "نفذ المهمة وفق إرشادات المنصة."),
          quickTemplate: clip(step.quickTemplate || "", MAX_TEMPLATE, ""),
          verificationTip: clip(step.verificationTip || "", MAX_TIP, ""),
          completed: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        batch.set(stepRef, stepPayload);
        createdSteps.push({ id: stepId, ...stepPayload });
        globalOrder += 1;
      }
    }

    await batch.commit();

    return {
      plan: { id: planId, ...planPayload },
      steps: createdSteps,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, planPath);
  }
}

export async function loadPlanDetails(
  uid: string,
  planId: string
): Promise<{ steps: StoredStep[]; earnings: EarningEntry[]; messages: CoachMessage[] }> {
  const basePath = `users/${uid}/plans/${planId}`;
  try {
    const stepsQuery = query(
      collection(db, "users", uid, "plans", planId, "steps"),
      where("ownerId", "==", uid),
      where("planId", "==", planId),
      orderBy("stepOrder", "asc"),
      limit(50)
    );
    const earningsQuery = query(
      collection(db, "users", uid, "plans", planId, "earnings"),
      where("ownerId", "==", uid),
      where("planId", "==", planId),
      orderBy("createdAt", "desc"),
      limit(100)
    );
    const messagesQuery = query(
      collection(db, "users", uid, "plans", planId, "coachMessages"),
      where("ownerId", "==", uid),
      where("planId", "==", planId),
      orderBy("createdAt", "asc"),
      limit(60)
    );

    const [stepsSnap, earningsSnap, messagesSnap] = await Promise.all([
      getDocs(stepsQuery),
      getDocs(earningsQuery),
      getDocs(messagesQuery),
    ]);

    return {
      steps: stepsSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<StoredStep, "id">),
      })),
      earnings: earningsSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EarningEntry, "id">),
      })),
      messages: messagesSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<CoachMessage, "id">),
      })),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, basePath);
  }
}

export async function toggleStepCompleted(
  uid: string,
  planId: string,
  stepId: string,
  completed: boolean
): Promise<void> {
  const path = `users/${uid}/plans/${planId}/steps/${stepId}`;
  try {
    await updateDoc(doc(db, "users", uid, "plans", planId, "steps", stepId), {
      completed,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function markPlanCompleted(uid: string, planId: string): Promise<void> {
  const path = `users/${uid}/plans/${planId}`;
  try {
    await updateDoc(doc(db, "users", uid, "plans", planId), {
      status: "completed",
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deletePlanRecord(uid: string, planId: string): Promise<void> {
  const path = `users/${uid}/plans/${planId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "plans", planId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function addEarningEntry(
  uid: string,
  planId: string,
  entry: {
    entryType: "earning" | "capital";
    amountUsd: number;
    platformName: string;
    note: string;
    dayNumber: number;
  }
): Promise<EarningEntry> {
  const entryId = createId("earn");
  const path = `users/${uid}/plans/${planId}/earnings/${entryId}`;
  try {
    const payload = {
      ownerId: uid,
      planId,
      entryType: entry.entryType,
      amountUsd: clamp(Number(entry.amountUsd), 0.1, 5000),
      platformName: clip(entry.platformName, MAX_PLATFORM, "منصة إلكترونية"),
      note: clip(entry.note, MAX_NOTE, ""),
      dayNumber: clamp(Math.round(Number(entry.dayNumber)), 1, 3),
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, "users", uid, "plans", planId, "earnings", entryId), payload);
    return { id: entryId, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeEarningEntry(
  uid: string,
  planId: string,
  entryId: string
): Promise<void> {
  const path = `users/${uid}/plans/${planId}/earnings/${entryId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "plans", planId, "earnings", entryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveCoachMessage(
  uid: string,
  planId: string,
  message: {
    role: "user" | "assistant";
    text: string;
    stepTitle: string;
  }
): Promise<CoachMessage> {
  const messageId = createId("msg");
  const path = `users/${uid}/plans/${planId}/coachMessages/${messageId}`;
  try {
    const payload = {
      ownerId: uid,
      planId,
      role: message.role,
      text: clip(message.text, MAX_CHAT, "رسالة"),
      stepTitle: clip(message.stepTitle, MAX_STEP_TITLE, ""),
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, "users", uid, "plans", planId, "coachMessages", messageId), payload);
    return { id: messageId, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
