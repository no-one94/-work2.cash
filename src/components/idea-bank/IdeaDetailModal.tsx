import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Layers,
  X,
} from "lucide-react";
import type { IdeaBankItem } from "../../data/ideaBank";
import { useLanguage } from "../../i18n/LanguageContext";

export interface IdeaDetailModalProps {
  idea: IdeaBankItem | null;
  onClose: () => void;
}

export const IdeaDetailModal: React.FC<IdeaDetailModalProps> = ({ idea, onClose }) => {
  const { lang, t } = useLanguage();
  const [copiedGig, setCopiedGig] = useState(false);

  useEffect(() => {
    if (!idea) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [idea, onClose]);

  useEffect(() => {
    setCopiedGig(false);
  }, [idea?.id]);

  if (!idea) return null;

  const titleText = lang === "en" ? idea.titleEn : idea.title;
  const descText = lang === "en" ? idea.descriptionEn : idea.description;
  const categoryText = lang === "en" ? idea.categoryEn : idea.category;
  const diffText = lang === "en" ? idea.difficultyEn : idea.difficulty;
  const gigText = lang === "en" ? idea.exampleGigEn : idea.exampleGig;
  const warningText = lang === "en" ? idea.warningNoteEn || idea.warningNote : idea.warningNote;
  const badgeLabel = idea.warningBadge
    ? lang === "en"
      ? idea.warningBadge.labelEn
      : idea.warningBadge.label
    : null;
  const isLowPocketMoney = idea.warningBadge?.level === "low-pocket-money";
  const courseTitle =
    lang === "en" ? idea.freeLearningPath.courseTitleEn : idea.freeLearningPath.courseTitle;

  const handleCopyGig = async () => {
    try {
      await navigator.clipboard.writeText(gigText);
      setCopiedGig(true);
      window.setTimeout(() => setCopiedGig(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="idea-detail-modal-title"
      onClick={onClose}
    >
      <div
        dir={lang === "en" ? "ltr" : "rtl"}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl animate-slide-up"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-teal-700 dark:text-teal-400">
                {categoryText}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t("المستوى:", "Level:")} {diffText}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t("الطلب:", "Demand:")} {idea.marketDemand}
              </span>
            </div>
            <h3
              id="idea-detail-modal-title"
              className="text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-snug"
            >
              {titleText}
            </h3>
            {badgeLabel && (
              <div className="pt-1">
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
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("إغلاق النافذة", "Close modal")}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Quick Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t("الربح المتوقع", "Estimated Earning")}
              </div>
              <div className="text-base font-bold font-mono-num text-emerald-700 dark:text-emerald-400 mt-0.5">
                ${idea.estimatedEarning.min}–${idea.estimatedEarning.max}{" "}
                {idea.estimatedEarning.currency}
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t("الوقت التقديري", "Estimated Time")}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-1.5 font-mono-num">
                <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                {idea.timeRequired.min}–{idea.timeRequired.max} {t("دقيقة", "min")}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t("رأس المال المطلوب", "Capital Required")}
              </div>
              <div className="text-sm font-bold font-mono-num text-teal-700 dark:text-teal-400 mt-0.5">
                $0 ({t("مجاني البدء", "Free to start")})
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              {t("وصف الفكرة وآلية التنفيذ", "Description & How It Works")}
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {descText}
            </p>
          </div>

          {warningText && (
            <div
              role="alert"
              className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs leading-relaxed ${
                isLowPocketMoney
                  ? "bg-rose-50/80 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/70 text-rose-900 dark:text-rose-200"
                  : "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200"
              }`}
            >
              <AlertTriangle
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  isLowPocketMoney
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-amber-600 dark:text-amber-400"
                }`}
              />
              <div>
                <span className="font-bold block mb-0.5">
                  {isLowPocketMoney
                    ? t("تحذير الأرباح المنخفضة (دخل جيب فقط):", "Low-Earnings Warning (Pocket Money):")
                    : t("تنبيه العمل الإضافي قبل البدء:", "Side-Hustle Reality Notice:")}
                </span>
                <span>{warningText}</span>
              </div>
            </div>
          )}

          {/* Highlighted Free Learning Path Section */}
          <div className="p-5 rounded-xl bg-teal-50/90 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-900 dark:text-teal-300">
                <GraduationCap className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>{t("مسار التعلم المجاني (100% مجاني)", "Free Learning Path (100% Free)")}</span>
              </div>
              {idea.freeLearningPath.certificateAvailable && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  <Award className="w-3.5 h-3.5" />
                  {t("شهادة إتمام مجانية", "Free Certificate Included")}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="text-base font-bold text-slate-900 dark:text-white">
                {courseTitle}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">{t("المنصة:", "Platform:")}</span>{" "}
                {idea.freeLearningPath.platform} ·{" "}
                <span className="font-mono-num">{idea.freeLearningPath.duration}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={idea.freeLearningPath.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                {t("ابدأ التعلم مجاناً", "Start Learning Free")}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              {idea.freeLearningPath.certificateUrl && (
                <a
                  href={idea.freeLearningPath.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-slate-900 border border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200 text-xs font-semibold rounded-lg hover:bg-teal-100/60 dark:hover:bg-slate-800 transition-colors"
                >
                  {t("صفحة الشهادة", "Certificate Page")}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Skills & Suggested Platforms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                <Layers className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                {t("المهارات المطلوبة", "Required Skills")}
              </div>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {idea.requiredSkills.map((sk) => (
                  <li key={sk} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
                    <span>{sk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t("المنصات المقترحة للبيع", "Suggested Platforms")}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {idea.platforms.join(" · ")}
              </p>
            </div>
          </div>

          {/* Ready Example Gig */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {t("مثال عنوان عرض جاهز للنسخ:", "Ready-to-copy gig example:")}
              </span>
              <button
                type="button"
                onClick={handleCopyGig}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
              >
                {copiedGig ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    {t("تم النسخ", "Copied")}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    {t("نسخ", "Copy")}
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{gigText}</p>
          </div>

          {/* Success Tips */}
          {idea.successTips.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t("نصائح عملية للنجاح السريع", "Practical Success Tips")}
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pr-4">
                {idea.successTips.map((tip, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
