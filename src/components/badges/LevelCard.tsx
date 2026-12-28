import React from "react";
import { Award, Flame, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { LevelInfo } from "../../services/userBadgesService";

interface LevelCardProps {
  levelInfo: LevelInfo;
  totalPoints: number;
  earnedCount: number;
  totalBadgesCount: number;
  streakDays: number;
}

export const LevelCard: React.FC<LevelCardProps> = ({
  levelInfo,
  totalPoints,
  earnedCount,
  totalBadgesCount,
  streakDays,
}) => {
  const { t } = useLanguage();

  const pointsRemaining =
    levelInfo.nextLevelPoints !== null
      ? Math.max(0, levelInfo.nextLevelPoints - totalPoints)
      : 0;

  return (
    <div className="rounded-2xl bg-gradient-to-l from-amber-700 via-amber-600 to-orange-700 dark:from-amber-800 dark:via-amber-700 dark:to-orange-800 text-white p-5 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-amber-50/90">
              {t(`المستوى ${levelInfo.level}`, `Level ${levelInfo.level}`)}
            </div>
            <div className="text-lg md:text-xl font-bold text-white truncate">
              {t(levelInfo.nameAr, levelInfo.nameEn)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm shrink-0">
          <div className="bg-black/15 border border-white/20 rounded-xl px-3 py-2 text-center min-w-[78px]">
            <div className="text-[11px] text-amber-50/90 whitespace-nowrap">{t("النقاط", "Points")}</div>
            <div className="text-base font-bold font-mono-num">{totalPoints}</div>
          </div>
          <div className="bg-black/15 border border-white/20 rounded-xl px-3 py-2 text-center min-w-[78px]">
            <div className="text-[11px] text-amber-50/90 flex items-center justify-center gap-1 whitespace-nowrap">
              <Award className="w-3 h-3 shrink-0" />
              {t("الشارات", "Badges")}
            </div>
            <div className="text-base font-bold font-mono-num">
              {earnedCount}/{totalBadgesCount}
            </div>
          </div>
          <div className="bg-black/15 border border-white/20 rounded-xl px-3 py-2 text-center min-w-[78px]">
            <div className="text-[11px] text-amber-50/90 flex items-center justify-center gap-1 whitespace-nowrap">
              <Flame className="w-3 h-3 shrink-0" />
              {t("الاستمرارية", "Streak")}
            </div>
            <div className="text-base font-bold font-mono-num whitespace-nowrap">
              {streakDays} {t("يوم", "d")}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-xs text-amber-50">
          {levelInfo.nextLevelPoints !== null && levelInfo.nextLevelNameAr ? (
            <span>
              {t(
                `المتبقي للمستوى التالي (${levelInfo.nextLevelNameAr}): ${pointsRemaining} نقطة`,
                `${pointsRemaining} pts to next level (${levelInfo.nextLevelNameEn})`
              )}
            </span>
          ) : (
            <span>
              {t("وصلت إلى أعلى مستوى في المنصة!", "You reached the highest level!")}
            </span>
          )}
          <span className="font-mono-num font-bold">{levelInfo.progressPct}%</span>
        </div>
        <div className="w-full h-2.5 bg-black/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: `${levelInfo.progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
};
