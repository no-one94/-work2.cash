import React, { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  GraduationCap,
  KeyRound,
  ListOrdered,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

export interface ProfileAnalysisPayload {
  score: number;
  strengths: string[];
  weaknesses: string[];
  missingKeywords: string[];
  suggestions: string[];
  recommendedFreeCert: {
    title: string;
    provider: string;
    url: string;
  };
}

interface ResultsSectionProps {
  analysis: ProfileAnalysisPayload;
}

function safeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({ analysis }) => {
  const { t } = useLanguage();
  const [copiedKeyword, setCopiedKeyword] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const handleCopyKeyword = async (kw: string) => {
    try {
      await navigator.clipboard.writeText(kw);
      setCopiedKeyword(kw);
      setTimeout(() => setCopiedKeyword((prev) => (prev === kw ? null : prev)), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopySuggestions = async () => {
    const lines = [
      `${t("تقييم الملف الشخصي:", "Profile Score:")} ${analysis.score}/100`,
      "",
      t("نقاط القوة:", "Strengths:"),
      ...analysis.strengths.map((s) => `- ${s}`),
      "",
      t("نقاط الضعف:", "Weaknesses:"),
      ...analysis.weaknesses.map((w) => `- ${w}`),
      "",
      t("كلمات مفتاحية مقترحة:", "Missing Keywords:"),
      analysis.missingKeywords.join("، "),
      "",
      t("اقتراحات التحسين:", "Improvement Suggestions:"),
      ...analysis.suggestions.map((sug, i) => `${i + 1}. ${sug}`),
      "",
      `${t("شهادة مجانية مرشحة:", "Recommended Free Certificate:")} ${analysis.recommendedFreeCert.title} (${analysis.recommendedFreeCert.provider})`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const certUrl = safeExternalUrl(analysis.recommendedFreeCert?.url || "");

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/70 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h3>{t("نقاط القوة", "Strengths")}</h3>
          </div>
          <ul className="space-y-2.5">
            {analysis.strengths.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/70 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <h3>{t("نقاط الضعف", "Weaknesses")}</h3>
          </div>
          <ul className="space-y-2.5">
            {analysis.weaknesses.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Missing Keywords (Interactive Copy Buttons) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <KeyRound className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <h3>{t("كلمات مفتاحية مفقودة (اضغط للنسخ)", "Missing Keywords (Click to copy)")}</h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {analysis.missingKeywords.map((kw, idx) => {
            const isCopied = copiedKeyword === kw;
            return (
              <button
                key={`${kw}_${idx}`}
                type="button"
                onClick={() => handleCopyKeyword(kw)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isCopied
                    ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-300"
                }`}
              >
                <span>{kw}</span>
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Improvement Suggestions (Numbered List) + Copy All */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <ListOrdered className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            <h3>{t("اقتراحات التحسين العملية", "Actionable Improvement Suggestions")}</h3>
          </div>

          <button
            type="button"
            onClick={handleCopySuggestions}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-900 dark:bg-teal-700 hover:bg-slate-800 dark:hover:bg-teal-800 text-white transition-colors cursor-pointer"
          >
            {copiedAll ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>
              {copiedAll
                ? t("تم نسخ التقرير", "Copied")
                : t("نسخ الاقتراحات", "Copy Suggestions")}
            </span>
          </button>
        </div>

        <ol className="space-y-2.5">
          {analysis.suggestions.map((sug, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 rounded-xl p-3"
            >
              <span className="w-6 h-6 rounded-lg bg-teal-700 text-white font-mono-num text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span>{sug}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Recommended Free Certificate */}
      {analysis.recommendedFreeCert?.title && (
        <div className="bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                {t("شهادة مجانية مقترحة لتعزيز الثقة", "Recommended Free Certificate")}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {analysis.recommendedFreeCert.title}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {analysis.recommendedFreeCert.provider}
              </div>
            </div>
          </div>

          {certUrl && (
            <a
              href={certUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-white dark:bg-slate-900 border border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-300 text-xs font-bold rounded-xl hover:bg-teal-100/60 dark:hover:bg-teal-900/40 transition-colors shrink-0"
            >
              <span>{t("فتح الشهادة المجانية", "Open Free Course")}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
};
