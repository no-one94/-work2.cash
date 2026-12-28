import React from "react";
import { FileSearch, Loader2, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const PLATFORM_OPTIONS = [
  { id: "fiverr", label: "Fiverr" },
  { id: "upwork", label: "Upwork" },
  { id: "khamsat", label: "خمسات (Khamsat)" },
  { id: "mostaql", label: "مستقل (Mostaql)" },
];

interface InputSectionProps {
  platform: string;
  onPlatformChange: (platform: string) => void;
  profileText: string;
  onProfileTextChange: (text: string) => void;
  isLoading: boolean;
  remainingQuota: number;
  dailyLimit: number;
  onSubmit: (e: React.FormEvent) => void;
}

export const InputSection: React.FC<InputSectionProps> = ({
  platform,
  onPlatformChange,
  profileText,
  onProfileTextChange,
  isLoading,
  remainingQuota,
  dailyLimit,
  onSubmit,
}) => {
  const { t } = useLanguage();
  const charCount = profileText.trim().length;
  const canSubmit = !isLoading && charCount >= 15;

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 md:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
            <FileSearch className="w-4 h-4" />
            <span>
              {t(
                "محلل الملفات الشخصية بالذكاء الاصطناعي",
                "AI Freelance Profile Analyzer"
              )}
            </span>
          </div>
          <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100">
            {t(
              "افحص ملفك في الفريلانس واحصل على خطة تحسين فورية",
              "Audit your freelance profile & get actionable fixes"
            )}
          </h2>
        </div>

        <div className="text-xs font-mono-num text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg self-start sm:self-auto shrink-0">
          {t("الرصيد اليومي:", "Daily AI quota:")}{" "}
          <span className="font-bold text-slate-900 dark:text-slate-100">
            {remainingQuota}/{dailyLimit}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          {t("المنصة المستهدفة:", "Target Platform:")}
        </label>
        <div className="flex flex-wrap gap-2">
          {PLATFORM_OPTIONS.map((opt) => {
            const active = platform === opt.label;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onPlatformChange(opt.label)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? "bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="profileAnalyzerTextarea"
            className="text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            {t(
              "الصق نص النبذة التعريفية أو وصف خدمتك هنا (15 حرفاً على الأقل):",
              "Paste your profile bio or gig description here (min 15 chars):"
            )}
          </label>
          <span className="text-[11px] font-mono-num text-slate-400 dark:text-slate-500">
            {charCount} / 3000
          </span>
        </div>

        <textarea
          id="profileAnalyzerTextarea"
          rows={6}
          maxLength={3000}
          value={profileText}
          onChange={(e) => onProfileTextChange(e.target.value)}
          placeholder={t(
            "مثال: أنا مصمم جرافيك وكاتب محتوى أقدم خدمات تصميم منشورات إنستغرام وكتابة مقالات متوافقة مع السيو باستخدام Canva وأدوات مجانية...",
            "Example: I am a graphic designer and content writer specializing in social media creatives and SEO articles..."
          )}
          className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-600 resize-y leading-relaxed"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {t(
            "سيتم تحليل نقاط القوة والضعف والكلمات المفتاحية المفقودة واقتراح شهادة مجانية.",
            "Analyzes strengths, weaknesses, missing keywords, and recommends a free certificate."
          )}
        </span>

        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] bg-teal-700 hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-colors cursor-pointer shrink-0"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t("جارٍ التحليل...", "Analyzing...")}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>{t("حلل ملفي الشخصي", "Analyze My Profile")}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
