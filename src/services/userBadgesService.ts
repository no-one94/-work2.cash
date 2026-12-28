import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { handleFirestoreError, OperationType } from "../lib/firestoreError";

export type BadgeIconName =
  | "Trophy"
  | "Award"
  | "Crown"
  | "Calendar"
  | "Flame"
  | "CheckCircle"
  | "ListChecks"
  | "GraduationCap"
  | "Users";

export type BadgeCategory =
  | "earnings"
  | "consistency"
  | "milestone"
  | "learning"
  | "community";

export interface BadgeDefinition {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  icon: BadgeIconName;
  points: number;
  category: BadgeCategory;
  metric: "earnings" | "streak" | "tasks" | "certificates" | "buddy";
  threshold: number;
  requirementHintAr: string;
  requirementHintEn: string;
}

export interface EarnedBadgeRecord {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: BadgeIconName;
  earnedAt: string;
  category: BadgeCategory;
}

export interface UserBadgesState {
  userId: string;
  badges: EarnedBadgeRecord[];
  totalPoints: number;
  level: number;
  levelName: string;
  certificatesCount: number;
  streakDays: number;
}

export interface LevelInfo {
  level: number;
  nameAr: string;
  nameEn: string;
  minPoints: number;
  nextLevelPoints: number | null;
  nextLevelNameAr: string | null;
  nextLevelNameEn: string | null;
  progressPct: number;
}

export const BADGES_CATALOG: BadgeDefinition[] = [
  {
    id: "badge_first_task",
    name: "البداية",
    nameEn: "The Beginning",
    description: "أكملت أول مهمة عملية لك في خطة العمل الحر.",
    descriptionEn: "Completed your very first practical task in the plan.",
    icon: "CheckCircle",
    points: 10,
    category: "milestone",
    metric: "tasks",
    threshold: 1,
    requirementHintAr: "أكمل مهمة واحدة",
    requirementHintEn: "Complete 1 task",
  },
  {
    id: "badge_first_5",
    name: "أول 5 دولار",
    nameEn: "First $5 Earned",
    description: "أكملت خطتك وحققت أول 5 دولارات في سجل الأرباح!",
    descriptionEn: "Earned and logged your very first $5!",
    icon: "Trophy",
    points: 50,
    category: "earnings",
    metric: "earnings",
    threshold: 5,
    requirementHintAr: "سجّل أرباحاً بقيمة 5$",
    requirementHintEn: "Log $5 in earnings",
  },
  {
    id: "badge_10_tasks",
    name: "عشر خطوات",
    nameEn: "10 Steps Done",
    description: "أنجزت 10 مهام متتالية في مسارك العملي بنجاح.",
    descriptionEn: "Completed 10 practical tasks across your plans.",
    icon: "ListChecks",
    points: 50,
    category: "milestone",
    metric: "tasks",
    threshold: 10,
    requirementHintAr: "أكمل 10 مهام",
    requirementHintEn: "Complete 10 tasks",
  },
  {
    id: "badge_first_50",
    name: "إنجاز الخمسين",
    nameEn: "$50 Milestone",
    description: "وصل إجمالي أرباحك المسجلة إلى 50 دولاراً — إنجاز قوي!",
    descriptionEn: "Reached $50 in total recorded earnings!",
    icon: "Award",
    points: 100,
    category: "earnings",
    metric: "earnings",
    threshold: 50,
    requirementHintAr: "سجّل أرباحاً بقيمة 50$",
    requirementHintEn: "Log $50 in earnings",
  },
  {
    id: "badge_first_100",
    name: "المئة الأولى",
    nameEn: "First $100",
    description: "كسر حاجز أول 100 دولار في العمل الحر من الصفر.",
    descriptionEn: "Crossed the $100 milestone from scratch!",
    icon: "Crown",
    points: 200,
    category: "earnings",
    metric: "earnings",
    threshold: 100,
    requirementHintAr: "سجّل أرباحاً بقيمة 100$",
    requirementHintEn: "Log $100 in earnings",
  },
  {
    id: "badge_streak_7",
    name: "الالتزام الأسبوعي",
    nameEn: "7-Day Streak",
    description: "حافظت على دخولك ومتابعة خطتك 7 أيام متتالية.",
    descriptionEn: "Stayed active on your journey for 7 consecutive days.",
    icon: "Calendar",
    points: 30,
    category: "consistency",
    metric: "streak",
    threshold: 7,
    requirementHintAr: "تواجد 7 أيام متتالية",
    requirementHintEn: "Reach a 7-day streak",
  },
  {
    id: "badge_streak_30",
    name: "شهر من الإنجاز",
    nameEn: "30-Day Streak",
    description: "انضباط استثنائي لمدة 30 يوماً متواصلة في العمل والتعلم.",
    descriptionEn: "Maintained an extraordinary 30-day active streak.",
    icon: "Flame",
    points: 150,
    category: "consistency",
    metric: "streak",
    threshold: 30,
    requirementHintAr: "تواجد 30 يوماً متتالية",
    requirementHintEn: "Reach a 30-day streak",
  },
  {
    id: "badge_certificate",
    name: "المتعلم",
    nameEn: "Lifelong Learner",
    description: "أكملت دورة تدريبية مجانية بشهادة موثقة لتعزيز ملفك.",
    descriptionEn: "Completed a free verified certificate course.",
    icon: "GraduationCap",
    points: 40,
    category: "learning",
    metric: "certificates",
    threshold: 1,
    requirementHintAr: "أكمل شهادة مجانية واحدة",
    requirementHintEn: "Complete 1 free certificate",
  },
  {
    id: "badge_buddy",
    name: "رفيق الدرب",
    nameEn: "Accountability Buddy",
    description: "انضممت إلى شريك التزام في نظام الرفيق لمضاعفة الإنجاز.",
    descriptionEn: "Joined an Accountability Buddy pair to grow together.",
    icon: "Users",
    points: 25,
    category: "community",
    metric: "buddy",
    threshold: 1,
    requirementHintAr: "أنشئ أو انضم لشراكة رفيق",
    requirementHintEn: "Join an Accountability Buddy pair",
  },
];

const LEVEL_TIERS = [
  { level: 1, minPoints: 0, nameAr: "مبتدئ طموح", nameEn: "Aspiring Beginner" },
  { level: 2, minPoints: 50, nameAr: "منفذ نشط", nameEn: "Active Executor" },
  { level: 3, minPoints: 150, nameAr: "مستقل واعد", nameEn: "Rising Freelancer" },
  { level: 4, minPoints: 300, nameAr: "محترف متقن", nameEn: "Skilled Pro" },
  { level: 5, minPoints: 500, nameAr: "نجم ساعدني", nameEn: "Help me Star" },
];

const LOCAL_BADGES_KEY = "saedni_user_badges_v1";
const LOCAL_STREAK_KEY = "saedni_streak_v1";
const LOCAL_CERTS_KEY = "saedni_completed_certs_v1";
const LOCAL_BUDDY_FLAG_KEY = "saedni_has_buddy_v1";

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function recordTodayActivityAndGetStreak(): number {
  const today = getLocalDateKey();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getLocalDateKey(yesterdayDate);

  try {
    const raw = localStorage.getItem(LOCAL_STREAK_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STREAK_KEY, JSON.stringify({ count: 1, lastDate: today }));
      return 1;
    }
    const parsed = JSON.parse(raw) as { count?: number; lastDate?: string };
    const prevCount = Math.max(1, Number(parsed.count || 1));
    if (parsed.lastDate === today) {
      return prevCount;
    }
    if (parsed.lastDate === yesterday) {
      const nextCount = prevCount + 1;
      localStorage.setItem(
        LOCAL_STREAK_KEY,
        JSON.stringify({ count: nextCount, lastDate: today })
      );
      return nextCount;
    }
    localStorage.setItem(LOCAL_STREAK_KEY, JSON.stringify({ count: 1, lastDate: today }));
    return 1;
  } catch {
    return 1;
  }
}

export function getCompletedCertificatesCount(): number {
  try {
    const raw = Number(localStorage.getItem(LOCAL_CERTS_KEY) || "0");
    return Number.isFinite(raw) ? Math.max(0, Math.min(100, Math.round(raw))) : 0;
  } catch {
    return 0;
  }
}

export function incrementCompletedCertificates(): number {
  const next = Math.min(100, getCompletedCertificatesCount() + 1);
  try {
    localStorage.setItem(LOCAL_CERTS_KEY, String(next));
  } catch {
    // ignore
  }
  return next;
}

export function syncCompletedCertificatesCount(count: number): number {
  const safe = Math.max(getCompletedCertificatesCount(), Math.min(100, Math.round(count)));
  try {
    localStorage.setItem(LOCAL_CERTS_KEY, String(safe));
  } catch {
    // ignore
  }
  return safe;
}

export function markHasJoinedBuddyLocal(): void {
  try {
    localStorage.setItem(LOCAL_BUDDY_FLAG_KEY, "1");
  } catch {
    // ignore
  }
}

export function getHasJoinedBuddyLocal(): boolean {
  try {
    return localStorage.getItem(LOCAL_BUDDY_FLAG_KEY) === "1";
  } catch {
    return false;
  }
}

export async function checkUserHasBuddyPair(uid: string): Promise<boolean> {
  if (!uid) return getHasJoinedBuddyLocal();
  try {
    const q1 = query(collection(db, "buddyPairs"), where("user1Id", "==", uid), limit(1));
    const snap1 = await getDocs(q1);
    if (!snap1.empty) {
      markHasJoinedBuddyLocal();
      return true;
    }
    const q2 = query(collection(db, "buddyPairs"), where("user2Id", "==", uid), limit(1));
    const snap2 = await getDocs(q2);
    if (!snap2.empty) {
      markHasJoinedBuddyLocal();
      return true;
    }
    return getHasJoinedBuddyLocal();
  } catch {
    return getHasJoinedBuddyLocal();
  }
}

export function calculateLevelInfo(totalPoints: number): LevelInfo {
  const safePts = Math.max(0, Math.round(totalPoints));
  let current = LEVEL_TIERS[0];
  let next: (typeof LEVEL_TIERS)[number] | null = LEVEL_TIERS[1];

  for (let i = 0; i < LEVEL_TIERS.length; i += 1) {
    if (safePts >= LEVEL_TIERS[i].minPoints) {
      current = LEVEL_TIERS[i];
      next = LEVEL_TIERS[i + 1] ?? null;
    }
  }

  const progressPct = next
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((safePts - current.minPoints) / (next.minPoints - current.minPoints)) * 100
          )
        )
      )
    : 100;

  return {
    level: current.level,
    nameAr: current.nameAr,
    nameEn: current.nameEn,
    minPoints: current.minPoints,
    nextLevelPoints: next ? next.minPoints : null,
    nextLevelNameAr: next ? next.nameAr : null,
    nextLevelNameEn: next ? next.nameEn : null,
    progressPct,
  };
}

export interface BadgeEvaluationMetrics {
  earnings: number;
  streak: number;
  tasks: number;
  certificates: number;
  buddy: number;
}

export function evaluateUserBadges(
  userId: string,
  metrics: BadgeEvaluationMetrics,
  existingBadges: EarnedBadgeRecord[]
): {
  nextState: UserBadgesState;
  newlyEarnedIds: string[];
  changed: boolean;
} {
  const existingMap = new Map<string, EarnedBadgeRecord>();
  existingBadges.forEach((b) => {
    if (b && b.id) existingMap.set(b.id, b);
  });

  const nowIso = new Date().toISOString();
  const newlyEarnedIds: string[] = [];
  const nextBadges: EarnedBadgeRecord[] = [];
  let totalPoints = 0;

  for (const def of BADGES_CATALOG) {
    const existing = existingMap.get(def.id);
    const val = metrics[def.metric] ?? 0;
    const isUnlocked = Boolean(existing) || val >= def.threshold;

    if (isUnlocked) {
      totalPoints += def.points;
      if (existing) {
        nextBadges.push(existing);
      } else {
        newlyEarnedIds.push(def.id);
        nextBadges.push({
          id: def.id,
          name: def.name,
          nameEn: def.nameEn,
          description: def.description,
          icon: def.icon,
          earnedAt: nowIso,
          category: def.category,
        });
      }
    }
  }

  const levelInfo = calculateLevelInfo(totalPoints);
  const nextState: UserBadgesState = {
    userId: userId || "local",
    badges: nextBadges,
    totalPoints: Math.min(10000, totalPoints),
    level: levelInfo.level,
    levelName: levelInfo.nameAr,
    certificatesCount: Math.max(0, Math.min(100, Math.round(metrics.certificates))),
    streakDays: Math.max(0, Math.min(3650, Math.round(metrics.streak))),
  };

  return {
    nextState,
    newlyEarnedIds,
    changed: newlyEarnedIds.length > 0,
  };
}

export function loadLocalUserBadges(): UserBadgesState {
  try {
    const raw = localStorage.getItem(LOCAL_BADGES_KEY);
    if (!raw) {
      return {
        userId: "local",
        badges: [],
        totalPoints: 0,
        level: 1,
        levelName: LEVEL_TIERS[0].nameAr,
        certificatesCount: getCompletedCertificatesCount(),
        streakDays: recordTodayActivityAndGetStreak(),
      };
    }
    const parsed = JSON.parse(raw) as Partial<UserBadgesState>;
    return {
      userId: parsed.userId || "local",
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      totalPoints: Number(parsed.totalPoints || 0),
      level: Math.max(1, Number(parsed.level || 1)),
      levelName: parsed.levelName || LEVEL_TIERS[0].nameAr,
      certificatesCount: Number(parsed.certificatesCount || getCompletedCertificatesCount()),
      streakDays: Number(parsed.streakDays || 1),
    };
  } catch {
    return {
      userId: "local",
      badges: [],
      totalPoints: 0,
      level: 1,
      levelName: LEVEL_TIERS[0].nameAr,
      certificatesCount: 0,
      streakDays: 1,
    };
  }
}

export function saveLocalUserBadges(state: UserBadgesState): void {
  try {
    localStorage.setItem(LOCAL_BADGES_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export async function loadCloudUserBadges(uid: string): Promise<UserBadgesState | null> {
  if (!uid) return null;
  const path = `userBadges/${uid}`;
  try {
    const snap = await getDoc(doc(db, "userBadges", uid));
    if (!snap.exists()) return null;
    const data = snap.data() as Record<string, unknown>;
    const rawBadges = Array.isArray(data.badges) ? data.badges : [];
    const badges: EarnedBadgeRecord[] = rawBadges
      .filter((b): b is Record<string, unknown> => Boolean(b && typeof b === "object"))
      .map((b) => ({
        id: String(b.id ?? ""),
        name: String(b.name ?? ""),
        nameEn: String(b.nameEn ?? ""),
        description: String(b.description ?? ""),
        icon: (String(b.icon ?? "Trophy") as BadgeIconName),
        earnedAt: String(b.earnedAt ?? new Date().toISOString()),
        category: (String(b.category ?? "milestone") as BadgeCategory),
      }))
      .filter((b) => b.id.length > 0);

    return {
      userId: String(data.userId ?? uid),
      badges,
      totalPoints: Math.max(0, Math.round(Number(data.totalPoints ?? 0))),
      level: Math.max(1, Math.round(Number(data.level ?? 1))),
      levelName: String(data.levelName ?? LEVEL_TIERS[0].nameAr),
      certificatesCount: Math.max(0, Math.round(Number(data.certificatesCount ?? 0))),
      streakDays: Math.max(1, Math.round(Number(data.streakDays ?? 1))),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveCloudUserBadges(uid: string, state: UserBadgesState): Promise<void> {
  if (!uid) return;
  const path = `userBadges/${uid}`;
  try {
    await setDoc(doc(db, "userBadges", uid), {
      userId: uid,
      badges: state.badges.slice(0, 20),
      totalPoints: Math.max(0, Math.min(10000, Math.round(state.totalPoints))),
      level: Math.max(1, Math.min(20, Math.round(state.level))),
      levelName: state.levelName.slice(0, 80) || LEVEL_TIERS[0].nameAr,
      certificatesCount: Math.max(0, Math.min(100, Math.round(state.certificatesCount))),
      streakDays: Math.max(0, Math.min(3650, Math.round(state.streakDays))),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}
