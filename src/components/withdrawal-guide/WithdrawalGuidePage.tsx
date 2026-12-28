import React from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import type { CountryWithdrawalGuide } from "../../data/localWithdrawalGuides";
import { useLanguage } from "../../i18n/LanguageContext";
import { MethodCard } from "./MethodCard";
import { ScamWarningBanner } from "./ScamWarningBanner";

export interface WithdrawalGuidePageProps {
  selectedCountry: CountryWithdrawalGuide;
}

export const WithdrawalGuidePage: React.FC<WithdrawalGuidePageProps> = ({ selectedCountry }) => {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-5 animate-fade-in">
      <ScamWarningBanner />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-lg md:text-xl font-bold text-slate-900 dark:text-white">
            <span aria-hidden="true">{selectedCountry.flag}</span>
            <h3>
              {t("دليل السحب في", "Withdrawal Guide:")}{" "}
              {lang === "en" ? selectedCountry.countryNameEn : selectedCountry.countryName}
            </h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {selectedCountry.summary}
          </p>
        </div>

        <div className="flex items-start gap-2.5 p-4 bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-xl text-xs text-teal-950 dark:text-teal-200 leading-relaxed">
          <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-teal-900 dark:text-teal-300">
              {t("أفضل مسار موثوق:", "Best Recommended Route:")}{" "}
            </span>
            {selectedCountry.bestRecommendedRoute}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {selectedCountry.channels.map((channel) => (
            <MethodCard key={channel.id} channel={channel} />
          ))}
        </div>

        <div className="flex items-start gap-2.5 p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <span>{selectedCountry.cautionNote}</span>
        </div>
      </div>
    </div>
  );
};
