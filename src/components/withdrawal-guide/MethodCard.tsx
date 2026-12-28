import React, { useState } from "react";
import { ChevronDown, Clock, CreditCard, Landmark, Send, Wallet } from "lucide-react";
import type { LocalWithdrawalChannel } from "../../data/localWithdrawalGuides";
import { useLanguage } from "../../i18n/LanguageContext";

export interface MethodCardProps {
  channel: LocalWithdrawalChannel;
}

export const MethodCard: React.FC<MethodCardProps> = ({ channel }) => {
  const { t } = useLanguage();
  const [stepsOpen, setStepsOpen] = useState(false);

  const Icon =
    channel.channelType === "bank"
      ? Landmark
      : channel.channelType === "card"
      ? CreditCard
      : channel.channelType === "direct"
      ? Send
      : Wallet;

  const difficultyTextClass =
    channel.difficulty === "سهل"
      ? "text-emerald-700 dark:text-emerald-400"
      : channel.difficulty === "متوسط"
      ? "text-amber-700 dark:text-amber-400"
      : "text-rose-700 dark:text-rose-400";

  return (
    <article className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors">
      <div className="space-y-3">
        {/* Title & Icon */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-700 dark:text-teal-400 shrink-0">
            <Icon className="w-4 h-4" />
          </div>
          <div className="space-y-1 min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
              {channel.method}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {channel.description}
            </p>
          </div>
        </div>

        {/* Supported Platforms */}
        <div className="text-[11px] text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {t("المنصات المدعومة:", "Supported Platforms:")}{" "}
          </span>
          {channel.supportedPlatforms}
        </div>

        {/* Clean Metadata Strip (Fees · Processing Time · Difficulty) */}
        <div className="grid grid-cols-1 gap-2 pt-2.5 border-t border-slate-200 dark:border-slate-700 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">
              {t("الرسوم التقريبية", "Estimated Fees")}
            </span>
            <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100 text-left">
              {channel.estimatedFees}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              {t("وقت المعالجة", "Processing Time")}
            </span>
            <span className="font-semibold text-teal-700 dark:text-teal-400">
              {channel.arrivalTime}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">
              {t("مستوى الصعوبة", "Difficulty")}
            </span>
            <span className={`font-bold ${difficultyTextClass}`}>{channel.difficulty}</span>
          </div>
        </div>
      </div>

      {/* Collapsible / Accordion Steps Section */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setStepsOpen((prev) => !prev)}
          aria-expanded={stepsOpen}
          className="w-full flex items-center justify-between gap-2 py-2 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700 text-xs font-bold text-slate-900 dark:text-white transition-colors cursor-pointer"
        >
          <span>
            {t("خطوات التنفيذ", "Implementation Steps")} ({channel.steps.length})
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
              stepsOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {stepsOpen && (
          <ol className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-200 animate-fade-in">
            {channel.steps.map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-[11px] font-bold font-mono-num flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{stepText}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
};
