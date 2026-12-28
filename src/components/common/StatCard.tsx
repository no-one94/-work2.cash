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
    <div className="card p-5 space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>{label}</span>
        {icon}
      </div>
      <div className={`text-2xl font-bold font-mono-num ${valueClassName}`}>{value}</div>
      {subtitle && <div className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</div>}
    </div>
  );
};
