import React, { useEffect, useMemo, useRef, useState } from "react";
import { Award, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import {
  BADGES_CATALOG,
  calculateLevelInfo,
  checkUserHasBuddyPair,
  evaluateUserBadges,
  getCompletedCertificatesCount,
  incrementCompletedCertificates,
  loadCloudUserBadges,
  loadLocalUserBadges,
  recordTodayActivityAndGetStreak,
  saveCloudUserBadges,
  saveLocalUserBadges,
  syncCompletedCertificatesCount,
  type BadgeDefinition,
  type BadgeEvaluationMetrics,
  type EarnedBadgeRecord,
  type UserBadgesState,
} from "../../services/userBadgesService";
import { BadgeDetailModal } from "./BadgeDetailModal";
import { BadgesGrid } from "./BadgesGrid";
import { LevelCard } from "./LevelCard";

interface BadgesDashboardProps {
  userId: string | null;
  earnedAmount: number;
  completedTasks: number;
  onNavigateTab?: (tab: "skills" | "community") => void;
  extraHeaderAction?: React.ReactNode;
}

export const BadgesDashboard: React.FC<BadgesDashboardProps> = ({
  userId,
  earnedAmount,
  completedTasks,
  onNavigateTab,
  extraHeaderAction,
}) => {
  const { t } = useLanguage();
  const [badgesState, setBadgesState] = useState<UserBadgesState>(() => loadLocalUserBadges());
  const [streakDays, setStreakDays] = useState<number>(() => recordTodayActivityAndGetStreak());
  const [certificatesCount, setCertificatesCount] = useState<number>(() =>
    getCompletedCertificatesCount()
  );
  const [hasBuddy, setHasBuddy] = useState<boolean>(false);
  const [newlyEarnedIds, setNewlyEarnedIds] = useState<Set<string>>(new Set());
  const [selectedBadge, setSelectedBadge] = useState<BadgeDefinition | null>(null);
  const cloudLoadedRef = useRef<string | null>(null);

  // Load cloud badges & buddy status when authenticated
  useEffect(() => {
    let cancelled = false;
    if (!userId) {
      cloudLoadedRef.current = null;
      void checkUserHasBuddyPair("").then((found) => {
        if (!cancelled) setHasBuddy(found);
      });
      return;
    }

    cloudLoadedRef.current = null;
    void (async () => {
      const [cloudState, buddyFound] = await Promise.all([
        loadCloudUserBadges(userId).catch(() => null),
        checkUserHasBuddyPair(userId).catch(() => false),
      ]);
      if (cancelled) return;

      setHasBuddy(buddyFound);
      if (cloudState) {
        const mergedCerts = syncCompletedCertificatesCount(cloudState.certificatesCount);
        const mergedStreak = Math.max(streakDays, cloudState.streakDays);
        setCertificatesCount(mergedCerts);
        setStreakDays(mergedStreak);
        setBadgesState((prev) => {
          const map = new Map<string, EarnedBadgeRecord>();
          prev.badges.forEach((b) => map.set(b.id, b));
          cloudState.badges.forEach((b) => map.set(b.id, b));
          return {
            ...cloudState,
            badges: Array.from(map.values()),
            certificatesCount: mergedCerts,
            streakDays: mergedStreak,
          };
        });
      }
      cloudLoadedRef.current = userId;
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const metrics = useMemo<BadgeEvaluationMetrics>(
    () => ({
      earnings: earnedAmount,
      streak: streakDays,
      tasks: completedTasks,
      certificates: certificatesCount,
      buddy: hasBuddy ? 1 : 0,
    }),
    [earnedAmount, streakDays, completedTasks, certificatesCount, hasBuddy]
  );

  // Evaluate badge unlocks reactively
  useEffect(() => {
    const evaluation = evaluateUserBadges(userId || "local", metrics, badgesState.badges);
    if (
      evaluation.changed ||
      evaluation.nextState.certificatesCount !== badgesState.certificatesCount ||
      evaluation.nextState.streakDays !== badgesState.streakDays
    ) {
      setBadgesState(evaluation.nextState);
      saveLocalUserBadges(evaluation.nextState);

      if (evaluation.newlyEarnedIds.length > 0) {
        setNewlyEarnedIds((prev) => {
          const next = new Set(prev);
          evaluation.newlyEarnedIds.forEach((id) => next.add(id));
          return next;
        });
      }

      if (userId && cloudLoadedRef.current === userId) {
        void saveCloudUserBadges(userId, evaluation.nextState).catch(() => {
          // ignore transient offline write failure; local state remains preserved
        });
      }
    }
  }, [metrics, userId, badgesState.badges, badgesState.certificatesCount, badgesState.streakDays]);

  const earnedMap = useMemo(() => {
    const map = new Map<string, EarnedBadgeRecord>();
    badgesState.badges.forEach((b) => map.set(b.id, b));
    return map;
  }, [badgesState.badges]);

  const levelInfo = useMemo(
    () => calculateLevelInfo(badgesState.totalPoints),
    [badgesState.totalPoints]
  );

  const handleRecordCertificate = () => {
    const nextCount = incrementCompletedCertificates();
    setCertificatesCount(nextCount);
  };

  return (
    <section className="card p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <div>
            <h2 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100">
              {t("الشارات والإنجازات", "Badges & Achievements")}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t(
                "تُفتح الشارات تلقائياً مع تقدمك وتُحفظ في ملفك الشخصي.",
                "Badges unlock automatically as you progress and sync to your profile."
              )}
            </p>
          </div>
        </div>

        {extraHeaderAction}
      </div>

      {newlyEarnedIds.size > 0 && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-4 py-3 flex items-center justify-between gap-3 text-xs md:text-sm text-amber-900 dark:text-amber-200 animate-fade-in">
          <div className="flex items-center gap-2 font-bold">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              {t(
                `مبروك! حصلت على ${newlyEarnedIds.size} شارة جديدة خلال هذه الجلسة.`,
                `Congrats! You unlocked ${newlyEarnedIds.size} new badge(s) this session.`
              )}
            </span>
          </div>
        </div>
      )}

      <LevelCard
        levelInfo={levelInfo}
        totalPoints={badgesState.totalPoints}
        earnedCount={badgesState.badges.length}
        totalBadgesCount={BADGES_CATALOG.length}
        streakDays={streakDays}
      />

      <BadgesGrid
        catalog={BADGES_CATALOG}
        earnedMap={earnedMap}
        metrics={metrics}
        newlyEarnedIds={newlyEarnedIds}
        onSelectBadge={setSelectedBadge}
      />

      {selectedBadge && (
        <BadgeDetailModal
          badge={selectedBadge}
          earnedRecord={earnedMap.get(selectedBadge.id)}
          metrics={metrics}
          onClose={() => setSelectedBadge(null)}
          onRecordCertificate={handleRecordCertificate}
          onNavigateTab={onNavigateTab}
        />
      )}
    </section>
  );
};
