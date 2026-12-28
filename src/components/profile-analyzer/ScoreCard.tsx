import React from "react";
import { Gauge } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

interface ScoreCardProps {
  score: number;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ score }) => {
  const { t } = useLanguage();
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));

  const rating =
    safeScore >= 80
      ? {
          labelAr: "ممتاز",
          labelEn: "Excellent",
          barColor: "bg-emerald-600",
          textColor: "text-emerald-700 dark:text-emerald-300",
          bgColor: "bg-emerald-50 dark:bg-emerald-950/40",
          borderColor: "border-emerald-200 dark:border-emerald-800",
        }
      : safeScore >= 55
        ? {
            labelAr: "جيد",
            labelEn: "Good",
            barColor: "bg-blue-600",
            textColor: "text-blue-700 dark:text-blue-300",
            bgColor: "bg-blue-50 dark:bg-blue-950/40",
            borderColor: "border-blue-200 dark:border-blue-800",
          }
        : {
            labelAr: "يحتاج تحسين",
            labelEn: "Needs Improvement",
            barColor: "bg-amber-500",
            textColor: "text-amber-700 dark:text-amber-300",
            bgColor: "bg-amber-50 dark:bg-amber-950/40",
            borderColor: "border-amber-200 dark:border-amber-800",
          };

  return (
    <div
      className={`rounded-2xl border p-5 md:p-6 space-y-4 ${rating.bgColor} ${rating.borderColor}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Gauge className={`w-5 h-5 ${rating.textColor}`} />
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t("تقييم جاهزية الملف الشخصي", "Profile Readiness Score")}
            </h3>
            <p className={`text-xs font-bold ${rating.textColor}`}>
              {t(rating.labelAr, rating.labelEn)}
            </p>
          </div>
        </div>

        <div className={`text-3xl font-extrabold font-mono-num ${rating.textColor}`}>
          {safeScore}
          <span className="text-sm font-semibold opacity-75">/100</span>
        </div>
      </div>

      <div className="w-full h-3 bg-white/80 dark:bg-slate-900/60 rounded-full overflow-hidden border border-black/5 dark:border-white/5">
        <div
          className={`h-full rounded-full transition-all duration-500 ${rating.barColor}`}
          style={{ width: `${safeScore}%` }}
        />
      </div>
    </div>
  );
};
