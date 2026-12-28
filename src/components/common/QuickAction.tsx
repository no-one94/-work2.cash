import React from "react";

interface QuickActionProps {
  icon: React.ReactNode;
  trailingIcon?: React.ReactNode;
  label: string;
  description: string;
  gradient: string;
  onClick: () => void;
}

export const QuickAction: React.FC<QuickActionProps> = ({
  icon,
  trailingIcon,
  label,
  description,
  gradient,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-full w-full text-start p-5 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600 dark:focus-visible:ring-offset-slate-950 transition-all cursor-pointer flex flex-col justify-between gap-3 min-h-[116px]`}
    >
      <div className="flex items-center justify-between text-white/95">
        {icon}
        {trailingIcon}
      </div>
      <div className="space-y-1">
        <div className="font-bold text-white leading-snug">{label}</div>
        <p className="text-xs text-white/90 leading-relaxed">{description}</p>
      </div>
    </button>
  );
};
