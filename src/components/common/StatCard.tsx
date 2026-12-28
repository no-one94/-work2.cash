import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  subtitle?: string;
  valueClassName?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  subtitle,
  valueClassName = "text-slate-900 dark:text-slate-100",
}) => {
  return (
    <div className="card h-full p-5 flex flex-col justify-between gap-2">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
        <span className="truncate">{label}</span>
        <span className="shrink-0">{icon}</span>
      </div>
      <div className={`text-2xl font-bold font-mono-num ${valueClassName}`}>{value}</div>
      {subtitle && (
        <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{subtitle}</div>
      )}
    </div>
  );
};
