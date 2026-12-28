import React from "react";
import { useLanguage } from "../../i18n/LanguageContext";

export const LoadingState: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div
      className="space-y-4 animate-fade-in"
      aria-busy="true"
      aria-label={t("جارٍ تحليل الملف الشخصي", "Analyzing profile")}
    >
      {/* Score Skeleton */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="h-5 w-44 bg-slate-200 dark:bg-slate-800 rounded-lg" />
          <div className="h-8 w-20 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        </div>
        <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full" />
      </div>

      {/* Strengths & Weaknesses Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 animate-pulse"
          >
            <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="space-y-2">
              <div className="h-3 w-full bg-slate-100 dark:bg-slate-800/80 rounded" />
              <div className="h-3 w-5/6 bg-slate-100 dark:bg-slate-800/80 rounded" />
              <div className="h-3 w-4/6 bg-slate-100 dark:bg-slate-800/80 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Keywords & Suggestions Skeleton */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 animate-pulse">
        <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="h-8 w-24 bg-slate-100 dark:bg-slate-800 rounded-lg" />
          ))}
        </div>
        <div className="space-y-2 pt-2">
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800/80 rounded" />
          <div className="h-3 w-11/12 bg-slate-100 dark:bg-slate-800/80 rounded" />
        </div>
      </div>
    </div>
  );
};
