import React from "react";
import { RotateCcw, SearchX } from "lucide-react";
import type { IdeaBankItem } from "../../data/ideaBank";
import { useLanguage } from "../../i18n/LanguageContext";
import { IdeaCard } from "./IdeaCard";

export interface IdeaGridProps {
  ideas: IdeaBankItem[];
  isLoading: boolean;
  onSelectIdea: (idea: IdeaBankItem) => void;
  onResetFilters: () => void;
}

export const IdeaGrid: React.FC<IdeaGridProps> = ({
  ideas,
  isLoading,
  onSelectIdea,
  onResetFilters,
}) => {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        aria-label={t("جارٍ تحميل الأفكار...", "Loading ideas...")}
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 animate-pulse"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="h-3.5 w-36 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-4 w-14 bg-slate-200 dark:bg-slate-800 rounded" />
            </div>
            <div className="space-y-2">
              <div className="h-5 w-4/5 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-3.5 w-full bg-slate-100 dark:bg-slate-800/70 rounded" />
              <div className="h-3.5 w-5/6 bg-slate-100 dark:bg-slate-800/70 rounded" />
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <div className="h-3.5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-9 w-full bg-slate-200 dark:bg-slate-800 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ideas.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
        <div className="w-11 h-11 mx-auto rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
          <SearchX className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            {t("لا توجد أفكار مطابقة للبحث الحالي", "No ideas match your current filters")}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {t(
              "جرّب مسح كلمة البحث أو اختيار مستوى صعوبة وتصنيف مختلف لاستعراض جميع الفرص المجانية.",
              "Try clearing your search query or switching category and difficulty filters."
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 dark:bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-teal-600 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {t("إعادة ضبط الفلاتر", "Reset Filters")}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {ideas.map((idea) => (
        <IdeaCard key={idea.id} idea={idea} onSelectIdea={onSelectIdea} />
      ))}
    </div>
  );
};
