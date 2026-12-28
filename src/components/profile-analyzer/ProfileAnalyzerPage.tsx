import React, { useState } from "react";
import { AlertCircle } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import {
  consumeDailyAiQuota,
  getCachedAiResponse,
  getDailyAiQuota,
  setCachedAiResponse,
} from "../../utils/aiQuota";
import { InputSection } from "./InputSection";
import { LoadingState } from "./LoadingState";
import {
  ResultsSection,
  type ProfileAnalysisPayload,
} from "./ResultsSection";
import { ScoreCard } from "./ScoreCard";

export const ProfileAnalyzerPage: React.FC = () => {
  const { t } = useLanguage();
  const [platform, setPlatform] = useState("Fiverr");
  const [profileText, setProfileText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ProfileAnalysisPayload | null>(null);
  const [quota, setQuota] = useState(() => getDailyAiQuota());

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = profileText.trim();
    if (isLoading || cleaned.length < 15) return;

    setErrorMessage(null);
    const cacheKey = `profile_analyzer_v1_${platform}_${cleaned.toLowerCase()}`;
    const cached = getCachedAiResponse(cacheKey);
    if (cached) {
      try {
        setAnalysis(JSON.parse(cached) as ProfileAnalysisPayload);
        return;
      } catch {
        // proceed with fresh request
      }
    }

    const check = consumeDailyAiQuota();
    setQuota(getDailyAiQuota());
    if (!check.allowed) {
      setErrorMessage(
        t(
          `وصلت للحد اليومي المجاني (${quota.limit} طلبات/يوم). يمكنك تجربة الأداة غداً أو الاستفادة من قوالب الاستوديوهات المجانية.`,
          `You reached today's free limit (${quota.limit} requests/day). Try again tomorrow or use our free studio templates.`
        )
      );
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/tools/profile-analyzer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform,
          profileText: cleaned,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        analysis?: ProfileAnalysisPayload;
        error?: string;
      };

      if (!response.ok || !data.analysis) {
        throw new Error(
          data.error ||
            t(
              "تعذر تحليل الملف الشخصي حالياً، يرجى المحاولة مرة أخرى.",
              "Could not analyze profile right now. Please try again."
            )
        );
      }

      setAnalysis(data.analysis);
      setCachedAiResponse(cacheKey, JSON.stringify(data.analysis));
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : t("حدث خطأ غير متوقع.", "An unexpected error occurred.")
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <InputSection
        platform={platform}
        onPlatformChange={setPlatform}
        profileText={profileText}
        onProfileTextChange={setProfileText}
        isLoading={isLoading}
        remainingQuota={quota.remaining}
        dailyLimit={quota.limit}
        onSubmit={handleAnalyze}
      />

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 px-4 py-3.5 text-xs md:text-sm text-rose-900 dark:text-rose-200 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {isLoading ? (
        <LoadingState />
      ) : (
        analysis && (
          <div className="space-y-5">
            <ScoreCard score={analysis.score} />
            <ResultsSection analysis={analysis} />
          </div>
        )
      )}
    </div>
  );
};
