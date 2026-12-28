import React from "react";

interface ProgressBarProps {
  percentage: number;
  heightClass?: string;
  fillClass?: string;
  shimmer?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percentage,
  heightClass = "h-3",
  fillClass = "bg-gradient-to-r from-teal-600 to-emerald-500",
  shimmer = true,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));

  return (
    <div
      className={`${heightClass} w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full ${fillClass} ${shimmer ? "progress-shimmer" : ""} transition-all duration-300`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};
