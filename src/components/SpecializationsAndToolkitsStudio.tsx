import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Briefcase,
  Calculator,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Layers,
  Plus,
  Rocket,
  ShieldAlert,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  ANTI_TUTORIAL_5_STEPS,
  DOMAIN_SPECIALIZATIONS,
  FOUR_LEARNING_TRACKS_MINIMAL,
  LAUNCH_48_HOURS_CHECKLIST,
  PLATFORM_AI_PROMPTS_6,
  PROFILE_READINESS_ITEMS,
  QUESTION_BANK_COLUMNS,
  QUICK_WEEKLY_METHODS,
  READY_AUTOMATION_AND_ASSETS,
  SAMPLE_QUESTION_BANK_ROWS,
  SELLABLE_SERVICE_PACKS_5,
  TIKTOK_AND_REPOSTING_GUIDE,
  DIRECT_FREELANCE_METHODS_10,
} from "../data/specializationsAndToolkits";

type SpecSubTab = "specs" | "toolkits" | "quick5" | "sprint3070";

const SPRINT_CHECKS_KEY = "saedni_sprint3070_checks_v1";
const QUIZ_ROWS_KEY = "saedni_question_bank_rows_v1";

interface QuizRow {
  ID: string;
  Topic: string;
  Difficulty: string;
  Question: string;
  Option_A: string;
  Option_B: string;
  Option_C: string;
  Correct_Answer: string;
  Explanation: string;
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function downloadUtf8File(filename: string, content: string, mime = "text/plain;charset=utf-8") {
  const blob = new Blob(["\uFEFF" + content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function csvCell(val: string): string {
  const clean = (val ?? "").replace(/"/g, '""');
  return `"${clean}"`;
}

export const SpecializationsAndToolkitsStudio: React.FC = () => {
  const [subTab, setSubTab] = useState<SpecSubTab>("specs");
  const [quickSection, setQuickSection] = useState<
    "all" | "methods5" | "packs5" | "direct10" | "tiktok"
  >("all");
  const [selectedSpecId, setSelectedSpecId] = useState<string>(DOMAIN_SPECIALIZATIONS[0].id);
  const [selectedAssetId, setSelectedAssetId] = useState<string>(READY_AUTOMATION_AND_ASSETS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive 5-Page Website Audit Builder State
  const [auditSiteName, setAuditSiteName] = useState("متجر النخبة للخدمات الرقمية");
  const [auditUrl, setAuditUrl] = useState("https://example.com");
  const [mobileScore, setMobileScore] = useState("58");
  const [desktopScore, setDesktopScore] = useState("86");
  const [uxIssues, setUxIssues] = useState(
    "تمدد أفقي طفيف في صفحة الدفع على شاشات 375px، وزر التواصل بالواتساب غير ظاهر بدون تمرير."
  );
  const [brokenLinksNote, setBrokenLinksNote] = useState(
    "رابط «الأسئلة الشائعة» في التذييل يعيد توجيه إلى 404، وصورة الغلاف بحجم 3.2MB تبطئ الفتح."
  );
  const [quickFixes, setQuickFixes] = useState(
    "ضغط الصور إلى WebP أقل من 150KB، تثبيت زر طلب عائم واضح على الجوال، وإصلاح رابط التذييل."
  );

  // Interactive EOQ & ROP Calculator State
  const [annualDemand, setAnnualDemand] = useState("5000");
  const [orderCost, setOrderCost] = useState("50");
  const [holdingCost, setHoldingCost] = useState("2.5");
  const [dailyDemand, setDailyDemand] = useState("14");
  const [leadTimeDays, setLeadTimeDays] = useState("5");
  const [safetyStock, setSafetyStock] = useState("30");

  // Interactive Question Bank Builder State
  const [quizRows, setQuizRows] = useState<QuizRow[]>(() =>
    loadJson<QuizRow[]>(QUIZ_ROWS_KEY, SAMPLE_QUESTION_BANK_ROWS)
  );
  const [newTopic, setNewTopic] = useState("");
  const [newDiff, setNewDiff] = useState("متوسط");
  const [newQuestion, setNewQuestion] = useState("");
  const [newOptA, setNewOptA] = useState("");
  const [newOptB, setNewOptB] = useState("");
  const [newOptC, setNewOptC] = useState("");
  const [newCorrect, setNewCorrect] = useState("Option_A");
  const [newExplanation, setNewExplanation] = useState("");

  // Interactive Sprint & 48h Checklists
  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    loadJson<string[]>(SPRINT_CHECKS_KEY, [])
  );

  useEffect(() => {
    try {
      localStorage.setItem(SPRINT_CHECKS_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_ROWS_KEY, JSON.stringify(quizRows));
    } catch {
      // ignore
    }
  }, [quizRows]);

  const activeSpec =
    DOMAIN_SPECIALIZATIONS.find((s) => s.id === selectedSpecId) || DOMAIN_SPECIALIZATIONS[0];
  const activeAsset =
    READY_AUTOMATION_AND_ASSETS.find((a) => a.id === selectedAssetId) ||
    READY_AUTOMATION_AND_ASSETS[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Live Audit Report Text
  const generatedAuditReport = useMemo(() => {
    return `تقرير تدقيق الموقع السريع (نموذج 5 صفحات الاحترافي)
المشروع / النشاط: ${auditSiteName}
الرابط المفحوص: ${auditUrl}
الأدوات المستخدمة: Google PageSpeed Insights + فحص الجوال (DevTools F12) + مراجعة الروابط
============================================================

[الصفحة 1] الملخص التنفيذي والدرجة الإجمالية
- مؤشر الأداء على الجوال (Mobile): ${mobileScore}/100
- مؤشر الأداء على الحاسوب (Desktop): ${desktopScore}/100
- الخلاصة المباشرة: الموقع يقدم فكرة النشاط بوضوح، ولكن رفع سرعة الجوال وتسهيل مسار الطلب سيقلل مغادرة الزوار مباشرة.

[الصفحة 2] تجربة المستخدم والتجاوب على الهاتف (F12 Mobile Check)
- الملاحظات المرصودة: ${uxIssues}
- التوصية الفورية: جعل العنوان الرئيسي وزر الإجراء الأول (CTA) مرئيين فور فتح الشاشة (Above the fold) بدون تمرير إجباري.

[الصفحة 3] السرعة والأداء التقني والصور
- الملاحظات: ${brokenLinksNote}
- الأثر: تحسين أحجام الصور وتقليل الملفات الثقيلة يرفع استجابة الصفحة خاصة على اتصال 4G.

[الصفحة 4] وضوح العرض، الروابط، وبنية الثقة
- تأكيد وضوح السعر أو طريقة التواصل المباشر (واتساب / نموذج).
- إضافة خطوات عمل واضحة (3 خطوات) وشروط التسليم لطمأنة العميل قبل الدفع.

[الصفحة 5] خطة التحسينات ذات الأولوية العالية (مرتبة حسب الأثر)
1. [عاجل - خلال ساعة]: ${quickFixes}
2. [تحسين تجربة الجوال]: اختبار أزرار الإغلاق والقوائم على عرض 375px و390px.
3. [تحويل الزوار]: ربط زر «اطلب الآن» برسالة واتساب محددة تشمل اسم الباقة.`;
  }, [auditSiteName, auditUrl, mobileScore, desktopScore, uxIssues, brokenLinksNote, quickFixes]);

  // Live EOQ & ROP Calculations
  const eoqMetrics = useMemo(() => {
    const D = Number(annualDemand) || 0;
    const S = Number(orderCost) || 0;
    const H = Number(holdingCost) || 0;
    const d = Number(dailyDemand) || 0;
    const L = Number(leadTimeDays) || 0;
    const SS = Number(safetyStock) || 0;

    if (D <= 0 || S <= 0 || H <= 0) {
      return { valid: false, eoq: 0, rop: 0, ordersPerYear: 0, annualTotalCost: 0 };
    }
    const eoq = Math.sqrt((2 * D * S) / H);
    const rop = d * L + SS;
    const ordersPerYear = D / eoq;
    const annualTotalCost = (D / eoq) * S + (eoq / 2) * H;
    return {
      valid: true,
      eoq: Math.round(eoq * 100) / 100,
      rop: Math.round(rop * 100) / 100,
      ordersPerYear: Math.round(ordersPerYear * 10) / 10,
      annualTotalCost: Math.round(annualTotalCost * 100) / 100,
    };
  }, [annualDemand, orderCost, holdingCost, dailyDemand, leadTimeDays, safetyStock]);

  // Live CSV String for Question Bank
  const questionBankCsv = useMemo(() => {
    const header = QUESTION_BANK_COLUMNS.join(",");
    const lines = quizRows.map((row) =>
      [
        csvCell(row.ID),
        csvCell(row.Topic),
        csvCell(row.Difficulty),
        csvCell(row.Question),
        csvCell(row.Option_A),
        csvCell(row.Option_B),
        csvCell(row.Option_C),
        csvCell(row.Correct_Answer),
        csvCell(row.Explanation),
      ].join(",")
    );
    return [header, ...lines].join("\n");
  }, [quizRows]);

  const handleAddQuizRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newOptA.trim() || !newOptB.trim()) return;
    const nextNum = String(quizRows.length + 1).padStart(2, "0");
    setQuizRows((prev) => [
      ...prev,
      {
        ID: `Q${nextNum}`,
        Topic: newTopic.trim() || "عام",
        Difficulty: newDiff,
        Question: newQuestion.trim(),
        Option_A: newOptA.trim(),
        Option_B: newOptB.trim(),
        Option_C: newOptC.trim() || "لا شيء مما سبق",
        Correct_Answer: newCorrect,
        Explanation: newExplanation.trim() || "مراجعة الإجابة المعتمدة في الشرح.",
      },
    ]);
    setNewTopic("");
    setNewQuestion("");
    setNewOptA("");
    setNewOptB("");
    setNewOptC("");
    setNewExplanation("");
  };

  const totalSprintChecks = ANTI_TUTORIAL_5_STEPS.length + LAUNCH_48_HOURS_CHECKLIST.length;
  const doneSprintChecks = [
    ...ANTI_TUTORIAL_5_STEPS.map((s) => s.id),
    ...LAUNCH_48_HOURS_CHECKLIST.map((l) => l.id),
  ].filter((id) => checkedIds.includes(id)).length;

  return (
    <div className="space-y-6">
      {/* Header & Section Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
              <Wrench className="w-4 h-4" />
              <span>تخصصات مهنية وأدوات أتمتة قابلة للبيع فوراً</span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900">
              حقيبة التخصصات الـ 5، سكربتات Apps Script وبايثون، وخطة الـ 48 ساعة
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              تطبيقات عملية حسب تخصصكِ المهني مع أكواد جاهزة للنسخ والتحميل، نموذج تقرير تدقيق 5 صفحات، وبنك أسئلة CSV، وقاعدة 30% تعلّم / 70% إنتاج.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs shrink-0">
            <div className="text-slate-500">تقدّم خطة الـ 48 ساعة والسبرينت</div>
            <div className="font-mono-num font-bold text-teal-700 mt-0.5">
              {doneSprintChecks} / {totalSprintChecks} مكتملة
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setSubTab("specs")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "specs"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            التخصصات الـ 5 (علم النفس · العربية · الهندسة · التصميم · البرمجة)
          </button>
          <button
            type="button"
            onClick={() => setSubTab("toolkits")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "toolkits"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            الأكواد ونماذج التدقيق وبنك الأسئلة وEOQ
          </button>
          <button
            type="button"
            onClick={() => setSubTab("quick5")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "quick5"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            طرق 50$–100$ وباقات الخدمات الجاهزة
          </button>
          <button
            type="button"
            onClick={() => setSubTab("sprint3070")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "sprint3070"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Rocket className="w-3.5 h-3.5" />
            تعلّم 30/70 + البدء بـ 48 ساعة + 6 برومبتات
          </button>
        </div>
      </div>

      {/* TAB 1: 5 Domain Specializations */}
      {subTab === "specs" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Selector List */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {DOMAIN_SPECIALIZATIONS.map((spec, idx) => {
              const isSelected = spec.id === activeSpec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSelectedSpecId(spec.id)}
                  className={`w-full text-right p-4 transition-colors cursor-pointer block ${
                    isSelected ? "bg-teal-50/70" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="text-[11px] font-mono-num font-bold text-teal-700">
                    مسار 0{idx + 1} · {spec.services.length} خدمات رئيسية
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">{spec.title}</div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{spec.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-8 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="space-y-1 border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-900">{activeSpec.title}</h4>
                <p className="text-xs text-slate-600">{activeSpec.subtitle}</p>
              </div>

              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{activeSpec.ethicalNotice}</span>
              </div>

              {activeSpec.subTracks && (
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-slate-900">
                    تفصيل المسارات الهندسية الثلاثة:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {activeSpec.subTracks.map((st) => (
                      <div key={st.id} className="p-3.5 bg-slate-50 rounded-lg space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900">{st.name}</span>
                          <span className="text-[11px] font-mono-num font-semibold text-teal-700">
                            {st.priceRange}
                          </span>
                        </div>
                        <ul className="space-y-1 text-[11px] text-slate-700 list-disc pr-4">
                          {st.deliverables.map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                        <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                          الأدوات: {st.tools.join(" · ")}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="divide-y divide-slate-200">
                {activeSpec.services.map((srv, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="text-sm font-bold text-slate-900">{srv.name}</h5>
                      <span className="text-xs font-mono-num font-bold text-teal-700">
                        {srv.priceRange}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                      <span>المنصات: {srv.platforms}</span>
                      <span aria-hidden="true">·</span>
                      <span>الأدوات: {srv.tools}</span>
                    </div>
                    <ol className="space-y-1.5 text-xs text-slate-700 list-decimal pr-4">
                      {srv.steps.map((step, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

            {/* Ready Gig Ad Copy */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-teal-700">عنوان ووصف خدمة جاهز للنشر</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {activeSpec.readyGigTitle}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `spec_ad_${activeSpec.id}`,
                      `${activeSpec.readyGigTitle}\n\n${activeSpec.readyGigAd}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === `spec_ad_${activeSpec.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      تم النسخ
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      نسخ الإعلان
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 bg-slate-50 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {activeSpec.readyGigAd}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Ready Automation Code + 5-Page Audit + Question Bank CSV + Live EOQ */}
      {subTab === "toolkits" && (
        <div className="space-y-6">
          {/* Section A: Ready Apps Script & Python Code Library */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  أ. سكربتات Google Apps Script وبايثون الجاهزة (نسخ وتحميل فوري)
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  خدمات أتمتة المطلوبة في خمسات ومستقل وUpwork بتكلفة تشغيل $0.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {READY_AUTOMATION_AND_ASSETS.map((asset, idx) => (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => setSelectedAssetId(asset.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      asset.id === activeAsset.id
                        ? "bg-teal-700 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {idx === 0
                      ? "Apps Script #1: بريد تلقائي"
                      : idx === 1
                      ? "Apps Script #2: ملخص المبيعات"
                      : "Python: مخزون EOQ/ROP"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 space-y-3">
                <div className="text-xs font-mono-num font-bold text-teal-700">
                  {activeAsset.priceTag}
                </div>
                <h5 className="text-sm font-bold text-slate-900">{activeAsset.title}</h5>
                <p className="text-xs text-slate-600 leading-relaxed">{activeAsset.summary}</p>
                <div className="p-3.5 bg-slate-50 rounded-lg space-y-2">
                  <div className="text-xs font-bold text-slate-900">خطوات التركيب والتشغيل:</div>
                  <ol className="space-y-1.5 text-xs text-slate-700 list-decimal pr-4">
                    {activeAsset.setupSteps.map((st, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {st}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-500">{activeAsset.filename}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(activeAsset.id, activeAsset.code)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === activeAsset.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          تم النسخ
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          نسخ الكود
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadUtf8File(activeAsset.filename, activeAsset.code)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      تحميل {activeAsset.filename}
                    </button>
                  </div>
                </div>
                <pre
                  dir="ltr"
                  className="p-4 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed max-h-96"
                >
                  <code>{activeAsset.code}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Section B: Live EOQ & ROP Calculator + Excel Tips */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-teal-700" />
              <h4 className="text-base font-bold text-slate-900">
                ب. حاسبة المخزون الحية (EOQ & ROP) ومعادلات Excel الآمنة
              </h4>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-slate-600 block">الطلب السنوي (D)</span>
                  <input
                    type="number"
                    value={annualDemand}
                    onChange={(e) => setAnnualDemand(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-slate-600 block">تكلفة أمر الشراء (S)</span>
                  <input
                    type="number"
                    value={orderCost}
                    onChange={(e) => setOrderCost(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-slate-600 block">تكلفة التخزين للوحدة (H)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={holdingCost}
                    onChange={(e) => setHoldingCost(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-slate-600 block">السحب اليومي (d)</span>
                  <input
                    type="number"
                    value={dailyDemand}
                    onChange={(e) => setDailyDemand(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-slate-600 block">مدة التوريد (أيام)</span>
                  <input
                    type="number"
                    value={leadTimeDays}
                    onChange={(e) => setLeadTimeDays(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-slate-600 block">مخزون الأمان (SS)</span>
                  <input
                    type="number"
                    value={safetyStock}
                    onChange={(e) => setSafetyStock(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
              </div>

              <div className="lg:col-span-6 space-y-3">
                {eoqMetrics.valid ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-lg">
                    <div>
                      <div className="text-[11px] text-slate-500">كمية الطلب (EOQ)</div>
                      <div className="text-base font-bold font-mono-num text-teal-700 mt-0.5">
                        {eoqMetrics.eoq} وحدة
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">إعادة الطلب (ROP)</div>
                      <div className="text-base font-bold font-mono-num text-slate-900 mt-0.5">
                        {eoqMetrics.rop} وحدة
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">أوامر الشراء/سنة</div>
                      <div className="text-base font-bold font-mono-num text-slate-900 mt-0.5">
                        {eoqMetrics.ordersPerYear} مرة
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">تكلفة الطلب والتخزين</div>
                      <div className="text-base font-bold font-mono-num text-slate-900 mt-0.5">
                        ${eoqMetrics.annualTotalCost}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-amber-50 text-xs text-amber-900 rounded-lg">
                    أدخلي قيماً أكبر من الصفر للطلب السنوي وتكلفة الشراء وتكلفة التخزين.
                  </div>
                )}

                <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-700 leading-relaxed space-y-1">
                  <div className="font-bold text-slate-900">
                    أفضل ممارسات نماذج Excel قبل تسليمها للعميل ($20–$60):
                  </div>
                  <p>
                    1) فصلي خلايا المدخلات (أزرق) عن خلايا المعادلات (أخضر/رمادي) مع ورقة إرشادات <span className="font-mono">Read_Me</span>.
                  </p>
                  <p>
                    2) غلّفي القسمة بـ <code dir="ltr" className="font-mono bg-white px-1 rounded">=IFERROR(B2/C2; 0)</code> لمنع ظهور <span className="font-mono">#DIV/0!</span> أمام العميل.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section C: 5-Page Website Quick Audit Report Generator */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal-700" />
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    ج. مولّد تقرير «تدقيق الموقع السريع» (5 صفحات · $15–$25)
                  </h4>
                  <p className="text-xs text-slate-500">
                    افحصي موقع العميل عبر PageSpeed Insights وF12 ثم عدّلي الحقول وصدّري التقرير فوراً.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy("audit_5page", generatedAuditReport)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === "audit_5page" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      تم نسخ التقرير
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      نسخ التقرير
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => downloadUtf8File("website_5page_audit.txt", generatedAuditReport)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  تحميل .txt
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-1">
                    <span className="text-slate-600 block">اسم الموقع / النشاط</span>
                    <input
                      type="text"
                      value={auditSiteName}
                      onChange={(e) => setAuditSiteName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-slate-600 block">رابط الموقع</span>
                    <input
                      type="text"
                      dir="ltr"
                      value={auditUrl}
                      onChange={(e) => setAuditUrl(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-slate-600 block">سرعة الجوال (/100)</span>
                    <input
                      type="number"
                      value={mobileScore}
                      onChange={(e) => setMobileScore(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-slate-600 block">سرعة الحاسوب (/100)</span>
                    <input
                      type="number"
                      value={desktopScore}
                      onChange={(e) => setDesktopScore(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </label>
                </div>
                <label className="space-y-1 block">
                  <span className="text-slate-600 block">ملاحظات تجربة الجوال (F12)</span>
                  <textarea
                    rows={2}
                    value={uxIssues}
                    onChange={(e) => setUxIssues(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-slate-600 block">الروابط المعطلة والصور الثقيلة</span>
                  <textarea
                    rows={2}
                    value={brokenLinksNote}
                    onChange={(e) => setBrokenLinksNote(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-slate-600 block">التوصية ذات الأثر السريع</span>
                  <textarea
                    rows={2}
                    value={quickFixes}
                    onChange={(e) => setQuickFixes(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
              </div>

              <div className="lg:col-span-7">
                <pre className="p-4 bg-slate-50 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed max-h-96 overflow-y-auto">
                  {generatedAuditReport}
                </pre>
              </div>
            </div>
          </div>

          {/* Section D: Question Bank 9-Column CSV Builder */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-teal-700" />
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    د. منشئ بنوك الأسئلة والاختبارات (9 أعمدة CSV · $25–$50 لكل 30–50 سؤال)
                  </h4>
                  <p className="text-xs text-slate-500">
                    متوافق مع Anki وQuizizz وKahoot ومنصات التعليم — أضيفي أسئلتك وصدّري CSV جاهزاً بالترميز العربي الصحيح.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy("quiz_csv", questionBankCsv)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === "quiz_csv" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      تم نسخ CSV
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      نسخ CSV
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadUtf8File("question_bank.csv", questionBankCsv, "text/csv;charset=utf-8")
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  تحميل CSV ({quizRows.length} أسئلة)
                </button>
              </div>
            </div>

            <form
              onSubmit={handleAddQuizRow}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 p-4 bg-slate-50 rounded-lg text-xs"
            >
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder="الموضوع (مثلاً: بايثون)"
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <select
                value={newDiff}
                onChange={(e) => setNewDiff(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="سهل">سهل</option>
                <option value="متوسط">متوسط</option>
                <option value="متقدم">متقدم</option>
              </select>
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="نص السؤال..."
                className="sm:col-span-2 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <input
                type="text"
                value={newOptA}
                onChange={(e) => setNewOptA(e.target.value)}
                placeholder="الخيار A"
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <input
                type="text"
                value={newOptB}
                onChange={(e) => setNewOptB(e.target.value)}
                placeholder="الخيار B"
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <input
                type="text"
                value={newOptC}
                onChange={(e) => setNewOptC(e.target.value)}
                placeholder="الخيار C"
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <select
                value={newCorrect}
                onChange={(e) => setNewCorrect(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="Option_A">الإجابة الصحيحة: A</option>
                <option value="Option_B">الإجابة الصحيحة: B</option>
                <option value="Option_C">الإجابة الصحيحة: C</option>
              </select>
              <input
                type="text"
                value={newExplanation}
                onChange={(e) => setNewExplanation(e.target.value)}
                placeholder="الشرح المختصر لسبب صحة الإجابة..."
                className="sm:col-span-3 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                إضافة سؤال للبنك
              </button>
            </form>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 px-3 font-semibold">ID</th>
                    <th className="py-2.5 px-3 font-semibold">الموضوع · الصعوبة</th>
                    <th className="py-2.5 px-3 font-semibold">السؤال</th>
                    <th className="py-2.5 px-3 font-semibold">الخيارات</th>
                    <th className="py-2.5 px-3 font-semibold">الصحيح والشرح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {quizRows.map((r) => (
                    <tr key={r.ID} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-mono-num font-bold text-slate-500">
                        {r.ID}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">
                        {r.Topic} · {r.Difficulty}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-900">{r.Question}</td>
                      <td className="py-2.5 px-3 text-slate-600">
                        A: {r.Option_A} · B: {r.Option_B} · C: {r.Option_C}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        <span className="font-semibold text-teal-700">{r.Correct_Answer}</span> —{" "}
                        {r.Explanation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Quick $50-$100 Methods, 5 Packs, 10 Direct Services & TikTok/Reposting */}
      {subTab === "quick5" && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "عرض الجميع" },
              { id: "direct10", label: "10 خدمات مصغرة مباشرة" },
              { id: "methods5", label: "5 طرق سريعة ($50–$100)" },
              { id: "packs5", label: "5 حزم قوالب ومشاريع" },
              { id: "tiktok", label: "TikTok وإعادة النشر" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setQuickSection(
                    item.id as "all" | "methods5" | "packs5" | "direct10" | "tiktok"
                  )
                }
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quickSection === item.id
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {(quickSection === "all" || quickSection === "methods5") && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {QUICK_WEEKLY_METHODS.map((method) => (
              <div
                key={method.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">{method.title}</h4>
                  <span className="text-xs font-mono-num font-bold text-teal-700 whitespace-nowrap shrink-0">
                    {method.potentialUsd}
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">المنصات والبيئات: </span>
                  {method.platforms}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{method.whatYouDo}</p>
                <div className="p-3.5 bg-slate-50 rounded-lg space-y-1.5">
                  <div className="text-xs font-bold text-slate-900">خطوات التنفيذ الاحترافية:</div>
                  <ul className="space-y-1 text-xs text-slate-700 list-disc pr-4">
                    {method.proChecklist.map((c, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                  {method.cautionNote}
                </div>
              </div>
            ))}
          </div>
          )}

          {(quickSection === "all" || quickSection === "direct10") && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-900">
                  10 طرق وخدمات مباشرة للربح السريع (التدقيق، العروض، الأدلة، السيناريو، الكتالوجات، والاستبيانات)
                </h4>
                <p className="text-xs text-slate-500">
                  آلية الكسب المباشرة لكل خدمة مع أدوات الذكاء الاصطناعي والمساندة وهيكل/برومبت جاهز للنسخ.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DIRECT_FREELANCE_METHODS_10.map((df) => (
                  <div
                    key={df.id}
                    className="p-4 bg-slate-50 rounded-lg space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono-num font-bold text-teal-700">
                            خدمة {String(df.order).padStart(2, "0")} · {df.group}
                          </div>
                          <h5 className="text-sm font-bold text-slate-900 mt-0.5 leading-snug">
                            {df.title}
                          </h5>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(df.id, df.copyablePromptOrStructure)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-teal-700 bg-white border border-slate-200 hover:bg-teal-50 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedId === df.id ? (
                            <>
                              <Check className="w-3 h-3" />
                              نُسخ
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              نسخ الصيغة
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        <span className="font-bold text-slate-900">آلية الكسب: </span>
                        {df.mechanism}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <span className="font-bold text-teal-800">أداة AI والمساندة: </span>
                        {df.aiAndTools}
                      </p>
                    </div>
                    <div className="p-2.5 bg-white border border-slate-200 rounded-md text-[11px] text-slate-700 leading-relaxed">
                      {df.copyablePromptOrStructure}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(quickSection === "all" || quickSection === "packs5") && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900">
                5 حزم خدمات ونماذج جاهزة للتنفيذ الفوري (مخططات مشاريع، حاسبات، حقائب، وقوائم QA)
              </h4>
              <p className="text-xs text-slate-500">
                خدمات وقوالب مطلوبة عملياً على خمسات ومستقل وUpwork وGumroad/Payhip مع هيكل جاهز للنسخ.
              </p>
            </div>
            <div className="divide-y divide-slate-200">
              {SELLABLE_SERVICE_PACKS_5.map((pack) => (
                <div key={pack.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono-num font-bold text-teal-700">
                        باقة 0{pack.order} · {pack.platforms} · {pack.priceRange}
                      </div>
                      <h5 className="text-sm font-bold text-slate-900 mt-0.5">{pack.title}</h5>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(pack.id, pack.copyableTemplate)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === pack.id ? (
                        <>
                          <Check className="w-3 h-3" />
                          نُسخ الهيكل
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          نسخ الهيكل الجاهز
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900">الآلية والمهارة: </span>
                    {pack.mechanism} ({pack.skills})
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-bold text-teal-800">أدوات AI والمساندة: </span>
                    {pack.aiAndTools}
                  </p>
                  <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-700">
                    {pack.copyableTemplate}
                  </div>
                </div>
              ))}
            </div>
          </div>
          )}

          {(quickSection === "all" || quickSection === "tiktok") && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900">
                دليل الربح من TikTok وحملات إعادة النشر (Content Rewards · Instagram · Facebook)
              </h4>
              <p className="text-xs text-slate-500">
                الشروط الواقعية لبرنامج مكافآت تيك توك، والبدائل الفورية للدول غير المؤهلة وحملات الدفع مقابل المشاهدات.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg space-y-2 text-xs text-amber-950">
                <div className="font-bold">قيود وشروط TikTok Creator Rewards (بوضوح):</div>
                <ul className="space-y-1.5 list-disc pr-4">
                  {TIKTOK_AND_REPOSTING_GUIDE.creatorRewardsRequirements.map((req, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg space-y-2 text-xs text-slate-700">
                <div className="font-bold text-slate-900">
                  البدائل العملية وحملات إعادة النشر (Content Rewards / Meta):
                </div>
                <ul className="space-y-1.5 list-disc pr-4">
                  {TIKTOK_AND_REPOSTING_GUIDE.alternativePaths.map((alt, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">
                    برومبت سكريبت تيك توك (&gt; دقيقة واحدة)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("tiktok_script_prompt", TIKTOK_AND_REPOSTING_GUIDE.scriptPrompt)
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === "tiktok_script_prompt" ? (
                      <>
                        <Check className="w-3 h-3" />
                        نُسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        نسخ البرومبت
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {TIKTOK_AND_REPOSTING_GUIDE.scriptPrompt}
                </pre>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">
                    برومبت حملات Content Rewards (Hook + Caption + جدول المتابعة)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        "repost_campaign_prompt",
                        TIKTOK_AND_REPOSTING_GUIDE.repostCampaignPrompt
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === "repost_campaign_prompt" ? (
                      <>
                        <Check className="w-3 h-3" />
                        نُسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        نسخ البرومبت
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {TIKTOK_AND_REPOSTING_GUIDE.repostCampaignPrompt}
                </pre>
              </div>
            </div>
          </div>
          )}
        </div>
      )}

      {/* TAB 4: 30/70 Anti-Tutorial System + 48h Launch + 6 Platform Prompts */}
      {subTab === "sprint3070" && (
        <div className="space-y-6">
          {/* Golden Anti-Scam Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">قاعدة الأمان الذهبية في جميع المنصات: </span>
              لا تدفع أي مبلغ أو رسوم تسجيل أو شحن رصيد من أجل «فتح المهام» أو «ترقية الحساب»؛ المنصات الموثوقة مجانية للتسجيل ولا تتطلب إيداع مال مسبق.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 5-Step Minimum Viable Skill + 48-Hour Launch Checklists */}
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    منهج التعلّم السريع دون غرق (قاعدة 30% تعلّم / 70% إنتاج)
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    اضغطي على كل خطوة لحفظ إنجازكِ أثناء الانتقال من الدروس إلى الدخل الفعلي.
                  </p>
                </div>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {ANTI_TUTORIAL_5_STEPS.map((st) => {
                    const done = checkedIds.includes(st.id);
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => toggleCheck(st.id)}
                        className={`w-full text-right p-3.5 flex items-start gap-2.5 transition-colors cursor-pointer ${
                          done ? "bg-teal-50/50" : "hover:bg-slate-50"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5">
                          <div
                            className={`text-xs font-bold ${
                              done ? "text-slate-500 line-through" : "text-slate-900"
                            }`}
                          >
                            {st.stepNumber}. {st.title}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{st.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h4 className="text-base font-bold text-slate-900">
                  خطة البدء العملي خلال 48 ساعة (أول 4 مهام)
                </h4>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {LAUNCH_48_HOURS_CHECKLIST.map((item) => {
                    const done = checkedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleCheck(item.id)}
                        className={`w-full text-right p-3.5 flex items-start gap-2.5 transition-colors cursor-pointer ${
                          done ? "bg-teal-50/50" : "hover:bg-slate-50"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="text-[11px] font-mono-num font-bold text-teal-700">
                            {item.hour}
                          </div>
                          <div
                            className={`text-xs leading-relaxed ${
                              done ? "text-slate-500 line-through" : "text-slate-800"
                            }`}
                          >
                            {item.task}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                  <div className="text-xs font-bold text-slate-900">
                    شروط جاهزية أي حساب قبل التقديم على المشاريع:
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 list-disc pr-4">
                    {PROFILE_READINESS_ITEMS.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: 4 Minimal 7-Day Learning Sprints + 6 Platform AI Prompts */}
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h4 className="text-base font-bold text-slate-900">
                  أمثلة سبرينت الـ 7 أيام في 4 مسارات مختلفة
                </h4>
                <div className="divide-y divide-slate-200">
                  {FOUR_LEARNING_TRACKS_MINIMAL.map((tr, i) => (
                    <div key={i} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5 text-xs">
                      <div className="font-bold text-slate-900">{tr.track}</div>
                      <div className="text-teal-700 font-medium">المخرج: {tr.targetGoal}</div>
                      <div className="text-slate-600">الأيام 1–2: {tr.day1to2}</div>
                      <div className="text-slate-600">الأيام 3–5: {tr.day3to5}</div>
                      <div className="text-slate-600">الأيام 6–7: {tr.day6to7}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-700" />
                  <h4 className="text-base font-bold text-slate-900">
                    6 برومبتات عملية جاهزة للاستعانة بالذكاء الاصطناعي في المنصات
                  </h4>
                </div>
                <div className="divide-y divide-slate-200">
                  {PLATFORM_AI_PROMPTS_6.map((pr) => (
                    <div key={pr.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-slate-900">{pr.categoryTitle}</div>
                          <div className="text-[11px] text-slate-500">
                            {pr.platforms} · أدوات مساندة: {pr.companionTools}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(pr.id, pr.promptText)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedId === pr.id ? (
                            <>
                              <Check className="w-3 h-3" />
                              نُسخ
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              نسخ البرومبت
                            </>
                          )}
                        </button>
                      </div>
                      <ol className="space-y-1 text-xs text-slate-700 list-decimal pr-4">
                        {pr.steps.map((st, sIdx) => (
                          <li key={sIdx} className="leading-relaxed">
                            {st}
                          </li>
                        ))}
                      </ol>
                      <div className="text-[11px] font-semibold text-teal-800 pt-1">
                        {pr.promptTitle}
                      </div>
                      <pre className="p-3 bg-slate-50 rounded-lg text-xs text-slate-700 leading-relaxed whitespace-pre-wrap font-sans">
                        {pr.promptText}
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
