import React, { useCallback, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { AlertCircle, Loader2 } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import {
  archiveOrCompleteBuddyPair,
  cancelBuddySearch,
  startOrJoinBuddyMatch,
  subscribeUserBuddyPair,
  syncMyBuddyProgress,
  type BuddyPair,
  type BuddyProgress,
} from "../../services/buddyPairService";
import { ActiveBuddyView } from "./ActiveBuddyView";
import { BuddyMatcherCard } from "./BuddyMatcherCard";

interface BuddyDashboardProps {
  user: User | null;
  onSignIn: () => void;
  earnedAmount: number;
  completedStepsCount: number;
  targetAmount?: number;
}

export const BuddyDashboard: React.FC<BuddyDashboardProps> = ({
  user,
  onSignIn,
  earnedAmount,
  completedStepsCount,
  targetAmount = 50,
}) => {
  const { t } = useLanguage();
  const [pair, setPair] = useState<BuddyPair | null>(null);
  const [loadingPair, setLoadingPair] = useState<boolean>(Boolean(user));
  const [isBusy, setIsBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleServiceError = useCallback(
    (err: unknown) => {
      const raw = err instanceof Error ? err.message : String(err);
      if (raw.includes("permission-denied") || raw.includes("PERMISSION_DENIED")) {
        setErrorMsg(
          t(
            "يرجى التأكد من تسجيل الدخول بحساب Google موثق لتفعيل ميزة الرفيق السحابية.",
            "Please verify your Google sign-in to access Accountability Buddy cloud sync."
          )
        );
      } else if (raw.includes("Quota exceeded")) {
        setErrorMsg(
          t(
            "تم الوصول للحد اليومي المجاني لقاعدة البيانات، سيتجدد تلقائياً غداً.",
            "Daily free database quota reached; it resets automatically tomorrow."
          )
        );
      } else {
        setErrorMsg(
          t("حدث خطأ مؤقت في مزامنة نظام الرفيق. حاول مرة أخرى.", "Temporary sync issue. Please retry.")
        );
      }
    },
    [t]
  );

  useEffect(() => {
    if (!user) {
      setPair(null);
      setLoadingPair(false);
      setErrorMsg(null);
      return;
    }

    setLoadingPair(true);
    setErrorMsg(null);
    const unsub = subscribeUserBuddyPair(
      user.uid,
      (nextPair) => {
        setPair(nextPair);
        setLoadingPair(false);
      },
      (err) => {
        setLoadingPair(false);
        handleServiceError(err);
      }
    );

    return () => unsub();
  }, [user, handleServiceError]);

  const handleStartMatch = async (goal: string, goalAmount: number) => {
    if (!user) {
      onSignIn();
      return;
    }
    setErrorMsg(null);
    setIsBusy(true);
    try {
      const createdOrJoined = await startOrJoinBuddyMatch(user, {
        sharedGoal: goal,
        targetAmount: goalAmount,
        currentAmount: earnedAmount,
        completedTasks: completedStepsCount,
      });
      setPair(createdOrJoined);
    } catch (err) {
      handleServiceError(err);
    } finally {
      setIsBusy(false);
    }
  };

  const handleCancelSearch = async (pairId: string) => {
    setErrorMsg(null);
    setIsBusy(true);
    try {
      await cancelBuddySearch(pairId);
      setPair(null);
    } catch (err) {
      handleServiceError(err);
    } finally {
      setIsBusy(false);
    }
  };

  const handleSyncProgress = async (progress: BuddyProgress) => {
    if (!user || !pair) return;
    setErrorMsg(null);
    setIsBusy(true);
    try {
      const slot = pair.user1Id === user.uid ? "user1" : "user2";
      await syncMyBuddyProgress(pair.id, slot, progress);
    } catch (err) {
      handleServiceError(err);
    } finally {
      setIsBusy(false);
    }
  };

  const handleUpdateStatus = async (nextStatus: "completed" | "archived") => {
    if (!pair) return;
    setErrorMsg(null);
    setIsBusy(true);
    try {
      await archiveOrCompleteBuddyPair(pair.id, nextStatus);
      if (nextStatus === "archived") {
        setPair(null);
      }
    } catch (err) {
      handleServiceError(err);
    } finally {
      setIsBusy(false);
    }
  };

  if (loadingPair) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex items-center justify-center gap-2 text-xs text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
        <span>{t("جارٍ التحقق من حالة الرفيق...", "Checking your accountability buddy status...")}</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center gap-2 text-xs text-amber-900 dark:text-amber-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {!user || !pair || pair.status === "searching" ? (
        <BuddyMatcherCard
          user={user}
          onSignIn={onSignIn}
          searchingPair={pair && pair.status === "searching" ? pair : null}
          defaultTargetAmount={targetAmount}
          currentAmount={earnedAmount}
          completedTasks={completedStepsCount}
          isBusy={isBusy}
          onStartMatch={handleStartMatch}
          onCancelSearch={handleCancelSearch}
        />
      ) : (
        <ActiveBuddyView
          pair={pair}
          currentUserId={user.uid}
          currentUserName={user.displayName || user.email?.split("@")[0] || "عضو ساعدني"}
          liveEarnedAmount={earnedAmount}
          liveCompletedTasks={completedStepsCount}
          isSyncing={isBusy}
          onSyncProgress={handleSyncProgress}
          onUpdateStatus={handleUpdateStatus}
          onError={handleServiceError}
        />
      )}
    </div>
  );
};
