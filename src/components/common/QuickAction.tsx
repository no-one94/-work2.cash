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
      className={`text-start p-5 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer space-y-2 min-h-[108px]`}
    >
      <div className="flex items-center justify-between text-white/90">
        {icon}
        {trailingIcon}
      </div>
      <div className="font-bold text-white">{label}</div>
      <p className="text-xs text-white/90 leading-relaxed">{description}</p>
    </button>
  );
};
