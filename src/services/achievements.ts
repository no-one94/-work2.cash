import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { handleFirestoreError, OperationType } from "../lib/firestoreError";
import type { EarningEntry, StoredPlan, StoredStep } from "../types/plan";

export interface AchievementDefinition {
  id: string;
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
  points: number;
}

export interface UnlockedAchievementRecord {
  achievementId: string;
  unlockedAt: string;
}

const LOCAL_ACHIEVEMENTS_KEY = "saedni_achievements_v1";

export const ACHIEVEMENTS_CATALOG: AchievementDefinition[] = [
  {
    id: "first_plan",
    titleAr: "أول خطة 3 أيام",
    titleEn: "First 3-Day Plan",
    detailAr: "إنشاء أول خطة عملية محددة الهدف",
    detailEn: "Created your first focused target plan",
    points: 10,
  },
  {
    id: "multi_plan",
    titleAr: "مخططة محترفة",
    titleEn: "Multi-Plan Strategist",
    detailAr: "بناء خطتين أو أكثر في مساحتك",
    detailEn: "Created two or more action plans",
    points: 15,
  },
  {
    id: "first_step",
    titleAr: "أول خطوة عملية",
    titleEn: "First Step Done",
    detailAr: "إتمام أول مهمة حقيقية في خطتك",
    detailEn: "Completed your first practical step",
    points: 10,
  },
  {
    id: "five_steps",
    titleAr: "زخم تنفيذي",
    titleEn: "Momentum Builder",
    detailAr: "إتمام 5 خطوات تطبيقية",
    detailEn: "Completed 5 actionable steps",
    points: 20,
  },
  {
    id: "ten_steps",
    titleAr: "انضباط عالٍ",
    titleEn: "High Consistency",
    detailAr: "إتمام 10 خطوات تطبيقية",
    detailEn: "Completed 10 actionable steps",
    points: 30,
  },
  {
    id: "day_complete",
    titleAr: "إنجاز يوم كامل",
    titleEn: "Full Day Swept",
    detailAr: "إكمال جميع مهام يوم واحد بنسبة 100%",
    detailEn: "Completed 100% of a full day's tasks",
    points: 25,
  },
  {
    id: "first_dollar",
    titleAr: "أول عائد مسجل",
    titleEn: "First Dollar Logged",
    detailAr: "تسجيل أول ربح فعلي في السجل",
    detailEn: "Logged your first real earning entry",
    points: 20,
  },
  {
    id: "fifty_dollars",
    titleAr: "حاجز الـ 50 دولاراً",
    titleEn: "$50 Milestone",
    detailAr: "تحقيق $50 أو أكثر في الخطة النشطة",
    detailEn: "Earned $50 or more in active plan",
    points: 35,
  },
  {
    id: "hundred_dollars",
    titleAr: "نادي الـ 100 دولار",
    titleEn: "$100 Achiever",
    detailAr: "تجاوز $100 أرباحاً مسجلة",
    detailEn: "Reached $100+ in logged earnings",
    points: 50,
  },
  {
    id: "halfway_goal",
    titleAr: "تجاوز منتصف الهدف",
    titleEn: "50% Goal Reached",
    detailAr: "تحقيق 50% من الهدف المالي للخطة",
    detailEn: "Reached half of your target amount",
    points: 25,
  },
  {
    id: "goal_reached",
    titleAr: "تحقيق الهدف المالي",
    titleEn: "Target Achieved",
    detailAr: "الوصول إلى 100% من مبلغ الهدف",
    detailEn: "Hit 100% of your plan target",
    points: 60,
  },
  {
    id: "plan_completed",
    titleAr: "إتمام خطة كاملة",
    titleEn: "Plan Completed",
    detailAr: "إغلاق خطة 3 أيام بنجاح تام",
    detailEn: "Successfully finished a 3-day plan",
    points: 50,
  },
];

export function evaluateSatisfiedAchievementIds(
  plans: StoredPlan[],
  activePlan: StoredPlan | null,
  steps: StoredStep[],
  earnings: EarningEntry[]
): string[] {
  const earned = earnings
    .filter((e) => e.entryType === "earning")
    .reduce((sum, e) => sum + e.amountUsd, 0);
  const completedSteps = steps.filter((s) => s.completed).length;

  const fullDayCompleted = [1, 2, 3].some((day) => {
    const daySteps = steps.filter((s) => s.dayNumber === day);
    return daySteps.length > 0 && daySteps.every((s) => s.completed);
  });

  const target = activePlan?.targetAmount ?? 0;

  const unlocked: string[] = [];
  if (plans.length >= 1) unlocked.push("first_plan");
  if (plans.length >= 2) unlocked.push("multi_plan");
  if (completedSteps >= 1) unlocked.push("first_step");
  if (completedSteps >= 5) unlocked.push("five_steps");
  if (completedSteps >= 10) unlocked.push("ten_steps");
  if (fullDayCompleted) unlocked.push("day_complete");
  if (earned > 0) unlocked.push("first_dollar");
  if (earned >= 50) unlocked.push("fifty_dollars");
  if (earned >= 100) unlocked.push("hundred_dollars");
  if (target > 0 && earned >= target * 0.5) unlocked.push("halfway_goal");
  if (target > 0 && earned >= target) unlocked.push("goal_reached");
  if (plans.some((p) => p.status === "completed")) unlocked.push("plan_completed");

  return unlocked;
}

export function loadLocalAchievements(): Record<string, UnlockedAchievementRecord> {
  try {
    const raw = localStorage.getItem(LOCAL_ACHIEVEMENTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, UnlockedAchievementRecord>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalAchievements(records: Record<string, UnlockedAchievementRecord>): void {
  try {
    localStorage.setItem(LOCAL_ACHIEVEMENTS_KEY, JSON.stringify(records));
  } catch {
    // ignore quota errors
  }
}

export async function loadCloudAchievements(
  uid: string
): Promise<Record<string, UnlockedAchievementRecord>> {
  const path = `users/${uid}/achievements`;
  try {
    const q = query(
      collection(db, "users", uid, "achievements"),
      where("ownerId", "==", uid),
      limit(30)
    );
    const snap = await getDocs(q);
    const out: Record<string, UnlockedAchievementRecord> = {};
    snap.docs.forEach((d) => {
      const data = d.data() as { achievementId?: string; unlockedAtIso?: string };
      const id = data.achievementId || d.id;
      out[id] = {
        achievementId: id,
        unlockedAt: data.unlockedAtIso || new Date().toISOString(),
      };
    });
    return out;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudAchievement(
  uid: string,
  achievementId: string
): Promise<void> {
  const safeId = achievementId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64);
  const path = `users/${uid}/achievements/${safeId}`;
  try {
    await setDoc(doc(db, "users", uid, "achievements", safeId), {
      ownerId: uid,
      achievementId: safeId,
      unlockedAtIso: new Date().toISOString(),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
