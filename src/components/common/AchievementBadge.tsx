import React from "react";
import { Sparkles } from "lucide-react";

interface AchievementBadgeProps {
  title: string;
  detail: string;
  unlocked: boolean;
  lockedLabel: string;
  icon?: React.ReactNode;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  title,
  detail,
  unlocked,
  lockedLabel,
  icon,
}) => {
  return (
    <div
      className={`p-3.5 rounded-xl border transition-colors space-y-1.5 ${
        unlocked
          ? "bg-teal-50/80 dark:bg-teal-950/50 border-teal-200 dark:border-teal-800"
          : "bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-75"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          {icon}
          <span
            className={`text-xs font-bold truncate ${
              unlocked ? "text-teal-900 dark:text-teal-200" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            {title}
          </span>
        </div>
        {unlocked ? (
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        ) : (
          <span className="text-[11px] text-slate-400 shrink-0">{lockedLabel}</span>
        )}
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">{detail}</p>
    </div>
  );
};
