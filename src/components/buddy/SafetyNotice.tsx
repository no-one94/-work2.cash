import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, ShieldAlert, X } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { submitBuddySafetyReport } from "../../services/buddyPairService";

interface SafetyNoticeProps {
  pairId: string;
  reporterId: string;
  onReportSubmitted?: () => void;
}

const REPORT_REASONS = [
  { ar: "رسائل غير لائقة أو مسيئة", en: "Inappropriate or disrespectful behavior" },
  { ar: "طلب أموال أو ترويج لمواقع مدفوعة/احتيال", en: "Paid promotion, scam, or asking for money" },
  { ar: "إرسال روابط مشبوهة أو سبام", en: "Suspicious links or spam" },
  { ar: "طلب بيانات شخصية أو حسابات بنكية", en: "Asking for sensitive personal/bank info" },
  { ar: "سبب آخر", en: "Other reason" },
];

export const SafetyNotice: React.FC<SafetyNoticeProps> = ({
  pairId,
  reporterId,
  onReportSubmitted,
}) => {
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [reason, setReason] = useState(REPORT_REASONS[0].ar);
  const [details, setDetails] = useState("");
  const [alsoArchive, setAlsoArchive] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await submitBuddySafetyReport(reporterId, pairId, reason, details, alsoArchive);
      setSubmitted(true);
      setDetails("");
      onReportSubmitted?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t("تعذر إرسال البلاغ حالياً.", "Could not submit safety report right now.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
          <span>
            {t(
              "احترم رفيقك، هذا المكان للدعم والتشجيع فقط. للإبلاغ عن سلوك غير لائق،",
              "Respect your buddy—this space is strictly for free mutual encouragement. To report inappropriate behavior,"
            )}{" "}
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setError(null);
                setModalOpen(true);
              }}
              className="font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              {t("اضغط هنا", "click here")}
            </button>
          </span>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="safety-report-title"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <h4 id="safety-report-title">
                  {t("إبلاغ عن سلوك غير لائق وحماية الحساب", "Report Inappropriate Behavior")}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={t("إغلاق", "Close")}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {t("تم استلام البلاغ بسرية تامة", "Your report has been received confidentially")}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(
                    "شكراً لمساهمتك في إبقاء المنصة مجانية وآمنة 100% للجميع.",
                    "Thank you for helping keep this community 100% safe and respectful."
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  {t("حسناً", "Done")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
                <label className="block space-y-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 block">
                    {t("سبب البلاغ", "Reason")}
                  </span>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    {REPORT_REASONS.map((r) => (
                      <option key={r.ar} value={r.ar}>
                        {t(r.ar, r.en)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 block">
                    {t("تفاصيل إضافية (اختياري)", "Additional details (optional)")}
                  </span>
                  <textarea
                    rows={3}
                    maxLength={600}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={t(
                      "صف باختصار ما حدث لمساعدتنا في المراجعة...",
                      "Briefly describe what happened..."
                    )}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </label>

                <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={alsoArchive}
                    onChange={(e) => setAlsoArchive(e.target.checked)}
                    className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                  />
                  <span>
                    {t("إنهاء الشراكة الحالية فوراً وإغلاق الدردشة", "Immediately end this buddy pairing")}
                  </span>
                </label>

                {error && (
                  <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300">
                    {error}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg font-semibold cursor-pointer"
                  >
                    {t("إلغاء", "Cancel")}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-semibold disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    {t("إرسال البلاغ", "Submit Report")}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
