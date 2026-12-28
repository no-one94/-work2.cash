import React, { useState } from "react";
import { Award, Check, Copy, Printer, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

interface MilestoneCertificateModalProps {
  recipientName: string;
  earnedUsd: number;
  planTitle: string;
  onClose: () => void;
}

export const MilestoneCertificateModal: React.FC<MilestoneCertificateModalProps> = ({
  recipientName,
  earnedUsd,
  planTitle,
  onClose,
}) => {
  const { t } = useLanguage();
  const [copiedPost, setCopiedPost] = useState(false);

  const milestoneTitle =
    earnedUsd >= 100
      ? t("شهادة إنجاز أول 100 دولار", "First $100 Milestone Certificate")
      : t("شهادة تحقيق الهدف التنفيذي", "Goal Milestone Certificate");

  const todayFormatted = new Date().toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const linkedInPost =
    earnedUsd >= 100
      ? `سعيد بمشاركة تحقيق أول $${earnedUsd.toFixed(
          2
        )} عبر العمل الحر والمنصات الموثوقة ضمن خطة الـ 3 أيام برأس مال لا يتجاوز 5$ على منصة «ساعدني — خطة العمل السريع» (Help me).\n\n#العمل_الحر #المهارات_الرقمية #تعلم_مجاني #ساعدني`
      : `أتممت بنجاح هدفي العملي (${planTitle}) بمبلغ $${earnedUsd.toFixed(
          2
        )} عبر منصة «ساعدني — خطة العمل السريع».\n\n#العمل_الحر #التطوير_المهني #ساعدني`;

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(linkedInPost);
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={milestoneTitle}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls (hidden in print) */}
        <div className="no-print px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Award className="w-4 h-4 text-amber-600" />
            <span>{milestoneTitle}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("إغلاق", "Close")}
            className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Card */}
        <div className="p-6 sm:p-8">
          <div className="border-4 border-double border-teal-700/80 rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-white via-teal-50/30 to-amber-50/30 text-center space-y-5 text-slate-900">
            <div className="mx-auto w-20 h-20 rounded-xl bg-white p-1.5 border border-slate-200 shadow-xs flex items-center justify-center">
              <img
                src="/assets/aistudio/watermarked_img_15903319297956985804_1f3ddf8a.webp"
                alt="ساعدني — Help me"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold tracking-wider text-teal-700 uppercase">
                {t("منصة ساعدني — خطة العمل السريع", "Help me — Quick Action Plan")}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
                {milestoneTitle}
              </h2>
            </div>

            <p className="text-sm text-slate-600">
              {t("تُمنح هذه الشهادة التقديرية إلى:", "This milestone certificate is awarded to:")}
            </p>

            <div className="text-xl sm:text-2xl font-bold text-teal-800 border-b-2 border-teal-700/30 pb-2 inline-block px-6">
              {recipientName}
            </div>

            <p className="text-xs sm:text-sm text-slate-700 max-w-lg mx-auto leading-relaxed">
              {t(
                `تقديراً للالتزام والتنفيذ العملي في خطة «${planTitle}» وتحقيق عائد موثّق قدره $${earnedUsd.toFixed(
                  2
                )} عبر منصات موثوقة ومجانية البدء.`,
                `In recognition of practical execution in "${planTitle}" and logging $${earnedUsd.toFixed(
                  2
                )} through verified $0–$5 platforms.`
              )}
            </p>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>{t("التاريخ:", "Date:")} {todayFormatted}</span>
              <span className="font-mono-num font-bold text-emerald-700">
                ${earnedUsd.toFixed(2)} USD
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="no-print px-6 py-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyPost}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-xs font-semibold rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            {copiedPost ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                {t("تم نسخ منشور LinkedIn!", "LinkedIn post copied!")}
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                {t("نسخ منشور للمشاركة على LinkedIn", "Copy LinkedIn Share Post")}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            {t("طباعة / حفظ شهادة PDF", "Print / Save PDF Certificate")}
          </button>
        </div>
      </div>
    </div>
  );
};
