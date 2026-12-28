import React from "react";
import { Clock, DollarSign, TrendingDown } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

export interface HourlyCalculationResult {
  hasEarningsInput: boolean;
  hasValidHours: boolean;
  totalEarnings: number;
  hoursSpent: number;
  totalDeductions: number;
  netEarnings: number;
  realHourlyWorth: number | null;
  effectiveHourlyRate: number | null;
}

interface ResultsDisplayProps {
  result: HourlyCalculationResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const { t } = useLanguage();

  const missingHoursText = t("أدخل الوقت المستغرق", "Enter hours spent");

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* 1. Net Earnings (Green Accent) */}
      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/35 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            {t("صافي الربح الفعلي", "Net Earnings")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>

        <div
          className={`text-2xl font-bold font-mono-num ${
            result.netEarnings < 0
              ? "text-rose-700 dark:text-rose-400"
              : "text-emerald-700 dark:text-emerald-300"
          }`}
        >
          {result.hasEarningsInput ? `$${result.netEarnings.toFixed(2)}` : "$0.00"}
        </div>

        <div className="text-[11px] text-emerald-700/80 dark:text-emerald-300/80 font-mono-num">
          {t("إجمالي الخصومات:", "Total deductions:")} -${result.totalDeductions.toFixed(2)}
        </div>
      </div>

      {/* 2. Real Hourly Worth (Highlighted Blue Card) */}
      <div className="rounded-xl border-2 border-blue-500 dark:border-blue-500/80 bg-blue-50/90 dark:bg-blue-950/45 p-4 space-y-2 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-blue-900 dark:text-blue-200">
            {t("القيمة الحقيقية للساعة", "Real Hourly Worth")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {result.hasValidHours && result.realHourlyWorth !== null ? (
          <div
            className={`text-2xl font-extrabold font-mono-num ${
              result.realHourlyWorth < 0
                ? "text-rose-700 dark:text-rose-400"
                : "text-blue-700 dark:text-blue-300"
            }`}
          >
            ${result.realHourlyWorth.toFixed(2)}{" "}
            <span className="text-xs font-semibold">{t("/ ساعة", "/ hr")}</span>
          </div>
        ) : (
          <div className="text-base font-bold text-blue-700 dark:text-blue-300 py-1">
            {missingHoursText}
          </div>
        )}

        <div className="text-[11px] text-blue-800/80 dark:text-blue-300/80">
          {t("صافي الربح مقسوماً على الساعات الفعلية", "Net earnings divided by hours spent")}
        </div>
      </div>

      {/* 3. Apparent / Effective Hourly Rate Before Deductions (Slate/Gray Card) */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t("المعدل الظاهري للساعة (قبل الخصم)", "Apparent Hourly Rate (Gross)")}
          </span>
          <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
            <TrendingDown className="w-4 h-4" />
          </div>
        </div>

        {result.hasValidHours && result.effectiveHourlyRate !== null ? (
          <div className="text-2xl font-bold font-mono-num text-slate-800 dark:text-slate-100">
            ${result.effectiveHourlyRate.toFixed(2)}{" "}
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t("/ ساعة", "/ hr")}
            </span>
          </div>
        ) : (
          <div className="text-base font-semibold text-slate-500 dark:text-slate-400 py-1">
            {missingHoursText}
          </div>
        )}

        <div className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("إجمالي الأرباح قبل خصم العمولات والرسوم", "Gross earnings before fees & expenses")}
        </div>
      </div>
    </div>
  );
};
