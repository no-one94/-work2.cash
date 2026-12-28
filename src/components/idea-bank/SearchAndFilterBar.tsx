import React, { useEffect, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { IdeaDifficulty } from "../../data/ideaBank";
import { useLanguage } from "../../i18n/LanguageContext";

export interface SearchAndFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  categories: Array<{ value: string; label: string }>;
  selectedDifficulty: "الكل" | IdeaDifficulty;
  onDifficultyChange: (value: "الكل" | IdeaDifficulty) => void;
  selectedDemand: string;
  onDemandChange: (value: string) => void;
  demandOptions: Array<{ value: string; label: string }>;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export const SearchAndFilterBar: React.FC<SearchAndFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  selectedDifficulty,
  onDifficultyChange,
  selectedDemand,
  onDemandChange,
  demandOptions,
  onResetFilters,
  hasActiveFilters,
}) => {
  const { lang, t } = useLanguage();
  const [localInput, setLocalInput] = useState(searchQuery);

  useEffect(() => {
    setLocalInput(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (localInput !== searchQuery) {
        onSearchChange(localInput);
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [localInput, searchQuery, onSearchChange]);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
        {/* Debounced Search */}
        <div className="lg:col-span-5 relative">
          <Search
            className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              lang === "en" ? "left-3.5" : "right-3.5"
            }`}
          />
          <input
            type="text"
            value={localInput}
            onChange={(e) => setLocalInput(e.target.value)}
            placeholder={t(
              "ابحث بالفكرة، المهارة، أو منصة الشهادة...",
              "Search ideas, skills, or certificate platform..."
            )}
            aria-label={t("البحث في بنك الأفكار", "Search Idea Bank")}
            className={`w-full py-2.5 text-xs bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg focus:bg-white dark:focus:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-600 transition-colors ${
              lang === "en" ? "pl-10 pr-3" : "pr-10 pl-3"
            }`}
          />
        </div>

        {/* Category Select */}
        <div className="lg:col-span-2">
          <label className="sr-only" htmlFor="idea-filter-category">
            {t("التصنيف", "Category")}
          </label>
          <select
            id="idea-filter-category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2.5 text-xs font-medium bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer"
          >
            <option value="all">{t("كل التصنيفات", "All Categories")}</option>
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Select */}
        <div className="lg:col-span-2">
          <label className="sr-only" htmlFor="idea-filter-difficulty">
            {t("مستوى الصعوبة", "Difficulty")}
          </label>
          <select
            id="idea-filter-difficulty"
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value as "الكل" | IdeaDifficulty)}
            className="w-full px-3 py-2.5 text-xs font-medium bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer"
          >
            <option value="الكل">{t("كل المستويات", "All Difficulties")}</option>
            <option value="سهل جداً">{t("سهل جداً", "Very Easy")}</option>
            <option value="سهل">{t("سهل", "Easy")}</option>
            <option value="متوسط">{t("متوسط", "Medium")}</option>
            <option value="متقدم">{t("متقدم", "Advanced")}</option>
          </select>
        </div>

        {/* Market Demand Select */}
        <div className="lg:col-span-2">
          <label className="sr-only" htmlFor="idea-filter-demand">
            {t("مستوى الطلب", "Market Demand")}
          </label>
          <select
            id="idea-filter-demand"
            value={selectedDemand}
            onChange={(e) => onDemandChange(e.target.value)}
            className="w-full px-3 py-2.5 text-xs font-medium bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer"
          >
            <option value="all">{t("كل مستويات الطلب", "All Demand")}</option>
            {demandOptions.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Filters */}
        <div className="lg:col-span-1 flex justify-end">
          <button
            type="button"
            onClick={onResetFilters}
            disabled={!hasActiveFilters}
            title={t("إعادة ضبط الفلاتر", "Reset filters")}
            className={`w-full inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors ${
              hasActiveFilters
                ? "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed"
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span className="lg:hidden">{t("إعادة ضبط", "Reset")}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <SlidersHorizontal className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
        <span>
          {t(
            "تحتوي كل فكرة على مسار تعلم مجاني 100% وشهادة موثقة لرفع فرص قبولك.",
            "Every idea includes a 100% free learning path and verified certificate."
          )}
        </span>
      </div>
    </div>
  );
};
