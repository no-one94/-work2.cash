import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  Award,
  Bot,
  CalendarCheck,
  Compass,
  FolderKanban,
  Globe,
  GraduationCap,
  Home,
  Languages,
  LayoutDashboard,
  Loader2,
  LogIn,
  LogOut,
  Moon,
  MoreHorizontal,
  PlusCircle,
  Sun,
  Trash2,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { auth, signInWithGoogle, signOutUser } from "./lib/firebase";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { HomePage } from "./components/HomePage";
import { SkeletonLoader } from "./components/common/SkeletonLoader";
import { StepByStepWorkspace } from "./components/StepByStepWorkspace";
import { CoachPanel } from "./components/CoachPanel";
import {
  SiteAssistantWidget,
  type SiteTab,
  type UserCoachContext,
} from "./components/SiteAssistantWidget";
import type { StudioId, StudioNavigationSignal } from "./components/StudiosHub";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import {
  ACHIEVEMENTS_CATALOG,
  evaluateSatisfiedAchievementIds,
  loadCloudAchievements,
  loadLocalAchievements,
  saveCloudAchievement,
  saveLocalAchievements,
  type AchievementDefinition,
  type UnlockedAchievementRecord,
} from "./services/achievements";
import { buildPersonalized3DayPlan, generateCoachGuidanceReply } from "./services/planEngine";
import {
  consumeDailyAiQuota,
  getCachedAiResponse,
  getDailyAiQuota,
  setCachedAiResponse,
} from "./utils/aiQuota";
import { getTabPath, resolveTabFromPath } from "./config/routes";
import { applyPageSeo } from "./utils/seo";
import {
  addLocalEarningEntry,
  createLocalPlanWithSteps,
  deleteLocalPlan,
  loadLocalPlanDetails,
  loadLocalPlans,
  markLocalPlanCompleted,
  removeLocalEarningEntry,
  saveLocalCoachMessage,
  toggleLocalStepCompleted,
} from "./services/localPlanStorage";
import {
  addEarningEntry,
  createPlanWithSteps,
  deletePlanRecord,
  ensureUserWorkspace,
  loadPlanDetails,
  loadUserPlans,
  markPlanCompleted,
  removeEarningEntry,
  saveCoachMessage,
  toggleStepCompleted,
} from "./services/planStorage";
import type {
  CoachMessage,
  EarningEntry,
  PlanConfigInput,
  StoredPlan,
  StoredStep,
} from "./types/plan";

const Dashboard = lazy(() =>
  import("./components/Dashboard").then((m) => ({ default: m.Dashboard }))
);
const GoalPlannerWizard = lazy(() =>
  import("./components/GoalPlannerWizard").then((m) => ({ default: m.GoalPlannerWizard }))
);
const TrustedPlatformsDirectory = lazy(() =>
  import("./components/TrustedPlatformsDirectory").then((m) => ({
    default: m.TrustedPlatformsDirectory,
  }))
);
const SkillsLearningHub = lazy(() =>
  import("./components/SkillsLearningHub").then((m) => ({ default: m.SkillsLearningHub }))
);
const StudiosHub = lazy(() =>
  import("./components/StudiosHub").then((m) => ({ default: m.StudiosHub }))
);
const EarningsLedger = lazy(() =>
  import("./components/EarningsLedger").then((m) => ({ default: m.EarningsLedger }))
);
const OpportunitiesAndCommunityPage = lazy(() =>
  import("./components/OpportunitiesAndCommunityPage").then((m) => ({
    default: m.OpportunitiesAndCommunityPage,
  }))
);
const SiteAssistantPage = lazy(() =>
  import("./components/SiteAssistantWidget").then((m) => ({ default: m.SiteAssistantPage }))
);
const HourlyCalculatorPage = lazy(() =>
  import("./components/hourly-calculator/CalculatorPage").then((m) => ({
    default: m.CalculatorPage,
  }))
);
const TrainingZonePage = lazy(() =>
  import("./components/training/TrainingZonePage").then((m) => ({
    default: m.TrainingZonePage,
  }))
);

type ActiveTab = SiteTab;

function AppShell() {
  const { lang, toggleLang, t } = useLanguage();
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    resolveTabFromPath(window.location.pathname)
  );
  const [requestedStudioSignal, setRequestedStudioSignal] =
    useState<StudioNavigationSignal | null>(null);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("saedni_dark_v1") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("saedni_dark_v1", darkMode ? "true" : "false");
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    applyPageSeo(activeTab, lang);
  }, [activeTab, lang]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(resolveTabFromPath(window.location.pathname));
      setMobileMoreOpen(false);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const [daysInactive] = useState<number>(() => {
    try {
      const prev = Number(localStorage.getItem("saedni_last_active_ts_v1"));
      localStorage.setItem("saedni_last_active_ts_v1", String(Date.now()));
      if (!Number.isFinite(prev) || prev <= 0) return 0;
      return Math.max(0, Math.floor((Date.now() - prev) / 86_400_000));
    } catch {
      return 0;
    }
  });

  const [plans, setPlans] = useState<StoredPlan[]>(() => loadLocalPlans());
  const [activePlanId, setActivePlanId] = useState<string | null>(() => {
    const initial = loadLocalPlans();
    return initial[0]?.id ?? null;
  });
  const [steps, setSteps] = useState<StoredStep[]>([]);
  const [earnings, setEarnings] = useState<EarningEntry[]>([]);
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<
    Record<string, UnlockedAchievementRecord>
  >(() => loadLocalAchievements());
  const [achievementToast, setAchievementToast] = useState<AchievementDefinition | null>(null);
  const achievementsHydratedRef = useRef(false);
  const activePlanIdRef = useRef<string | null>(activePlanId);
  activePlanIdRef.current = activePlanId;

  const [activeDay, setActiveDay] = useState<number>(1);
  const [pinnedStep, setPinnedStep] = useState<StoredStep | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);
  const [isUpdatingStepId, setIsUpdatingStepId] = useState<string | null>(null);
  const [isSendingCoach, setIsSendingCoach] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [ledgerPrefill, setLedgerPrefill] = useState<{
    platform: string;
    day: number;
    amount: number;
  }>({ platform: "خمسات", day: 1, amount: 10 });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (currentUser) {
        setIsLoadingData(true);
        try {
          await ensureUserWorkspace(
            currentUser.uid,
            currentUser.displayName || "مستخدم ساعدني"
          );
          const userPlans = await loadUserPlans(currentUser.uid);
          try {
            const cloudAch = await loadCloudAchievements(currentUser.uid);
            setUnlockedAchievements((prev) => {
              const merged = { ...prev, ...cloudAch };
              saveLocalAchievements(merged);
              return merged;
            });
          } catch (achErr) {
            console.error("Cloud achievements load warning:", achErr);
          }
          setPlans(userPlans);
          if (userPlans.length > 0) {
            setActivePlanId(userPlans[0].id);
          } else {
            const localPlans = loadLocalPlans();
            if (localPlans.length > 0) {
              setPlans(localPlans);
              setActivePlanId(localPlans[0].id);
            } else {
              setActivePlanId(null);
            }
          }
        } catch (err) {
          console.error("Cloud workspace load error, falling back to local:", err);
          const localPlans = loadLocalPlans();
          setPlans(localPlans);
          setActivePlanId(localPlans[0]?.id ?? null);
        } finally {
          setIsLoadingData(false);
        }
      } else {
        const localPlans = loadLocalPlans();
        setPlans(localPlans);
        setActivePlanId(localPlans[0]?.id ?? null);
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!activePlanId) {
      setSteps([]);
      setEarnings([]);
      setMessages([]);
      return;
    }

    const activePlanObj = plans.find((p) => p.id === activePlanId);
    const isLocalPlan = !user?.uid || activePlanObj?.ownerId === "local";

    if (isLocalPlan) {
      const details = loadLocalPlanDetails(activePlanId);
      setSteps(details.steps);
      setEarnings(details.earnings);
      setMessages(details.messages);
      setPinnedStep(null);
      return;
    }

    if (!authReady || !user?.uid) return;

    let cancelled = false;
    setIsLoadingData(true);
    loadPlanDetails(user.uid, activePlanId)
      .then((details) => {
        if (cancelled) return;
        setSteps(details.steps);
        setEarnings(details.earnings);
        setMessages(details.messages);
        setPinnedStep(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingData(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, user?.uid, activePlanId, plans]);

  const activePlan = plans.find((p) => p.id === activePlanId) ?? null;
  const isCloudPlan = Boolean(user?.uid && activePlan && activePlan.ownerId !== "local");

  const completedStepsCount = steps.filter((s) => s.completed).length;
  const totalEarnedAmount = earnings
    .filter((e) => e.entryType === "earning")
    .reduce((sum, e) => sum + e.amountUsd, 0);
  const derivedUserSkillsList = Array.from(
    new Set(
      steps
        .map((s) => s.platformName)
        .filter(Boolean)
        .concat(activePlan?.planTitle ? [activePlan.planTitle] : [])
    )
  ).slice(0, 5);

  const coachContext: UserCoachContext = {
    currentDay: activeDay,
    targetAmount: activePlan?.targetAmount ?? 100,
    availableCapital: activePlan?.capitalBudget ?? 0,
    userSkills:
      derivedUserSkillsList.length > 0
        ? derivedUserSkillsList.join("، ")
        : "مبتدئ بدون خطة نشطة بعد",
    completedTasks: completedStepsCount,
    earnedAmount: totalEarnedAmount,
    daysInactive,
    lastAction: pinnedStep?.title || steps.find((s) => s.completed)?.title || `تصفح قسم ${activeTab}`,
  };

  useEffect(() => {
    if (!authReady || isLoadingData) return;

    const satisfiedIds = evaluateSatisfiedAchievementIds(plans, activePlan, steps, earnings);
    const newlyUnlockedIds = satisfiedIds.filter((id) => !unlockedAchievements[id]);

    if (newlyUnlockedIds.length > 0) {
      const nowIso = new Date().toISOString();
      const updated = { ...unlockedAchievements };
      newlyUnlockedIds.forEach((id) => {
        updated[id] = { achievementId: id, unlockedAt: nowIso };
      });
      setUnlockedAchievements(updated);
      saveLocalAchievements(updated);

      if (user?.uid) {
        newlyUnlockedIds.forEach((id) => {
          saveCloudAchievement(user.uid, id).catch((err) =>
            console.error("Failed to sync achievement to Firestore:", err)
          );
        });
      }

      if (achievementsHydratedRef.current) {
        const firstNew = ACHIEVEMENTS_CATALOG.find((a) => a.id === newlyUnlockedIds[0]);
        if (firstNew) {
          setAchievementToast(firstNew);
        }
      }
    }

    achievementsHydratedRef.current = true;
  }, [authReady, isLoadingData, plans, activePlan, steps, earnings, unlockedAchievements, user?.uid]);

  useEffect(() => {
    if (!achievementToast) return;
    const timer = setTimeout(() => setAchievementToast(null), 4500);
    return () => clearTimeout(timer);
  }, [achievementToast]);

  const navigateToTab = (tab: ActiveTab, options?: { replace?: boolean }) => {
    const targetPath = getTabPath(tab);
    if (window.location.pathname !== targetPath) {
      if (options?.replace) {
        window.history.replaceState({ tab }, "", targetPath);
      } else {
        window.history.pushState({ tab }, "", targetPath);
      }
    }
    setActiveTab(tab);
    setMobileMoreOpen(false);
  };

  const handleNavigate = (tab: ActiveTab) => {
    navigateToTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenStudio = (studioId: StudioId) => {
    setRequestedStudioSignal((prev) => ({ id: studioId, seq: (prev?.seq ?? 0) + 1 }));
    navigateToTab("studios");
  };

  const handleSignIn = async () => {
    if (isSigningIn) return;
    setPlanError(null);
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: string }).code)
          : "";
      if (code === "auth/cancelled-popup-request") {
        // Ignore superseded popup requests
      } else if (code === "auth/popup-closed-by-user") {
        setPlanError(
          t(
            "تم إغلاق نافذة الدخول. يمكنك الاستمرار بالعمل الآن وسيُحفظ عملك محلياً.",
            "Sign-in popup closed. You can continue working and your progress is saved locally."
          )
        );
      } else if (code === "auth/popup-blocked") {
        setPlanError(
          t(
            "حظر المتصفح النافذة المنبثقة. يمكنك الاستمرار بالعمل مباشرة وحفظ خطتك محلياً.",
            "Popup blocked by browser. You can keep working and save locally."
          )
        );
      } else {
        console.error("Sign in failed:", err);
        setPlanError(
          t(
            "تعذر الدخول بحساب Google حالياً. يمكنك المتابعة واستخدام جميع الميزات محلياً.",
            "Unable to sign in with Google right now. All features remain available locally."
          )
        );
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    const localPlans = loadLocalPlans();
    setPlans(localPlans);
    setActivePlanId(localPlans[0]?.id ?? null);
    navigateToTab("home", { replace: true });
  };

  const handleGeneratePlan = async (config: PlanConfigInput) => {
    setIsGeneratingPlan(true);
    setPlanError(null);

    try {
      const generated = buildPersonalized3DayPlan(config);

      if (user) {
        const saved = await createPlanWithSteps(user.uid, config, generated);
        setPlans((prev) => [saved.plan, ...prev]);
        setActivePlanId(saved.plan.id);
        setSteps(saved.steps);
        setEarnings([]);
        setMessages([]);
      } else {
        const saved = createLocalPlanWithSteps(config, generated);
        setPlans((prev) => [saved.plan, ...prev]);
        setActivePlanId(saved.plan.id);
        setSteps(saved.steps);
        setEarnings([]);
        setMessages([]);
      }

      setActiveDay(1);
      navigateToTab("plan");
    } catch (err) {
      setPlanError(err instanceof Error ? err.message : "حدث خطأ غير متوقع أثناء إعداد الخطة.");
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const handleToggleStep = async (step: StoredStep) => {
    if (!activePlan || activePlan.status === "completed") return;
    const nextCompleted = !step.completed;
    setIsUpdatingStepId(step.id);
    setSteps((prev) =>
      prev.map((s) => (s.id === step.id ? { ...s, completed: nextCompleted } : s))
    );
    try {
      if (isCloudPlan && user) {
        await toggleStepCompleted(user.uid, activePlan.id, step.id, nextCompleted);
      } else {
        toggleLocalStepCompleted(activePlan.id, step.id, nextCompleted);
      }
    } catch (err) {
      setSteps((prev) =>
        prev.map((s) => (s.id === step.id ? { ...s, completed: step.completed } : s))
      );
      throw err;
    } finally {
      setIsUpdatingStepId(null);
    }
  };

  const handleCompletePlan = async () => {
    if (!activePlan) return;
    if (isCloudPlan && user) {
      await markPlanCompleted(user.uid, activePlan.id);
    } else {
      markLocalPlanCompleted(activePlan.id);
    }
    setPlans((prev) =>
      prev.map((p) => (p.id === activePlan.id ? { ...p, status: "completed" } : p))
    );
  };

  const handleDeletePlan = async (planId: string) => {
    const targetPlan = plans.find((p) => p.id === planId);
    if (user && targetPlan && targetPlan.ownerId !== "local") {
      await deletePlanRecord(user.uid, planId);
    } else {
      deleteLocalPlan(planId);
    }
    const remaining = plans.filter((p) => p.id !== planId);
    setPlans(remaining);
    if (activePlanId === planId) {
      setActivePlanId(remaining[0]?.id ?? null);
      if (remaining.length === 0) navigateToTab("home", { replace: true });
    }
  };

  const handleSendCoachMessage = async (question: string) => {
    if (!activePlan) return;
    const targetPlanId = activePlan.id;
    setIsSendingCoach(true);
    setCoachError(null);

    const stepTitle = pinnedStep ? pinnedStep.title : "";
    try {
      const completedCount = steps.filter((s) => s.completed).length;
      const earnedSum = earnings
        .filter((e) => e.entryType === "earning")
        .reduce((sum, e) => sum + e.amountUsd, 0);

      let replyText = "";
      const cacheKey = `coach_${targetPlanId}_${pinnedStep?.id ?? "none"}_${question.trim().toLowerCase()}`;
      const cached = getCachedAiResponse(cacheKey);

      if (cached) {
        replyText = cached;
      } else if (getDailyAiQuota().remaining > 0) {
        try {
          const res = await fetch("/api/coach/assist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              goalSummary: `${activePlan.planTitle} | الهدف: $${activePlan.targetAmount} | المنجز: ${completedCount}/${steps.length} خطوة | المحصّل: $${earnedSum}`,
              currentStep: pinnedStep
                ? `${pinnedStep.title} (${pinnedStep.platformName}): ${pinnedStep.instructions}`
                : "",
              userQuestion: question,
              coachContext,
              chatHistory: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
            }),
          });
          const data = (await res.json().catch(() => ({}))) as { reply?: string };
          if (res.ok && data.reply) {
            replyText = data.reply;
            consumeDailyAiQuota();
            setCachedAiResponse(cacheKey, replyText);
          }
        } catch {
          // Fall back to deterministic contextual coach reply below
        }
      }

      if (!replyText) {
        replyText = generateCoachGuidanceReply(
          activePlan,
          pinnedStep,
          question,
          completedCount,
          steps.length,
          earnedSum
        );
      }

      if (isCloudPlan && user) {
        const userMsg = await saveCoachMessage(user.uid, targetPlanId, {
          role: "user",
          text: question,
          stepTitle,
        });
        const aiMsg = await saveCoachMessage(user.uid, targetPlanId, {
          role: "assistant",
          text: replyText,
          stepTitle,
        });
        if (activePlanIdRef.current === targetPlanId) {
          setMessages((prev) => [...prev, userMsg, aiMsg]);
        }
      } else {
        const userMsg = saveLocalCoachMessage(targetPlanId, {
          role: "user",
          text: question,
          stepTitle,
        });
        const aiMsg = saveLocalCoachMessage(targetPlanId, {
          role: "assistant",
          text: replyText,
          stepTitle,
        });
        if (activePlanIdRef.current === targetPlanId) {
          setMessages((prev) => [...prev, userMsg, aiMsg]);
        }
      }
    } catch (err) {
      setCoachError(err instanceof Error ? err.message : "تعذر حفظ الرسالة.");
      throw err;
    } finally {
      setIsSendingCoach(false);
    }
  };

  const handleAddEarning = async (entry: {
    entryType: "earning" | "capital";
    amountUsd: number;
    platformName: string;
    note: string;
    dayNumber: number;
  }) => {
    if (!activePlan) return;
    const saved =
      isCloudPlan && user
        ? await addEarningEntry(user.uid, activePlan.id, entry)
        : addLocalEarningEntry(activePlan.id, entry);
    setEarnings((prev) => [saved, ...prev]);
  };

  const handleDeleteEarning = async (entryId: string) => {
    if (!activePlan) return;
    if (isCloudPlan && user) {
      await removeEarningEntry(user.uid, activePlan.id, entryId);
    } else {
      removeLocalEarningEntry(activePlan.id, entryId);
    }
    setEarnings((prev) => prev.filter((e) => e.id !== entryId));
  };

  const desktopNavItems: Array<{ id: ActiveTab; labelAr: string; labelEn: string }> = [
    { id: "dashboard", labelAr: "لوحة التحكم", labelEn: "Dashboard" },
    { id: "plan", labelAr: "خطتي اليومية", labelEn: "Daily Plan" },
    { id: "directory", labelAr: "دليل المواقع", labelEn: "Platforms" },
    { id: "skills", labelAr: "مسار المهارات", labelEn: "Skills" },
    { id: "training", labelAr: "منطقة التدريب", labelEn: "Training" },
    { id: "community", labelAr: "الفرص والمجتمع", labelEn: "Community" },
    { id: "ledger", labelAr: "سجل الأرباح", labelEn: "Earnings" },
    { id: "new", labelAr: "حاسبة الهدف", labelEn: "Planner" },
    { id: "studios", labelAr: "الاستوديوهات", labelEn: "Studios" },
    { id: "assistant", labelAr: "المساعد الذكي", labelEn: "Assistant" },
  ];

  const tabSuspenseFallback = <SkeletonLoader label={t("جارٍ التحميل...", "Loading...")} />;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col relative">
      {/* Subtle Repeating Small Logo Watermark Across All Pages */}
      <div aria-hidden="true" className="site-watermark no-print" />

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Brand logo + wordmark */}
          <a
            href={getTabPath("home")}
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("home");
            }}
            className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer font-display"
          >
            <img
              src="/assets/aistudio/watermarked_img_15903319297956985804_1f3ddf8a.webp"
              alt=""
              className="w-8 h-8 md:w-9 md:h-9 object-contain rounded-lg bg-white p-0.5 border border-slate-200 dark:border-slate-700 shrink-0"
            />
            <span>{t("ساعدني", "Help me")}</span>
          </a>

          {/* Zone 2: Concise single-line crawlable nav links (Desktop lg+) */}
          <nav
            aria-label={t("التنقل الرئيسي", "Main navigation")}
            className="hidden lg:flex items-center justify-center gap-2.5 xl:gap-4 min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-xs xl:text-[13px] font-medium text-slate-600 dark:text-slate-300"
          >
            {desktopNavItems.map((item) => (
              <a
                key={item.id}
                href={getTabPath(item.id)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                aria-current={activeTab === item.id ? "page" : undefined}
                className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                  activeTab === item.id
                    ? "text-teal-700 dark:text-teal-400 font-semibold border-teal-700 dark:border-teal-400"
                    : "border-transparent"
                }`}
              >
                {t(item.labelAr, item.labelEn)}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle, Language Toggle, Primary Action */}
          <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? t("الوضع النهاري", "Light Mode") : t("الوضع الليلي", "Dark Mode")}
              title={darkMode ? t("الوضع النهاري", "Light Mode") : t("الوضع الليلي", "Dark Mode")}
              className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
              title={lang === "ar" ? "English" : "العربية"}
              className="inline-flex items-center gap-1 px-2.5 py-2 min-h-[40px] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span className="font-mono">{lang === "ar" ? "EN" : "ع"}</span>
            </button>

            {!authReady ? (
              <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                {t("جارٍ التحميل...", "Loading...")}
              </span>
            ) : user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t("تسجيل الخروج", "Sign Out")}
              </button>
            ) : (
              <button
                type="button"
                disabled={isSigningIn}
                onClick={handleSignIn}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSigningIn ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {t("جارٍ الدخول...", "Signing in...")}
                  </>
                ) : (
                  <>
                    <LogIn className="w-3.5 h-3.5" />
                    {t("حفظ سحابي (Google)", "Cloud Save")}
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content (with bottom padding on mobile so fixed bottom nav never covers content) */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 md:py-8 pb-24 lg:pb-8 space-y-6">
        {planError && activeTab !== "new" && (
          <div className="p-3.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl text-sm text-amber-900 dark:text-amber-100 flex items-center justify-between gap-3">
            <span>{planError}</span>
            <button
              type="button"
              onClick={() => setPlanError(null)}
              className="text-xs font-semibold text-amber-800 dark:text-amber-300 hover:text-amber-950 dark:hover:text-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t("إغلاق", "Dismiss")}
            </button>
          </div>
        )}

        {/* Saved Plans Selector Toolbar */}
        {plans.length > 0 && (activeTab === "plan" || activeTab === "ledger") && (
          <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t("خططك المحفوظة:", "Saved plans:")}
              </span>
              {plans.map((p) => (
                <div key={p.id} className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActivePlanId(p.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePlanId === p.id
                        ? "bg-slate-900 dark:bg-teal-700 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    <span className="font-mono-num">${p.targetAmount}</span> · {p.expenseLabel}
                  </button>
                  {activePlanId === p.id && (
                    <button
                      type="button"
                      onClick={() => handleDeletePlan(p.id)}
                      aria-label={t("حذف الخطة", "Delete plan")}
                      className="p-1.5 text-slate-400 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleNavigate("new")}
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-900 dark:hover:text-teal-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              + {t("إنشاء خطة جديدة", "Create new plan")}
            </button>
          </div>
        )}

        {isLoadingData &&
        activeTab !== "home" &&
        activeTab !== "directory" &&
        activeTab !== "skills" &&
        activeTab !== "training" &&
        activeTab !== "community" &&
        activeTab !== "new" &&
        activeTab !== "studios" &&
        activeTab !== "assistant" ? (
          tabSuspenseFallback
        ) : (
          <Suspense fallback={tabSuspenseFallback}>
            {activeTab === "home" ? (
              <HomePage onNavigateTab={handleNavigate} onOpenStudio={handleOpenStudio} />
            ) : activeTab === "dashboard" ? (
              <Dashboard
                userId={user?.uid || null}
                userDisplayName={user?.displayName || null}
                plans={plans}
                activePlan={activePlan}
                steps={steps}
                earnings={earnings}
                activeDay={activeDay}
                unlockedAchievements={unlockedAchievements}
                onSelectPlan={(planId) => setActivePlanId(planId)}
                onNavigateTab={handleNavigate}
                onOpenStudio={handleOpenStudio}
              />
            ) : activeTab === "studios" ? (
              <StudiosHub initialStudioSignal={requestedStudioSignal} />
            ) : activeTab === "community" ? (
              <OpportunitiesAndCommunityPage
                user={user}
                onSignIn={handleSignIn}
                userSkills={derivedUserSkillsList}
                earnedAmount={totalEarnedAmount}
                completedStepsCount={completedStepsCount}
                onNavigateTab={handleNavigate}
              />
            ) : activeTab === "assistant" ? (
              <SiteAssistantPage onNavigateTab={handleNavigate} coachContext={coachContext} />
            ) : activeTab === "directory" ? (
              <TrustedPlatformsDirectory />
            ) : activeTab === "skills" ? (
              <SkillsLearningHub
                onOpenStudios={() => handleNavigate("studios")}
                onOpenTraining={() => handleNavigate("training")}
              />
            ) : activeTab === "training" ? (
              <TrainingZonePage onNavigateTab={handleNavigate} />
            ) : activeTab === "new" ? (
              <GoalPlannerWizard
                isSignedIn={!!user}
                isGenerating={isGeneratingPlan}
                errorMessage={planError}
                onGeneratePlan={handleGeneratePlan}
              />
            ) : activeTab === "ledger" ? (
              activePlan ? (
                <EarningsLedger
                  key={`${activePlan.id}_${ledgerPrefill.platform}_${ledgerPrefill.day}`}
                  plan={activePlan}
                  steps={steps}
                  entries={earnings}
                  onAddEntry={handleAddEarning}
                  onDeleteEntry={handleDeleteEarning}
                  defaultPlatform={ledgerPrefill.platform}
                  defaultDay={ledgerPrefill.day}
                  defaultAmount={ledgerPrefill.amount}
                />
              ) : (
                <div className="space-y-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center space-y-3 max-w-2xl mx-auto">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {t("لا توجد خطة نشطة بعد", "No active plan yet")}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {t(
                        "أنشئ خطتك الأولى لمدة 3 أيام من حاسبة الهدف لتسجيل أرباحك، أو استخدم حاسبة القيمة الحقيقية للساعة أدناه مباشرة.",
                        "Create your first 3-day plan to track earnings, or use the Real Hourly Worth Calculator directly below."
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleNavigate("new")}
                      className="px-5 py-2.5 bg-teal-700 text-white text-sm font-semibold rounded-lg hover:bg-teal-800 transition-colors cursor-pointer"
                    >
                      {t("ابدأ خطتك الآن", "Start Plan Now")}
                    </button>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                    <HourlyCalculatorPage />
                  </div>
                </div>
              )
            ) : activePlan ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8">
                  <StepByStepWorkspace
                    plan={activePlan}
                    steps={steps}
                    earnings={earnings}
                    activeDay={activeDay}
                    onSelectDay={setActiveDay}
                    onToggleStep={handleToggleStep}
                    onAskCoachAboutStep={(step) => setPinnedStep(step)}
                    onQuickLogEarning={(platform, day, amount) => {
                      setLedgerPrefill({ platform, day, amount });
                      handleNavigate("ledger");
                    }}
                    onCompletePlan={handleCompletePlan}
                    isUpdatingStepId={isUpdatingStepId}
                  />
                </div>
                <div className="lg:col-span-4 lg:sticky lg:top-24">
                  <CoachPanel
                    messages={messages}
                    pinnedStep={pinnedStep}
                    onClearPinnedStep={() => setPinnedStep(null)}
                    onSendMessage={handleSendCoachMessage}
                    isSending={isSendingCoach}
                    errorMessage={coachError}
                  />
                </div>
              </div>
            ) : (
              <GoalPlannerWizard
                isSignedIn={!!user}
                isGenerating={isGeneratingPlan}
                errorMessage={planError}
                onGeneratePlan={handleGeneratePlan}
              />
            )}
          </Suspense>
        )}
      </main>

      {/* Desktop Footer (Quiet links & language switch) */}
      <footer className="no-print relative z-10 hidden lg:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {t(
              "ساعدني — خطط عملية موثوقة للكسب أونلاين برأس مال من 0 إلى 5 دولارات",
              "Help me — Practical 3-day earning roadmaps with $0–$5 capital"
            )}
          </span>
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5" />
            {lang === "ar" ? "English" : "العربية"}
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Thumb-zone navigation, <= 15% cap) */}
      <nav
        aria-label={t("التنقل السريع للجوال", "Mobile bottom navigation")}
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-16">
          <button
            type="button"
            onClick={() => handleNavigate("home")}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === "home" ? "text-teal-700 dark:text-teal-400 font-bold" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[11px] whitespace-nowrap">{t("الرئيسية", "Home")}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigate("plan")}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === "plan" ? "text-teal-700 dark:text-teal-400 font-bold" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <CalendarCheck className="w-5 h-5" />
            <span className="text-[11px] whitespace-nowrap">{t("خطتي", "Plan")}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigate("studios")}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === "studios" ? "text-teal-700 dark:text-teal-400 font-bold" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <FolderKanban className="w-5 h-5" />
            <span className="text-[11px] whitespace-nowrap">{t("الاستوديوهات", "Studios")}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigate("ledger")}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === "ledger" ? "text-teal-700 dark:text-teal-400 font-bold" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Wallet className="w-5 h-5" />
            <span className="text-[11px] whitespace-nowrap">{t("الأرباح", "Ledger")}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMoreOpen(true)}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === "dashboard" ||
              activeTab === "directory" ||
              activeTab === "skills" ||
              activeTab === "training" ||
              activeTab === "community" ||
              activeTab === "new" ||
              activeTab === "assistant"
                ? "text-teal-700 dark:text-teal-400 font-bold"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <MoreHorizontal className="w-5 h-5" />
            <span className="text-[11px] whitespace-nowrap">{t("المزيد", "More")}</span>
          </button>
        </div>
      </nav>

      {/* Mobile More Bottom Sheet */}
      {mobileMoreOpen && (
        <div
          className="no-print lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end"
          onClick={() => setMobileMoreOpen(false)}
        >
          <div
            className="w-full bg-white dark:bg-slate-900 rounded-t-3xl p-5 pb-8 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t("جميع الأقسام والإعدادات", "All Sections & Settings")}
              </h2>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(false)}
                aria-label={t("إغلاق القائمة", "Close menu")}
                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleNavigate("dashboard")}
                className={`p-4 min-h-[60px] rounded-xl border text-start flex items-center gap-3 cursor-pointer ${
                  activeTab === "dashboard"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-900 dark:text-teal-200 font-bold"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <LayoutDashboard className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="text-sm">{t("لوحة التحكم", "Dashboard")}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate("community")}
                className={`p-4 min-h-[60px] rounded-xl border text-start flex items-center gap-3 cursor-pointer ${
                  activeTab === "community"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-900 dark:text-teal-200 font-bold"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <Users className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="text-sm">{t("الفرص والمجتمع", "Community")}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate("directory")}
                className={`p-4 min-h-[60px] rounded-xl border text-start flex items-center gap-3 cursor-pointer ${
                  activeTab === "directory"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-900 dark:text-teal-200 font-bold"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <Globe className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="text-sm">{t("دليل المواقع", "Platforms")}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate("skills")}
                className={`p-4 min-h-[60px] rounded-xl border text-start flex items-center gap-3 cursor-pointer ${
                  activeTab === "skills"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-900 dark:text-teal-200 font-bold"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <Compass className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="text-sm">{t("مسار المهارات", "Skills")}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate("training")}
                className={`p-4 min-h-[60px] rounded-xl border text-start flex items-center gap-3 cursor-pointer ${
                  activeTab === "training"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-900 dark:text-teal-200 font-bold"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <GraduationCap className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="text-sm">{t("منطقة التدريب", "Training Zone")}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate("new")}
                className={`p-4 min-h-[60px] rounded-xl border text-start flex items-center gap-3 cursor-pointer ${
                  activeTab === "new"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-900 dark:text-teal-200 font-bold"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <PlusCircle className="w-5 h-5 text-amber-600 shrink-0" />
                <span className="text-sm">{t("حاسبة الهدف", "Goal Planner")}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate("assistant")}
                className={`p-4 min-h-[60px] rounded-xl border text-start flex items-center gap-3 cursor-pointer ${
                  activeTab === "assistant"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-900 dark:text-teal-200 font-bold"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <Bot className="w-5 h-5 text-slate-800 dark:text-slate-200 shrink-0" />
                <span className="text-sm">{t("المساعد الذكي", "AI Assistant")}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={toggleLang}
                className="py-3 min-h-[48px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Languages className="w-4 h-4" />
                {lang === "ar" ? "English" : "العربية"}
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                className="py-3 min-h-[48px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                {darkMode ? t("نهاري", "Light") : t("ليلي", "Dark")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Achievement Unlocked Toast Popup */}
      {achievementToast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 lg:bottom-6 end-4 z-50 max-w-sm bg-slate-900 dark:bg-slate-800 text-white border border-amber-400/50 rounded-2xl shadow-xl p-4 flex items-start gap-3 animate-slide-up"
        >
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="text-[11px] font-bold text-amber-300">
              {t("إنجاز جديد مفتوح!", "New Achievement Unlocked!")} · +{achievementToast.points}{" "}
              {t("نقطة", "pts")}
            </div>
            <div className="text-sm font-bold text-white">
              {t(achievementToast.titleAr, achievementToast.titleEn)}
            </div>
            <div className="text-xs text-slate-300">
              {t(achievementToast.detailAr, achievementToast.detailEn)}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAchievementToast(null)}
            aria-label={t("إغلاق الإشعار", "Dismiss notification")}
            className="text-slate-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {activeTab !== "home" && (
        <SiteAssistantWidget
          currentTab={activeTab}
          onNavigateTab={handleNavigate}
          coachContext={coachContext}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </ErrorBoundary>
  );
}
