import React, { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  PartyPopper,
  RefreshCw,
  SlidersHorizontal,
  Target,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { BuddyPair, BuddyProgress } from "../../services/buddyPairService";

interface SharedProgressProps {
  pair: BuddyPair;
  mySlot: "user1" | "user2";
  liveEarnedAmount: number;
  liveCompletedTasks: number;
  isSyncing: boolean;
  onSyncProgress: (progress: BuddyProgress) => Promise<void>;
  onUpdateStatus: (nextStatus: "completed" | "archived") => Promise<void>;
}

const AvatarBadge: React.FC<{ name: string; avatarUrl: string; accent: "teal" | "slate" }> = ({
  name,
  avatarUrl,
  accent,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = (name.trim().charAt(0) || "م").toUpperCase();

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        onError={() => setImgFailed(true)}
        className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
      />
    );
  }

  return (
    <div
      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
        accent === "teal"
          ? "bg-teal-700 text-white"
          : "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
      }`}
    >
      {initial}
    </div>
  );
};

export const SharedProgress: React.FC<SharedProgressProps> = ({
  pair,
  mySlot,
  liveEarnedAmount,
  liveCompletedTasks,
  isSyncing,
  onSyncProgress,
  onUpdateStatus,
}) => {
  const { t } = useLanguage();
  const isUser1 = mySlot === "user1";
  const myName = isUser1 ? pair.user1Name : pair.user2Name;
  const myAvatar = isUser1 ? pair.user1Avatar : pair.user2Avatar;
  const myProgress = isUser1 ? pair.user1Progress : pair.user2Progress;

  const buddyName = isUser1 ? pair.user2Name : pair.user1Name;
  const buddyAvatar = isUser1 ? pair.user2Avatar : pair.user1Avatar;
  const buddyProgress = isUser1 ? pair.user2Progress : pair.user1Progress;

  const [manualOpen, setManualOpen] = useState(false);
  const [manualAmount, setManualAmount] = useState<number>(myProgress.currentAmount);
  const [manualTasks, setManualTasks] = useState<number>(myProgress.completedTasks);

  const myPct = Math.min(100, Math.round((myProgress.currentAmount / Math.max(1, myProgress.targetAmount)) * 100));
  const buddyPct = Math.min(
    100,
    Math.round((buddyProgress.currentAmount / Math.max(1, buddyProgress.targetAmount)) * 100)
  );
  const myGoalReached = myProgress.currentAmount >= myProgress.targetAmount;
  const buddyGoalReached = buddyProgress.currentAmount >= buddyProgress.targetAmount;
  const isCompleted = pair.status === "completed";

  const hasPlanDiff =
    Math.abs(liveEarnedAmount - myProgress.currentAmount) >= 0.01 ||
    liveCompletedTasks !== myProgress.completedTasks;

  const handleSyncFromPlan = async () => {
    await onSyncProgress({
      currentAmount: Math.max(0, liveEarnedAmount),
      targetAmount: myProgress.targetAmount,
      completedTasks: Math.max(0, liveCompletedTasks),
    });
  };

  const handleSaveManual = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSyncProgress({
      currentAmount: Math.min(5000, Math.max(0, manualAmount)),
      targetAmount: myProgress.targetAmount,
      completedTasks: Math.min(500, Math.max(0, Math.round(manualTasks))),
    });
    setManualOpen(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-5">
      {/* Shared Goal Header */}
      <div className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
            <Target className="w-4 h-4" />
            <span>{t("التقدم المشترك", "Shared Progress")}</span>
          </div>
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
              isCompleted
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                : "bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800"
            }`}
          >
            {isCompleted ? t("هدف مكتمل 🎉", "Completed 🎉") : t("شراكة نشطة", "Active Pair")}
          </span>
        </div>
        <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
          {pair.sharedGoal}
        </p>
      </div>

      {/* Partner Card */}
      <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <AvatarBadge name={buddyName || "رفيق"} avatarUrl={buddyAvatar} accent="slate" />
          <div className="min-w-0">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {t("رفيقك في الرحلة", "Your Accountability Buddy")}
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {buddyName || t("رفيق ساعدني", "Help me Buddy")}
            </div>
          </div>
        </div>
        <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
      </div>

      {/* Progress Bars */}
      <div className="space-y-4">
        {/* My Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <AvatarBadge name={myName} avatarUrl={myAvatar} accent="teal" />
              <div className="min-w-0">
                <span className="font-bold text-slate-900 dark:text-white block truncate">
                  {t("أنت", "You")} ({myName})
                </span>
                <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                  {myProgress.completedTasks} {t("مهام منجزة", "tasks done")}
                </span>
              </div>
            </div>
            <div className="text-end font-mono-num shrink-0">
              <span className="font-bold text-teal-700 dark:text-teal-400">
                ${myProgress.currentAmount.toFixed(0)} / ${myProgress.targetAmount.toFixed(0)}
              </span>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                {myPct}% {myGoalReached ? "🎉" : ""}
              </span>
            </div>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                myGoalReached ? "bg-emerald-500" : "bg-teal-600"
              }`}
              style={{ width: `${myPct}%` }}
            />
          </div>
        </div>

        {/* Buddy Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="min-w-0">
              <span className="font-bold text-slate-800 dark:text-slate-200 block truncate">
                {buddyName || t("رفيقك", "Your Buddy")}
              </span>
              <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                {buddyProgress.completedTasks} {t("مهام منجزة", "tasks done")}
              </span>
            </div>
            <div className="text-end font-mono-num shrink-0">
              <span className="font-bold text-slate-900 dark:text-white">
                ${buddyProgress.currentAmount.toFixed(0)} / ${buddyProgress.targetAmount.toFixed(0)}
              </span>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                {buddyPct}% {buddyGoalReached ? "🎉" : ""}
              </span>
            </div>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                buddyGoalReached ? "bg-emerald-500" : "bg-slate-600 dark:bg-slate-400"
              }`}
              style={{ width: `${buddyPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Sync Controls */}
      {!isCompleted && (
        <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isSyncing || !hasPlanDiff}
              onClick={() => void handleSyncFromPlan()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-xl disabled:opacity-50 transition-colors cursor-pointer"
            >
              {isSyncing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              {hasPlanDiff
                ? t(
                    `مزامنة خطتي ($${liveEarnedAmount.toFixed(0)})`,
                    `Sync My Plan ($${liveEarnedAmount.toFixed(0)})`
                  )
                : t("متزامن مع خطتك", "Synced With Plan")}
            </button>

            <button
              type="button"
              onClick={() => {
                setManualAmount(myProgress.currentAmount);
                setManualTasks(myProgress.completedTasks);
                setManualOpen((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {t("تحديث يدوي", "Update")}
            </button>
          </div>

          {manualOpen && (
            <form
              onSubmit={handleSaveManual}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2.5 text-xs"
            >
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                    {t("ربحك المحقق ($)", "Earned ($)")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    step="0.5"
                    value={manualAmount}
                    onChange={(e) => setManualAmount(Number(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono-num"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                    {t("المهام المنجزة", "Tasks Done")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={manualTasks}
                    onChange={(e) => setManualTasks(Number(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono-num"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={isSyncing}
                className="w-full py-1.5 bg-slate-900 dark:bg-teal-700 text-white font-semibold rounded-lg cursor-pointer"
              >
                {t("حفظ التقدم", "Save Progress")}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Pair Lifecycle Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
        {!isCompleted && myGoalReached && (
          <button
            type="button"
            disabled={isSyncing}
            onClick={() => void onUpdateStatus("completed")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg cursor-pointer"
          >
            <PartyPopper className="w-3.5 h-3.5" />
            {t("إعلان إتمام الهدف 🎉", "Mark Goal Completed 🎉")}
          </button>
        )}

        <button
          type="button"
          disabled={isSyncing}
          onClick={() => void onUpdateStatus("archived")}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 ms-auto cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isCompleted
            ? t("بدء رحلة جديدة مع رفيق آخر", "Start New Buddy Journey")
            : t("إنهاء هذه الشراكة", "End Pairing")}
        </button>
      </div>
    </div>
  );
};
