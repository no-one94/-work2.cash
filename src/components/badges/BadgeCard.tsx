import React from "react";
import {
  Award,
  Calendar,
  CheckCircle,
  Crown,
  Flame,
  GraduationCap,
  ListChecks,
  Lock,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import type {
  BadgeDefinition,
  BadgeIconName,
  EarnedBadgeRecord,
} from "../../services/userBadgesService";

export const BADGE_ICON_MAP: Record<BadgeIconName, React.ComponentType<{ className?: string }>> = {
  Trophy,
  Award,
  Crown,
  Calendar,
  Flame,
  CheckCircle,
  ListChecks,
  GraduationCap,
  Users,
};

interface BadgeCardProps {
  definition: BadgeDefinition;
  earnedRecord?: EarnedBadgeRecord;
  currentMetricValue: number;
  isNewlyEarned?: boolean;
  onSelect: () => void;
}

export const BadgeCard: React.FC<BadgeCardProps> = ({
  definition,
  earnedRecord,
  currentMetricValue,
  isNewlyEarned = false,
  onSelect,
}) => {
  const { t } = useLanguage();
  const Icon = BADGE_ICON_MAP[definition.icon] || Trophy;
  const isUnlocked = Boolean(earnedRecord);

  const clampedVal = Math.min(definition.threshold, Math.max(0, currentMetricValue));
  const pct =
    definition.threshold > 0
      ? Math.min(100, Math.round((clampedVal / definition.threshold) * 100))
      : 0;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative h-full text-start rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 min-h-[126px] ${
        isUnlocked
          ? "bg-gradient-to-br from-amber-50 via-white to-orange-50/70 dark:from-amber-950/50 dark:via-slate-900 dark:to-orange-950/35 border-amber-300 dark:border-amber-700/80 shadow-sm hover:border-amber-400"
          : "bg-slate-50/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-90 hover:opacity-100 hover:border-slate-300 dark:hover:border-slate-700"
      }`}
    >
      <div className="flex items-start justify-between gap-2.5 w-full">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
              isUnlocked
                ? "bg-gradient-to-br from-amber-600 to-orange-600 text-white shadow-sm"
                : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
              {t(definition.name, definition.nameEn)}
            </div>
            <div className="text-xs font-mono-num font-semibold text-amber-700 dark:text-amber-400">
              +{definition.points} {t("نقطة", "pts")}
            </div>
          </div>
        </div>

        {isNewlyEarned && isUnlocked ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 dark:text-amber-300 shrink-0 animate-fade-in">
            <Sparkles className="w-3 h-3" />
            {t("جديد", "New")}
          </span>
        ) : (
          !isUnlocked && (
            <Lock
              className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 mt-1"
              aria-label={t("مقفلة", "Locked")}
            />
          )
        )}
      </div>

      {isUnlocked ? (
        <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
          {t(definition.description, definition.descriptionEn)}
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="truncate">
              {t(
                `أكمل: ${definition.requirementHintAr}`,
                `Complete: ${definition.requirementHintEn}`
              )}
            </span>
            <span className="font-mono-num font-semibold shrink-0">
              {definition.metric === "earnings"
                ? `$${Math.floor(clampedVal)}/$${definition.threshold}`
                : `${Math.floor(clampedVal)}/${definition.threshold}`}
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500/80 rounded-full transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}
    </button>
  );
};
