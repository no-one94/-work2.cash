import React from "react";
import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

interface InsightMessageProps {
  realHourlyWorth: number | null;
  hasValidHours: boolean;
  hasEarningsInput: boolean;
}

export const InsightMessage: React.FC<InsightMessageProps> = ({
  realHourlyWorth,
  hasValidHours,
  hasEarningsInput,
}) => {
  const { t } = useLanguage();

  if (!hasValidHours || !hasEarningsInput || realHourlyWorth === null) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-4 py-3 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2.5">
        <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
        <span>
          {t(
            "أدخل إجمالي الأرباح والوقت المستغرق لعرض التقييم الفوري لقيمة ساعتك.",
            "Enter total earnings and hours spent to view instant hourly rate coaching."
          )}
        </span>
      </div>
    );
  }

  if (realHourlyWorth < 5) {
    return (
      <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-4 py-3.5 text-xs md:text-sm text-amber-900 dark:text-amber-200 flex items-start sm:items-center gap-2.5">
        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
        <span className="font-semibold">
          {t(
            "نصيحة: حاول رفع أسعارك أو تقليل الوقت المستغرق",
            "Tip: Try raising your rates or reducing the time spent on delivery."
          )}
        </span>
      </div>
    );
  }

  if (realHourlyWorth <= 15) {
    return (
      <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 px-4 py-3.5 text-xs md:text-sm text-blue-900 dark:text-blue-200 flex items-start sm:items-center gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5 sm:mt-0" />
        <span className="font-semibold">
          {t(
            "جيد! يمكنك تحسين ذلك بالممارسة ورفع الأسعار تدريجياً",
            "Good! You can improve this with practice and gradually increasing your rates."
          )}
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3.5 text-xs md:text-sm text-emerald-900 dark:text-emerald-200 flex items-start sm:items-center gap-2.5">
      <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
      <span className="font-semibold">
        {t(
          "ممتاز! أنت تحقق قيمة جيدة لوقتك",
          "Excellent! You are achieving strong real value for your time."
        )}
      </span>
    </div>
  );
};
