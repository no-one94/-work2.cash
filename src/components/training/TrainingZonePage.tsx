import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileText,
  FolderPlus,
  GraduationCap,
  Lightbulb,
  Loader2,
  Printer,
  SearchCode,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  MOCK_PORTFOLIO_PROJECTS,
  REJECTION_ANALYZER_SAMPLE,
  TRAINING_SIMULATIONS,
  ZERO_CAPITAL_TOOLKIT,
  type MockPortfolioProject,
  type TrainingSimulation,
} from "../../data/trainingZoneData";
import { useDebouncedLocalStorage } from "../../utils/debouncedStorage";
import type { SiteTab } from "../SiteAssistantWidget";

type TrainingSubTab = "simulator" | "rejection" | "toolkit" | "portfolio";

interface SimulationEvaluation {
  score: number;
  strengths: string[];
  improvements: string[];
  tip: string;
}

interface RejectionAnalysis {
  possibleReasons: string[];
  weaknesses: string[];
  improvedProposal: string;
  learningTip: string;
}

interface PortfolioProgressEntry {
  completed: boolean;
  workNote: string;
  completedAt?: string;
}

const PORTFOLIO_STORAGE_KEY = "saedni_training_portfolio_v1";

interface TrainingZonePageProps {
  onNavigateTab?: (tab: SiteTab) => void;
}

export const TrainingZonePage: React.FC<TrainingZonePageProps> = ({ onNavigateTab }) => {
  const [subTab, setSubTab] = useState<TrainingSubTab>("simulator");

  // --- Feature 1: Micro-Project Simulator ---
  const [activeSimId, setActiveSimId] = useState<string>(TRAINING_SIMULATIONS[0].id);
  const [submissionText, setSubmissionText] = useState<string>("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [evalResult, setEvalResult] = useState<SimulationEvaluation | null>(null);

  const activeSim: TrainingSimulation =
    TRAINING_SIMULATIONS.find((s) => s.id === activeSimId) ?? TRAINING_SIMULATIONS[0];

  const handleSelectSimulation = (sim: TrainingSimulation) => {
    setActiveSimId(sim.id);
    setSubmissionText("");
    setEvalResult(null);
    setEvalError(null);
  };

  const handleEvaluateSimulation = async () => {
    if (submissionText.trim().length < 15) {
      setEvalError("يرجى كتابة محاولتك التدريبية (15 حرفاً على الأقل) قبل طلب التقييم.");
      return;
    }
    setIsEvaluating(true);
    setEvalError(null);
    try {
      const res = await fetch("/api/training/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: activeSim.title,
          skill: activeSim.skill,
          brief: activeSim.brief,
          evaluationCriteria: activeSim.evaluationCriteria,
          submissionText: submissionText.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "تعذر تقييم المحاولة حالياً.");
      }
      setEvalResult(data.evaluation);
    } catch (err) {
      setEvalError(err instanceof Error ? err.message : "حدث خطأ غير متوقع أثناء التقييم.");
    } finally {
      setIsEvaluating(false);
    }
  };

  // --- Feature 2: Rejection Analyzer ---
  const [jobDescription, setJobDescription] = useState("");
  const [proposalSent, setProposalSent] = useState("");
  const [rejectionType, setRejectionType] = useState<
    "no_response" | "explicit_rejection" | "price_issue" | "other"
  >("no_response");
  const [isAnalyzingRejection, setIsAnalyzingRejection] = useState(false);
  const [rejectionError, setRejectionError] = useState<string | null>(null);
  const [rejectionResult, setRejectionResult] = useState<RejectionAnalysis | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleAnalyzeRejection = async () => {
    if (jobDescription.trim().length < 15 || proposalSent.trim().length < 15) {
      setRejectionError("يرجى تعبئة وصف المشروع ونص العرض الذي أرسلته (15 حرفاً على الأقل لكل حقل).");
      return;
    }
    setIsAnalyzingRejection(true);
    setRejectionError(null);
    try {
      const res = await fetch("/api/training/analyze-rejection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription: jobDescription.trim(),
          proposalSent: proposalSent.trim(),
          rejectionType,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "تعذر تحليل العرض حالياً.");
      }
      setRejectionResult(data.analysis);
    } catch (err) {
      setRejectionError(err instanceof Error ? err.message : "حدث خطأ غير متوقع أثناء التحليل.");
    } finally {
      setIsAnalyzingRejection(false);
    }
  };

  // --- Feature 3: Zero-Capital Toolkit ---
  const [toolkitCategory, setToolkitCategory] = useState<
    "الكل" | "التصميم" | "الفيديو" | "الكتابة" | "الإنتاجية"
  >("الكل");
  const [hideLimitedFree, setHideLimitedFree] = useState(false);

  const filteredTools = useMemo(() => {
    return ZERO_CAPITAL_TOOLKIT.filter((tool) => {
      const matchCat = toolkitCategory === "الكل" || tool.category === toolkitCategory;
      const matchFree = !hideLimitedFree || tool.isFullyFree;
      return matchCat && matchFree;
    });
  }, [toolkitCategory, hideLimitedFree]);

  // --- Feature 4: Quick Portfolio Generator ---
  const [portfolioSkill, setPortfolioSkill] = useState<string>("الكل");
  const [activeWorkModalId, setActiveWorkModalId] = useState<string | null>(
    MOCK_PORTFOLIO_PROJECTS[0].id
  );
  const [portfolioState, setPortfolioState] = useDebouncedLocalStorage<
    Record<string, PortfolioProgressEntry>
  >(PORTFOLIO_STORAGE_KEY, {});

  const skillOptions = ["الكل", ...Array.from(new Set(MOCK_PORTFOLIO_PROJECTS.map((p) => p.skill)))];

  const visibleMockProjects = useMemo(() => {
    return MOCK_PORTFOLIO_PROJECTS.filter(
      (p) => portfolioSkill === "الكل" || p.skill === portfolioSkill
    );
  }, [portfolioSkill]);

  const completedPortfolioProjects = useMemo(() => {
    return MOCK_PORTFOLIO_PROJECTS.filter((p) => portfolioState[p.id]?.completed);
  }, [portfolioState]);

  const totalCompletedCount = completedPortfolioProjects.length;
  const totalProjectsCount = MOCK_PORTFOLIO_PROJECTS.length;
  const portfolioPct =
    totalProjectsCount > 0 ? Math.round((totalCompletedCount / totalProjectsCount) * 100) : 0;

  const toggleProjectCompleted = (projectId: string) => {
    setPortfolioState((prev) => {
      const current = prev[projectId] ?? { completed: false, workNote: "" };
      return {
        ...prev,
        [projectId]: {
          ...current,
          completed: !current.completed,
          completedAt: !current.completed ? new Date().toLocaleDateString("ar-EG") : undefined,
        },
      };
    });
  };

  const updateProjectWorkNote = (projectId: string, workNote: string) => {
    setPortfolioState((prev) => {
      const current = prev[projectId] ?? { completed: false, workNote: "" };
      return {
        ...prev,
        [projectId]: {
          ...current,
          workNote,
        },
      };
    });
  };

  const copyText = (id: string, text: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const buildPortfolioShareSummary = (): string => {
    if (completedPortfolioProjects.length === 0) return "";
    const lines = completedPortfolioProjects.map((p: MockPortfolioProject, idx: number) => {
      const note = portfolioState[p.id]?.workNote?.trim();
      return `${idx + 1}. ${p.title} (${p.skill})\n   - المخرج: ${p.deliverable}${
        note ? `\n   - رابط/وصف النموذج: ${note}` : ""
      }`;
    });
    return `ملخص معرض الأعمال التدريبي (أعمال تطبيقية تم تنفيذها لبناء الخبرة):\n\n${lines.join(
      "\n\n"
    )}\n\n*ملاحظة: هذه نماذج تدريبية تطبيقية تُظهر مستوى التنفيذ قبل استلام مشاريع العملاء.`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Permanent Mandatory Non-Dismissible Training Zone Disclaimer */}
      <div
        role="note"
        className="bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3"
      >
        <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed space-y-1">
          <div className="font-bold">
            منطقة التدريب التطبيقي: هذه المحاكاة للتدريب فقط، ليست مشاريع حقيقية ولا تتضمن دفعاً أو استلاماً لأموال
          </div>
          <p className="text-amber-800 dark:text-amber-200/90">
            هذه الأدوات صُممت لاكتساب الخبرة وبناء معرض أعمالك الأول بأمان قبل التقديم على عملاء حقيقيين في المنصات الموثوقة.
          </p>
        </div>
      </div>

      {/* Header & 4-Tool Navigation Tabs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
              <GraduationCap className="w-4 h-4" />
              <span>التعلّم بالممارسة العملية · $0 تكلفة</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white font-display">
              منطقة التدريب (Training Zone)
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              درّب نفسك على تنفيذ الطلبات المصغرة، واكتشف سبب رفض العروض، وجهّز أول معرض أعمال مجاني بالكامل.
            </p>
          </div>
          {onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab("directory")}
              className="px-4 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              جاهز للسوق الحقيقي؟ افتح دليل المواقع
            </button>
          )}
        </div>

        {/* Clean Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSubTab("simulator")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "simulator"
                ? "bg-slate-900 dark:bg-teal-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            1. محاكي المشاريع المصغرة
          </button>
          <button
            type="button"
            onClick={() => setSubTab("rejection")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "rejection"
                ? "bg-slate-900 dark:bg-teal-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <SearchCode className="w-3.5 h-3.5" />
            2. محلل الرفض التدريبي
          </button>
          <button
            type="button"
            onClick={() => setSubTab("toolkit")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "toolkit"
                ? "bg-slate-900 dark:bg-teal-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            3. صندوق أدوات الصفر دولار
          </button>
          <button
            type="button"
            onClick={() => setSubTab("portfolio")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "portfolio"
                ? "bg-slate-900 dark:bg-teal-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <FolderPlus className="w-3.5 h-3.5" />
            4. مولد معرض الأعمال السريع ({totalCompletedCount}/{totalProjectsCount})
          </button>
        </div>
      </div>

      {/* TAB 1: MICRO-PROJECT SIMULATOR */}
      {subTab === "simulator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Simulations List */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            <div className="p-4 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                مشاريع محاكاة تدريبية ({TRAINING_SIMULATIONS.length})
              </h2>
              <span className="text-xs text-amber-700 dark:text-amber-400 font-medium">
                وهمية للتدريب
              </span>
            </div>
            {TRAINING_SIMULATIONS.map((sim) => {
              const isSelected = activeSim.id === sim.id;
              return (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => handleSelectSimulation(sim)}
                  className={`w-full text-right p-4 transition-colors cursor-pointer block ${
                    isSelected
                      ? "bg-teal-50/70 dark:bg-teal-950/40"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{sim.skill}</span>
                        <span aria-hidden="true">·</span>
                        <span>{sim.difficulty}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                        <GraduationCap className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>{sim.title}</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap shrink-0">
                      {isSelected ? "مفتوح" : "ابدأ التدريب"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Simulation Workspace + Evaluation Result */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {activeSim.skill} · {activeSim.difficulty} · محاكاة غير مالية
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                    <GraduationCap className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                    {activeSim.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionText(activeSim.sampleDraft);
                    setEvalError(null);
                  }}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  تعبئة مسودة استرشادية للتجربة
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  طلب العميل الوهمي (Brief):
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                  {activeSim.brief}
                </p>
                {activeSim.practiceNote && (
                  <p className="text-xs text-teal-800 dark:text-teal-300 pt-1">
                    {activeSim.practiceNote}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  معايير التقييم التي سيفحصها المدرب الذكي:
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {activeSim.evaluationCriteria.map((criterion) => (
                    <li key={criterion} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <span>{criterion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="sim-submission"
                  className="block text-xs font-bold text-slate-900 dark:text-white"
                >
                  مساحة عملك التدريبية:
                </label>
                <textarea
                  id="sim-submission"
                  rows={6}
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  placeholder="اكتب حلك هنا أو صف خطوات تصميمك كما ستقدمها للعميل..."
                  className="w-full p-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              {evalError && (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
                  {evalError}
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                  {submissionText.trim().length} حرف
                </span>
                <button
                  type="button"
                  disabled={isEvaluating}
                  onClick={handleEvaluateSimulation}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isEvaluating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      جارٍ تقييم محاولتك...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      احصل على تقييمي
                    </>
                  )}
                </button>
              </div>
            </div>

            {evalResult && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      نتيجة التقييم التدريبي (استرشادية)
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      التقييم العام لمحاولتك
                    </h4>
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-teal-700 dark:text-teal-400">
                    {Math.max(1, Math.min(10, Number(evalResult.score) || 0))} / 10
                  </div>
                </div>

                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      evalResult.score >= 8
                        ? "bg-emerald-600"
                        : evalResult.score >= 5
                        ? "bg-amber-500"
                        : "bg-rose-500"
                    }`}
                    style={{ width: `${Math.min(100, Math.max(10, evalResult.score * 10))}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-2">
                    <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                      نقاط القوة
                    </div>
                    <ul className="space-y-1.5 text-xs text-emerald-800 dark:text-emerald-300">
                      {evalResult.strengths.map((s, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 space-y-2">
                    <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                      نقاط للتحسين
                    </div>
                    <ul className="space-y-1.5 text-xs text-amber-800 dark:text-amber-300">
                      {evalResult.improvements.map((imp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  <span className="font-bold text-slate-900 dark:text-white">نصيحة ختامية: </span>
                  {evalResult.tip}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: REJECTION ANALYZER */}
      {subTab === "rejection" && (
        <div className="space-y-6">
          <div className="bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>
              أداة تدريبية: النتائج استرشادية لمساعدتك على التعلّم من الأخطاء وتحسين العروض القادمة، وليست حكماً نهائياً على جودة عملك.
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  محلل الرفض التدريبي (Rejection Analyzer)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  الصق وصف الوظيفة والعرض الذي أرسلته لتحصل على تشخيص عملي ونسخة محسّنة قابلة للنسخ.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setJobDescription(REJECTION_ANALYZER_SAMPLE.jobDescription);
                  setProposalSent(REJECTION_ANALYZER_SAMPLE.proposalSent);
                  setRejectionType(REJECTION_ANALYZER_SAMPLE.rejectionType);
                  setRejectionError(null);
                }}
                className="px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                تعبئة مثال تدريبي جاهز
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="rej-job-desc"
                  className="block text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  وصف الوظيفة / المشروع
                </label>
                <textarea
                  id="rej-job-desc"
                  rows={5}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="الصق هنا وصف المشروع الذي قدّمت عليه..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rej-proposal-sent"
                  className="block text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  العرض الذي أرسلته
                </label>
                <textarea
                  id="rej-proposal-sent"
                  rows={5}
                  value={proposalSent}
                  onChange={(e) => setProposalSent(e.target.value)}
                  placeholder="الصق هنا نص العرض الذي أرسلته للعميل..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 sm:w-72">
                <label
                  htmlFor="rej-type"
                  className="block text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  نوع النتيجة / الرفض
                </label>
                <select
                  id="rej-type"
                  value={rejectionType}
                  onChange={(e) =>
                    setRejectionType(
                      e.target.value as "no_response" | "explicit_rejection" | "price_issue" | "other"
                    )
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  <option value="no_response">لم يرد أحد</option>
                  <option value="explicit_rejection">رفض صريح</option>
                  <option value="price_issue">مشكلة في السعر / الميزانية</option>
                  <option value="other">أخرى</option>
                </select>
              </div>

              <button
                type="button"
                disabled={isAnalyzingRejection}
                onClick={handleAnalyzeRejection}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isAnalyzingRejection ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    جارٍ تحليل العرض...
                  </>
                ) : (
                  <>
                    <SearchCode className="w-4 h-4" />
                    حلل وأرشدني
                  </>
                )}
              </button>
            </div>

            {rejectionError && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
                {rejectionError}
              </div>
            )}
          </div>

          {rejectionResult && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  الأسباب المحتملة للرفض
                </h3>
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {rejectionResult.possibleReasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-num font-bold text-slate-400">{idx + 1}.</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <SearchCode className="w-4 h-4 text-rose-600" />
                  تحليل نقاط الضعف في العرض
                </h3>
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {rejectionResult.weaknesses.map((w, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-num font-bold text-slate-400">{idx + 1}.</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-emerald-950 dark:text-emerald-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    النسخة المحسّنة المقترحة للعرض (جاهزة للتعديل والنسخ)
                  </h3>
                  <button
                    type="button"
                    onClick={() => copyText("improved-proposal", rejectionResult.improvedProposal)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 text-xs font-semibold rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors cursor-pointer"
                  >
                    {copiedId === "improved-proposal" ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        تم النسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        نسخ العرض
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed bg-white/80 dark:bg-slate-900/70 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  {rejectionResult.improvedProposal}
                </pre>
              </div>

              <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">الخلاصة التعليمية للعرض القادم: </span>
                  {rejectionResult.learningTip}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ZERO-CAPITAL TOOLKIT */}
      {subTab === "toolkit" && (
        <div className="space-y-5">
          <div className="bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-xl p-4 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>
              جميع هذه الأدوات مجانية 100% أو تمنحك خطة مجانية قوية، لا تحتاج لشراء أي برنامج أو اشتراك للبدء في العمل الحر.
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["الكل", "التصميم", "الفيديو", "الكتابة", "الإنتاجية"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setToolkitCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    toolkitCategory === cat
                      ? "bg-emerald-700 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setHideLimitedFree((prev) => !prev)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                hideLimitedFree
                  ? "bg-emerald-700 border-emerald-700 text-white"
                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              }`}
            >
              {hideLimitedFree
                ? "✓ يعرض الأدوات المجانية بالكامل فقط"
                : "إخفاء الأدوات ذات النسخة المجانية المحدودة"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {tool.category} ·{" "}
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {tool.isFullyFree ? "مجاني 100%" : "خطة مجانية قوية"}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {tool.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tool.description}
                  </p>
                  <div className="text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-lg px-2.5 py-1.5">
                    {tool.freeTier}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      الاستخدامات الأفضل:{" "}
                    </span>
                    {tool.bestFor.join(" · ")}
                  </div>
                </div>

                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-900 dark:bg-emerald-700 hover:bg-slate-800 dark:hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  افتح الأداة
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: QUICK PORTFOLIO GENERATOR */}
      {subTab === "portfolio" && (
        <div className="space-y-6">
          <div className="bg-sky-50/80 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl p-4 text-xs sm:text-sm text-sky-950 dark:text-sky-100 flex items-start gap-2.5">
            <Award className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0 mt-0.5" />
            <span>
              معرض تدريبي: هذه مشاريع وهمية لمساعدتك على بناء معرض أعمالك الأول. استبدلها لاحقاً بأعمال حقيقية أنجزتها لعملاء حقيقيين.
            </span>
          </div>

          {/* Progress Bar + Skill Selector */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  تقدّمك في بناء معرض الأعمال التدريبي
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-mono-num">
                  أكملت {totalCompletedCount} من {totalProjectsCount} مشاريع تدريبية ({portfolioPct}%)
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {skillOptions.map((sk) => (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => setPortfolioSkill(sk)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      portfolioSkill === sk
                        ? "bg-slate-900 dark:bg-teal-700 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {sk}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 transition-all duration-300"
                style={{ width: `${portfolioPct}%` }}
              />
            </div>
          </div>

          {/* Mock Projects List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleMockProjects.map((project) => {
              const entry = portfolioState[project.id] ?? { completed: false, workNote: "" };
              const isOpen = activeWorkModalId === project.id;
              return (
                <div
                  key={project.id}
                  className={`bg-white dark:bg-slate-900 border rounded-xl p-5 space-y-3 ${
                    entry.completed
                      ? "border-emerald-300 dark:border-emerald-800"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {project.skill} · {project.suggestedTool}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                        {entry.completed && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                        <span>{project.title}</span>
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                      {entry.completed ? "مكتمل" : "تدريبي"}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.brief}
                  </p>
                  <div className="text-xs text-slate-700 dark:text-slate-200">
                    <span className="font-semibold">التسليم المطلوب: </span>
                    {project.deliverable}
                  </div>

                  {isOpen && (
                    <div className="pt-2 space-y-2 border-t border-slate-100 dark:border-slate-800">
                      <label
                        htmlFor={`work-note-${project.id}`}
                        className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400"
                      >
                        أضف رابط نموذجك (Google Drive / Canva / GitHub) أو وصفاً لما نفذته:
                      </label>
                      <input
                        id={`work-note-${project.id}`}
                        type="text"
                        value={entry.workNote}
                        onChange={(e) => updateProjectWorkNote(project.id, e.target.value)}
                        placeholder="مثال: https://canva.com/... أو وصف النتيجة المنجزة"
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveWorkModalId(isOpen ? null : project.id)}
                      className="px-3.5 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      {isOpen ? "إخفاء الملاحظة" : "ابدأ العمل / أضف رابطاً"}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleProjectCompleted(project.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        entry.completed
                          ? "bg-emerald-700 text-white hover:bg-emerald-800"
                          : "bg-teal-700 text-white hover:bg-teal-800"
                      }`}
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" />
                      {entry.completed ? "مكتمل في المعرض" : "علّم كمكتمل"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Portfolio Preview */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  معاينة معرض أعمالك التدريبي ({completedPortfolioProjects.length})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  تظهر هنا الأعمال التي أتممتها لتتمكن من تصديرها أو مشاركتها في عروضك.
                </p>
              </div>
              {completedPortfolioProjects.length > 0 && (
                <div className="no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyText("portfolio-share", buildPortfolioShareSummary())}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedId === "portfolio-share" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        تم نسخ الملخص للمشاركة
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        نسخ للمشاركة مع العملاء
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    تصدير / طباعة PDF
                  </button>
                </div>
              )}
            </div>

            {completedPortfolioProjects.length === 0 ? (
              <div className="py-8 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                لم تُعلّم أي مشروع تدريبي كمكتمل بعد. أنجز نموذجاً واحداً أعلاه ثم اضغط «علّم كمكتمل» ليظهر في معرضك فوراً.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedPortfolioProjects.map((item) => {
                  const info = portfolioState[item.id];
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2"
                    >
                      <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                        ✓ مكتمل · {item.skill}
                        {info?.completedAt ? ` · ${info.completedAt}` : ""}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.deliverable}
                      </p>
                      {info?.workNote?.trim() && (
                        <div className="text-xs text-teal-800 dark:text-teal-300 break-words pt-1 border-t border-slate-200 dark:border-slate-700">
                          {info.workNote}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
