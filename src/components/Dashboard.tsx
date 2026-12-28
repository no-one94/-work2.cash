import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  Bot,
  CheckCircle2,
  CircleDollarSign,
  Compass,
  Download,
  FileSpreadsheet,
  Globe,
  Layers,
  PlusCircle,
  Printer,
  Target,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { TRUSTED_PLATFORMS } from "../data/trustedPlatforms";
import { useLanguage } from "../i18n/LanguageContext";
import type { UnlockedAchievementRecord } from "../services/achievements";
import type { EarningEntry, StoredPlan, StoredStep } from "../types/plan";
import { exportAllDataAsJson, exportPlansAndEarningsCsv } from "../utils/exportData";
import { BadgesDashboard } from "./badges/BadgesDashboard";
import { ProgressBar } from "./common/ProgressBar";
import { QuickAction } from "./common/QuickAction";
import { StatCard } from "./common/StatCard";
import { MilestoneCertificateModal } from "./MilestoneCertificateModal";
import type { SiteTab } from "./SiteAssistantWidget";
import type { StudioId } from "./StudiosHub";

interface DashboardProps {
  userId?: string | null;
  userDisplayName: string | null;
  plans: StoredPlan[];
  activePlan: StoredPlan | null;
  steps: StoredStep[];
  earnings: EarningEntry[];
  activeDay: number;
  unlockedAchievements: Record<string, UnlockedAchievementRecord>;
  onSelectPlan: (planId: string) => void;
  onNavigateTab: (tab: SiteTab) => void;
  onOpenStudio?: (studioId: StudioId) => void;
}

const REMINDER_DISMISS_KEY = "saedni_reminder_dismissed_date";

export const Dashboard: React.FC<DashboardProps> = ({
  userId = null,
  userDisplayName,
  plans,
  activePlan,
  steps,
  earnings,
  activeDay,
  unlockedAchievements,
  onSelectPlan,
  onNavigateTab,
  onOpenStudio,
}) => {
  const { t, isRtl } = useLanguage();
  const ArrowDir = isRtl ? ArrowLeft : ArrowRight;
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const todayIso = new Date().toISOString().slice(0, 10);
  const [reminderDismissed, setReminderDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(REMINDER_DISMISS_KEY) === todayIso;
    } catch {
      return false;
    }
  });

  const dismissReminderToday = () => {
    setReminderDismissed(true);
    try {
      localStorage.setItem(REMINDER_DISMISS_KEY, todayIso);
    } catch {
      // ignore
    }
  };

  const stats = useMemo(() => {
    const earned = earnings
      .filter((e) => e.entryType === "earning")
      .reduce((s, e) => s + e.amountUsd, 0);
    const capitalSpent = earnings
      .filter((e) => e.entryType === "capital")
      .reduce((s, e) => s + e.amountUsd, 0);
    const net = Math.round((earned - capitalSpent) * 100) / 100;
    const target = activePlan?.targetAmount ?? 0;
    const remaining = Math.max(0, Math.round((target - earned) * 100) / 100);
    const completedSteps = steps.filter((s) => s.completed).length;
    const totalSteps = steps.length;
    const stepPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
    const goalPct = target > 0 ? Math.min(100, Math.round((earned / target) * 100)) : 0;
    const overallPct =
      totalSteps > 0 ? Math.round(stepPct * 0.6 + goalPct * 0.4) : goalPct;

    const todaySteps = steps.filter((s) => s.dayNumber === activeDay);
    const todayDone = todaySteps.filter((s) => s.completed).length;
    const todayPending = Math.max(0, todaySteps.length - todayDone);
    const todayPct =
      todaySteps.length > 0 ? Math.round((todayDone / todaySteps.length) * 100) : 0;

    return {
      earned: Math.round(earned * 100) / 100,
      remaining,
      completedSteps,
      totalSteps,
      net,
      overallPct,
      todayDone,
      todayTotal: todaySteps.length,
      todayPending,
      todayPct,
    };
  }, [activePlan, steps, earnings, activeDay]);

  const deadlineAlert = useMemo(() => {
    if (!activePlan || activePlan.status === "completed") return null;
    const createdStr =
      typeof activePlan.createdAt === "string"
        ? activePlan.createdAt
        : activePlan.createdAt &&
            typeof activePlan.createdAt === "object" &&
            "toDate" in activePlan.createdAt
          ? (activePlan.createdAt as { toDate: () => Date }).toDate().toISOString()
          : null;
    if (!createdStr) return null;
    const elapsedHours = (Date.now() - new Date(createdStr).getTime()) / (1000 * 60 * 60);
    if (!Number.isFinite(elapsedHours)) return null;
    const hoursLeft = Math.max(0, Math.round(72 - elapsedHours));
    if (hoursLeft <= 24) {
      return {
        hoursLeft,
        urgent: true,
      };
    }
    return null;
  }, [activePlan]);

  const recentActivities = useMemo(() => {
    const items: Array<{
      id: string;
      title: string;
      meta: string;
      amount?: string;
      entryType?: "earning" | "capital";
      type: "earning" | "step";
    }> = [];

    earnings.slice(0, 3).forEach((entry) => {
      items.push({
        id: `earn_${entry.id}`,
        title:
          entry.entryType === "earning"
            ? `${t("دخل من", "Earned via")} ${entry.platformName}`
            : `${t("رأس مال/تكلفة", "Capital cost")} · ${entry.platformName}`,
        meta: `${t("اليوم", "Day")} ${entry.dayNumber}${entry.note ? ` · ${entry.note}` : ""}`,
        amount: `${entry.entryType === "earning" ? "+" : "-"}$${entry.amountUsd}`,
        entryType: entry.entryType,
        type: "earning",
      });
    });

    steps
      .filter((s) => s.completed)
      .slice(0, 5 - items.length)
      .forEach((step) => {
        items.push({
          id: `step_${step.id}`,
          title: step.title,
          meta: `${t("اليوم", "Day")} ${step.dayNumber} · ${step.platformName}`,
          type: "step",
        });
      });

    return items.slice(0, 5);
  }, [earnings, steps, t]);

  // SVG Ring math
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (stats.overallPct / 100) * circumference;

  const greetingName = userDisplayName || t("أهلاً بك في ساعدني", "Welcome to Help me");
  const showReminderBanner =
    !reminderDismissed &&
    activePlan &&
    activePlan.status !== "completed" &&
    (stats.todayPending > 0 || deadlineAlert !== null);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Daily Steps & Deadline Reminder Banner */}
      {showReminderBanner && (
        <div className="no-print bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <Bell className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
            <div className="text-xs md:text-sm text-amber-950 dark:text-amber-100 space-y-0.5">
              {deadlineAlert ? (
                <div className="font-bold">
                  {t(
                    `تنبيه الموعد النهائي: متبقي نحو ${deadlineAlert.hoursLeft} ساعة على نافذة الـ 3 أيام!`,
                    `Deadline Approaching: ~${deadlineAlert.hoursLeft}h left in your 3-day window!`
                  )}
                </div>
              ) : (
                <div className="font-bold">
                  {t(
                    `تذكير اليوم ${activeDay}: لديك ${stats.todayPending} خطوات متبقية لإنجازها اليوم.`,
                    `Day ${activeDay} Reminder: ${stats.todayPending} steps left to finish today.`
                  )}
                </div>
              )}
              <div className="text-xs text-amber-800 dark:text-amber-200/90">
                {t(
                  "ابدأ بأقصر مهمة الآن للحفاظ على الزخم وتحديث نسبة الإنجاز.",
                  "Start with the shortest task right now to keep your streak moving."
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab("plan")}
              className="px-3.5 py-2 min-h-[38px] bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t("تنفيذ خطوات اليوم", "Open Today's Steps")}
            </button>
            <button
              type="button"
              onClick={dismissReminderToday}
              aria-label={t("تجاهل التذكير لليوم", "Dismiss reminder for today")}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-amber-700 dark:text-amber-300 hover:text-amber-950 dark:hover:text-amber-100 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 1. Hero Section + SVG Progress Ring */}
      <section className="bg-gradient-to-l from-teal-800 via-teal-700 to-emerald-700 text-white rounded-2xl p-6 md:p-8 shadow-sm animate-slide-up">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-sm font-medium text-teal-100">
              {greetingName} · {t("خطة 3 أيام برأس مال 0–5$", "3-Day Plan · $0–$5 Capital")}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold leading-snug text-white">
              {activePlan
                ? activePlan.planTitle
                : t("ابدأ خطة عملك السريعة خلال 3 أيام", "Launch your focused 3-day earning plan")}
            </h1>

            {activePlan ? (
              <p className="text-sm md:text-base text-teal-50/90 leading-relaxed">
                {activePlan.expenseLabel} ·{" "}
                <span className="font-mono-num font-semibold">${activePlan.targetAmount}</span>{" "}
                {t("الهدف", "target")} ·{" "}
                {activePlan.status === "completed"
                  ? t("خطة مكتملة", "Completed")
                  : t("قيد التنفيذ", "Active")}
              </p>
            ) : (
              <p className="text-sm md:text-base text-teal-50/90 leading-relaxed">
                {t(
                  "حدد مبلغ مصاريفك العاجلة وسنبني لك جدول مهام من 3 أيام عبر منصات موثوقة مجانية البدء.",
                  "Set your urgent target amount and get an actionable 3-day schedule using verified $0–$5 platforms."
                )}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab(activePlan ? "plan" : "new")}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-white text-teal-900 font-bold text-sm rounded-xl hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {activePlan
                    ? t("متابعة خطتي اليومية", "Continue Daily Plan")
                    : t("إنشاء خطة 3 أيام الآن", "Create 3-Day Plan")}
                </span>
                <ArrowDir className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab("studios")}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-white/15 hover:bg-white/25 text-white font-semibold text-sm rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>{t("استكشاف الاستوديوهات الـ 24", "Open 24 Studios")}</span>
              </button>
            </div>
          </div>

          {/* SVG Progress Ring */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 flex items-center gap-5 shrink-0 self-start lg:self-center">
            <div className="relative w-24 h-24 shrink-0">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold font-mono-num text-white">
                  {stats.overallPct}%
                </span>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <div className="font-bold text-white">{t("نسبة الإنجاز العام", "Overall Progress")}</div>
              <div className="text-xs text-teal-100 font-mono-num">
                {stats.completedSteps}/{stats.totalSteps} {t("خطوة", "steps")}
              </div>
              <div className="text-xs text-amber-200 font-mono-num">
                ${stats.earned} / ${activePlan?.targetAmount ?? 0}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4 Stat Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <StatCard
          icon={<CircleDollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
          label={t("إجمالي الأرباح", "Total Earnings")}
          value={`$${stats.earned}`}
          valueClassName="text-emerald-700 dark:text-emerald-400"
          subtitle={t("المسجل في السجل", "Logged in ledger")}
        />
        <StatCard
          icon={<Target className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
          label={t("المتبقي للهدف", "Remaining")}
          value={`$${stats.remaining}`}
          valueClassName="text-amber-700 dark:text-amber-400"
          subtitle={
            activePlan
              ? `${t("من أصل", "Out of")} $${activePlan.targetAmount}`
              : t("اختر هدفاً للبدء", "Set a plan goal")
          }
        />
        <StatCard
          icon={<CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-400" />}
          label={t("الخطوات المكتملة", "Steps Completed")}
          value={
            <>
              {stats.completedSteps}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/{stats.totalSteps}</span>
            </>
          }
          valueClassName="text-teal-700 dark:text-teal-400"
          subtitle={t("عبر أيام الخطة", "Across plan days")}
        />
        <StatCard
          icon={<Wallet className="w-4 h-4 text-slate-700 dark:text-slate-300" />}
          label={t("الصافي الفعلي", "Net Profit")}
          value={`$${stats.net}`}
          subtitle={t("بعد خصم رأس المال", "After capital costs")}
        />
      </section>

      {/* 3. Quick Actions Grid (cohesive teal/emerald/slate palette) */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          {t("إجراءات سريعة", "Quick Actions")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          <QuickAction
            icon={<PlusCircle className="w-5 h-5" />}
            trailingIcon={<ArrowDir className="w-4 h-4 opacity-80" />}
            label={t("خطة جديدة", "New Plan")}
            description={t("أنشئ خطة 3 أيام جديدة برأس مال $0–$5", "Build a new $0–$5 3-day plan")}
            gradient="from-teal-700 to-teal-900"
            onClick={() => onNavigateTab("new")}
          />
          <QuickAction
            icon={<CircleDollarSign className="w-5 h-5" />}
            trailingIcon={<ArrowDir className="w-4 h-4 opacity-80" />}
            label={t("تسجيل ربح", "Log Earning")}
            description={t("أضف دخلاً أو مصروفاً وصدّر التقرير", "Record earnings & export PDF")}
            gradient="from-emerald-700 to-teal-800"
            onClick={() => onNavigateTab("ledger")}
          />
          <QuickAction
            icon={<Compass className="w-5 h-5" />}
            trailingIcon={<ArrowDir className="w-4 h-4 opacity-80" />}
            label={t("مسار المهارات", "Skills Path")}
            description={t("طابِق مهاراتك واستكشف خرائط التعلّم", "Match skills & learning tracks")}
            gradient="from-slate-700 to-slate-900"
            onClick={() => onNavigateTab("skills")}
          />
          <QuickAction
            icon={<Bot className="w-5 h-5" />}
            trailingIcon={<ArrowDir className="w-4 h-4 opacity-80" />}
            label={t("اسأل المرشد", "Ask Coach")}
            description={t("اسأل عن أي منصة أو اطلب خطة لمهاراتك", "Ask about platforms or your skills")}
            gradient="from-cyan-800 to-slate-900"
            onClick={() => onNavigateTab("assistant")}
          />
        </div>
      </section>

      {/* 4. Today's Progress Bar + 12 Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 lg:sticky lg:top-20 card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t(`تقدم اليوم ${activeDay}`, `Day ${activeDay} Progress`)}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t("نسبة المهام المنجزة لليوم الحالي", "Completed tasks for the active day")}
              </p>
            </div>
            <span className="text-lg font-bold font-mono-num text-teal-700 dark:text-teal-400 shrink-0">
              {stats.todayPct}%
            </span>
          </div>

          <ProgressBar percentage={stats.todayPct} />

          <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-mono-num">
              {stats.todayDone} / {stats.todayTotal} {t("مهمة منجزة", "tasks completed")}
            </span>
            <button
              type="button"
              onClick={() => onNavigateTab("plan")}
              className="font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t("فتح مهام اليوم", "Open today's tasks")}
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => onNavigateTab("directory")}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 text-start transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {t(
                  `دليل ${TRUSTED_PLATFORMS.length} منصة موثوقة`,
                  `${TRUSTED_PLATFORMS.length} Trusted Platforms`
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab("skills")}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 text-start transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t("خريطة المهارات والتعلّم", "Skills Roadmap")}</span>
            </button>
            {onOpenStudio && (
              <>
                <button
                  type="button"
                  onClick={() => onOpenStudio("youtubeAi")}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 text-start transition-colors cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t("استوديو يوتيوب + AI", "YouTube + AI Studio")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenStudio("domains")}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 text-start transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t("استوديو الدومينات (Sedo/Flippa)", "Domains (Sedo/Flippa)")}</span>
                </button>
              </>
            )}
          </div>

          {/* Comprehensive Data Export Center */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {t("التصدير والنسخ الاحتياطي الشامل", "Full Export & Backup")}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  exportAllDataAsJson(plans, activePlan, steps, earnings, unlockedAchievements)
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] bg-slate-900 dark:bg-slate-700 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {t("تصدير JSON الشامل", "Export JSON")}
              </button>
              <button
                type="button"
                onClick={() => exportPlansAndEarningsCsv(plans, activePlan, earnings)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                {t("تصدير CSV", "Export CSV")}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                {t("تقرير PDF", "PDF Report")}
              </button>
            </div>
          </div>
        </section>

        {/* Gamification Badges System */}
        <div className="lg:col-span-7">
          <BadgesDashboard
            userId={userId}
            earnedAmount={stats.earned}
            completedTasks={stats.completedSteps}
            onNavigateTab={(tab) => onNavigateTab(tab)}
            extraHeaderAction={
              stats.earned >= 100 ||
              (activePlan && stats.earned >= activePlan.targetAmount && stats.earned > 0) ? (
                <button
                  type="button"
                  onClick={() => setShowCertificateModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  {stats.earned >= 100
                    ? t("شهادة أول $100", "$100 Certificate")
                    : t("شهادة إنجاز الهدف", "Goal Certificate")}
                </button>
              ) : undefined
            }
          />
        </div>
      </div>

      {/* 5. Recent Activity + Your Plans (Last 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-6 card overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <TrendingUp className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                {t("النشاط الأخير (آخر 5 عمليات)", "Recent Activity (Last 5)")}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("ledger")}
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t("سجل الأرباح", "Full Ledger")}
            </button>
          </div>

          {recentActivities.length === 0 ? (
            <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t(
                  "لم تُسجّل حركات مالية أو خطوات منجزة بعد. ابدأ بأول خطوة في خطتك!",
                  "No logged earnings or completed steps yet. Start with your first step!"
                )}
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab(activePlan ? "plan" : "new")}
                className="px-4 py-2 min-h-[38px] bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {activePlan ? t("الانتقال لخطتي", "Go to My Plan") : t("إنشاء خطة", "Create Plan")}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {recentActivities.map((item) => (
                <div key={item.id} className="px-6 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {item.meta}
                    </div>
                  </div>
                  {item.amount ? (
                    <span
                      className={`text-sm font-bold font-mono-num shrink-0 ${
                        item.entryType === "capital"
                          ? "text-rose-700 dark:text-rose-400"
                          : "text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      {item.amount}
                    </span>
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-6 card overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
              {t("خططك المحفوظة (آخر 4)", "Your Plans (Latest 4)")}
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab("new")}
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              + {t("خطة جديدة", "New Plan")}
            </button>
          </div>

          {plans.length === 0 ? (
            <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t("لا توجد خطط محفوظة بعد.", "No saved plans yet.")}
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab("new")}
                className="px-4 py-2 min-h-[38px] bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t("بناء أول خطة", "Build First Plan")}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {plans.slice(0, 4).map((p) => {
                const isSelected = activePlan?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectPlan(p.id);
                      onNavigateTab("plan");
                    }}
                    className={`w-full text-start px-6 py-4 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-teal-50/60 dark:bg-teal-950/40"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                        {p.planTitle}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {p.expenseLabel} ·{" "}
                        <span className="font-mono-num">${p.capitalBudget}</span>{" "}
                        {t("رأس مال", "capital")} ·{" "}
                        {p.status === "completed" ? t("مكتملة", "Completed") : t("نشطة", "Active")}
                      </div>
                    </div>
                    <div className="text-sm font-bold font-mono-num text-teal-700 dark:text-teal-400 shrink-0">
                      ${p.targetAmount}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {showCertificateModal && (
        <MilestoneCertificateModal
          recipientName={userDisplayName || t("بطل خطة ساعدني", "Help me Achiever")}
          earnedUsd={stats.earned}
          planTitle={activePlan?.planTitle || t("خطة العمل السريع", "Quick Action Plan")}
          onClose={() => setShowCertificateModal(false)}
        />
      )}
    </div>
  );
};
