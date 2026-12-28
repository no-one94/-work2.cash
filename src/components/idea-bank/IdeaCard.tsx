import React from "react";
import { AlertTriangle, ArrowUpLeft, ArrowUpRight, Clock, GraduationCap } from "lucide-react";
import type { IdeaBankItem } from "../../data/ideaBank";
import { useLanguage } from "../../i18n/LanguageContext";

export interface IdeaCardProps {
  idea: IdeaBankItem;
  onSelectIdea: (idea: IdeaBankItem) => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onSelectIdea }) => {
  const { lang, t } = useLanguage();
  const titleText = lang === "en" ? idea.titleEn : idea.title;
  const descText = lang === "en" ? idea.descriptionEn : idea.description;
  const categoryText = lang === "en" ? idea.categoryEn : idea.category;
  const diffText = lang === "en" ? idea.difficultyEn : idea.difficulty;
  const warningText = lang === "en" ? idea.warningNoteEn || idea.warningNote : idea.warningNote;
  const courseTitle =
    lang === "en" ? idea.freeLearningPath.courseTitleEn : idea.freeLearningPath.courseTitle;

  const difficultyColorClass =
    idea.difficultyLevel === 1
      ? "text-emerald-700 dark:text-emerald-400"
      : idea.difficultyLevel === 2
      ? "text-amber-700 dark:text-amber-400"
      : "text-rose-700 dark:text-rose-400";

  const badgeLabel = idea.warningBadge
    ? lang === "en"
      ? idea.warningBadge.labelEn
      : idea.warningBadge.label
    : null;
  const isLowPocketMoney = idea.warningBadge?.level === "low-pocket-money";

  return (
    <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-teal-300 dark:hover:border-teal-700 transition-colors">
      <div className="space-y-3">
        {/* Top clean typographic metadata (no pill spam) */}
        <div className="flex items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {categoryText}
            </span>
            <span aria-hidden="true">·</span>
            <span className={`font-semibold ${difficultyColorClass}`}>
              {t("المستوى:", "Level:")} {diffText}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t("الطلب:", "Demand:")} {idea.marketDemand}
            </span>
          </div>
          <span className="font-mono-num font-bold text-sm text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
            ${idea.estimatedEarning.min}–${idea.estimatedEarning.max}
          </span>
        </div>

        {badgeLabel && (
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                isLowPocketMoney
                  ? "bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-800/70"
                  : "bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800/70"
              }`}
            >
              <AlertTriangle
                className={`w-3.5 h-3.5 shrink-0 ${
                  isLowPocketMoney
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-amber-600 dark:text-amber-400"
                }`}
              />
              <span>{badgeLabel}</span>
            </span>
          </div>
        )}

        {/* Title & Summary */}
        <div className="space-y-1.5">
          <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
            {titleText}
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
            {descText}
          </p>
        </div>

        {warningText && (
          <div
            className={`flex items-start gap-2 p-2.5 rounded-lg border text-[11px] leading-relaxed ${
              isLowPocketMoney
                ? "bg-rose-50/70 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/70 text-rose-900 dark:text-rose-200"
                : "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200"
            }`}
          >
            <AlertTriangle
              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                isLowPocketMoney
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-amber-600 dark:text-amber-400"
              }`}
            />
            <span>{warningText}</span>
          </div>
        )}

        {/* Time & Platforms */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-mono-num">
              {idea.timeRequired.min}–{idea.timeRequired.max} {t("دقيقة", "min")}
            </span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-full">
            {idea.platforms.slice(0, 3).join(" · ")}
          </span>
        </div>
      </div>

      {/* Footer: Free Cert Course preview + View Details CTA */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
          <GraduationCap className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="font-semibold text-slate-900 dark:text-white block truncate">
              {courseTitle}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {idea.freeLearningPath.platform} · {idea.freeLearningPath.duration} ·{" "}
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                {t("مجاني 100%", "100% Free")}
              </span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectIdea(idea)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-teal-700 hover:bg-slate-800 dark:hover:bg-teal-600 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
        >
          <span>{t("عرض التفاصيل ومسار التعلم", "View Details & Free Path")}</span>
          {lang === "en" ? (
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <ArrowUpLeft className="w-3.5 h-3.5 shrink-0" />
          )}
        </button>
      </div>
    </article>
  );
};
