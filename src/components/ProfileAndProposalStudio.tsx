import React, { useState } from "react";
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileSearch,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  consumeDailyAiQuota,
  getCachedAiResponse,
  getDailyAiQuota,
  setCachedAiResponse,
} from "../utils/aiQuota";

interface RecommendedCertificate {
  title: string;
  provider: string;
  url: string;
  trustBoostNote: string;
}

interface AnalyzerResult {
  trustScore: number;
  trustAssessment: string;
  strengths: string[];
  improvements: string[];
  recommendedCertificates: RecommendedCertificate[];
  readyOutputTitle: string;
  readyOutputText: string;
}

export const ProfileAndProposalStudio: React.FC = () => {
  const [mode, setMode] = useState<"profile" | "proposal">("profile");
  const [platformName, setPlatformName] = useState("خمسات / مستقل");
  const [targetRole, setTargetRole] = useState("تسويق رقمي أو إدخال بيانات أو تطوير ويب");
  const [sourceText, setSourceText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzerResult | null>(null);
  const [copiedOutput, setCopiedOutput] = useState(false);

  const quotaInfo = getDailyAiQuota();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || sourceText.trim().length < 15) return;

    setErrorMsg(null);
    const cacheKey = `profile_proposal_${mode}_${platformName}_${targetRole}_${sourceText
      .trim()
      .toLowerCase()}`;
    const cached = getCachedAiResponse(cacheKey);
    if (cached) {
      try {
        setResult(JSON.parse(cached) as AnalyzerResult);
        return;
      } catch {
        // continue fresh fetch
      }
    }

    const quota = consumeDailyAiQuota();
    if (!quota.allowed) {
      setErrorMsg(
        `وصلت للحد اليومي المجاني لأدوات الذكاء الاصطناعي (${quotaInfo.limit} طلبات/يوم). يمكنك الاستمرار في استخدام قوالب الاستوديوهات المجانية وسيُجدد الرصيد غداً.`
      );
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/tools/profile-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          platformName,
          targetRole,
          sourceText: sourceText.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        result?: AnalyzerResult;
        error?: string;
      };
      if (!res.ok || !data.result) {
        throw new Error(data.error || "تعذر تحليل النص حالياً.");
      }
      setResult(data.result);
      setCachedAiResponse(cacheKey, JSON.stringify(data.result));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyOutput = async () => {
    if (!result?.readyOutputText) return;
    try {
      await navigator.clipboard.writeText(result.readyOutputText);
      setCopiedOutput(true);
      setTimeout(() => setCopiedOutput(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
              <FileSearch className="w-4 h-4" />
              <span>أداة مجانية 100% · قياس عامل الثقة والشهادات المجانية</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              محلل الملف الشخصي ومولد العروض التقديمية (Trust Factor)
            </h2>
            <p className="text-xs md:text-sm text-slate-600">
              ألصق نبذة حسابك أو تفاصيل مشروع عميل لتحصل على تقييم «عامل الثقة»، وشهادات مجانية ترفع فرص قبولك، وصياغة جاهزة للنسخ.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start">
            <button
              type="button"
              onClick={() => setMode("profile")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === "profile" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              تحليل الملف الشخصي
            </button>
            <button
              type="button"
              onClick={() => setMode("proposal")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === "proposal" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              توليد عرض لعميل
            </button>
          </div>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1 text-xs block">
              <span className="font-semibold text-slate-700 block">المنصة المستهدفة</span>
              <input
                type="text"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                placeholder="خمسات، مستقل، Upwork، Fiverr..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>
            <label className="space-y-1 text-xs block">
              <span className="font-semibold text-slate-700 block">المجال أو المهارة</span>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="مثال: إدخال بيانات Excel، تسويق رقمي، تصميم واجهات..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>
          </div>

          <label className="space-y-1 text-xs block">
            <span className="font-semibold text-slate-700 block">
              {mode === "profile"
                ? "ألصق نص النبذة التعريفية الحالية في حسابك:"
                : "ألصق وصف المشروع الذي نشره العميل:"}
            </span>
            <textarea
              rows={5}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder={
                mode === "profile"
                  ? "مثال: أنا مهتم بالعمل الحر وأجيد استخدام الكمبيوتر وأبحث عن مهام كتابة أو إدخال بيانات بسرعة..."
                  : "مثال: مطلوب شخص لتنظيم 500 صف بيانات في ملف Excel وإعداد ملخص رسوم بيانية خلال 48 ساعة..."
              }
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </label>

          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 font-mono-num">
              الرصيد اليومي المجاني المتبقي: {quotaInfo.remaining}/{quotaInfo.limit}
            </span>
            <button
              type="submit"
              disabled={isLoading || sourceText.trim().length < 15}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white text-xs md:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  جارٍ التحليل وحساب عامل الثقة...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  {mode === "profile" ? "تحليل الملف + قياس عامل الثقة" : "توليد العرض المقنع"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-slide-up">
          {/* Trust Factor & Free Certificates */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  <span>عامل الثقة (Trust Factor)</span>
                </div>
                <span className="text-2xl font-bold font-mono-num text-teal-700">
                  {Math.min(100, Math.max(0, result.trustScore))}%
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-700 transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, result.trustScore))}%` }}
                />
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{result.trustAssessment}</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Award className="w-4 h-4 text-amber-600" />
                <span>شهادات مجانية مقترحة لرفع القبول</span>
              </div>
              <div className="space-y-3">
                {result.recommendedCertificates.map((cert, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg space-y-1.5 text-xs"
                  >
                    <div className="font-bold text-slate-900">{cert.title}</div>
                    <div className="text-teal-800 font-semibold">{cert.provider}</div>
                    <p className="text-slate-700 leading-relaxed">{cert.trustBoostNote}</p>
                    {cert.url && cert.url.startsWith("http") && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-teal-800 font-bold hover:underline pt-0.5"
                      >
                        الانتقال للمسار المجاني
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths, Improvements & Ready Output */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <h3 className="text-sm font-bold text-emerald-800">نقاط القوة الحالية</h3>
                <ul className="space-y-2 text-xs text-slate-700">
                  {result.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <h3 className="text-sm font-bold text-amber-800">تعديلات فورية مطلوبة</h3>
                <ul className="space-y-2 text-xs text-slate-700 list-disc pr-4">
                  {result.improvements.map((imp, i) => (
                    <li key={i} className="leading-relaxed">
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">{result.readyOutputTitle}</h3>
                <button
                  type="button"
                  onClick={handleCopyOutput}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 cursor-pointer"
                >
                  {copiedOutput ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      تم النسخ
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      نسخ النص الجاهز
                    </>
                  )}
                </button>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs md:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                {result.readyOutputText}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
