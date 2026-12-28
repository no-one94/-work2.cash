import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Plus,
  Trash2,
  FileText,
  SearchCheck,
  BarChart3,
  CalendarClock,
  Archive,
  Handshake,
  TableProperties,
  Rocket,
  LayoutTemplate,
  MessageSquareText,
  Gift,
  TrendingUp,
  Compass,
  Wrench,
} from "lucide-react";
import { FIVE_POINT_AUDIT_ITEMS } from "../data/skillsRoadmap";
import { useDebouncedLocalStorage } from "../utils/debouncedStorage";
import { KnowledgeVaultStudio, WeeklyProductionStudio } from "./WeeklyAndVaultStudio";
import { ClientsAndDeliveryStudio } from "./ClientsAndDeliveryStudio";
import { UnifiedTrackingWorkbookStudio } from "./UnifiedTrackingWorkbookStudio";
import { DigitalProductLaunchStudio } from "./DigitalProductLaunchStudio";
import {
  OfferFlowBuilderStudio,
  ObjectionsAndConversionStudio,
} from "./OfferFlowAndObjectionsStudio";
import {
  RetentionAndReferralsStudio,
  ScalingAndAutomationStudio,
} from "./RetentionAndScalingStudio";
import {
  PositioningAndIdentityStudio,
  DiagnosticAndRecoveryStudio,
} from "./PositioningAndDiagnosticStudio";

const AUDIT_FINDINGS_KEY = "saedni_audit_findings_v1";
const OFFER_SHEET_KEY = "saedni_offer_sheet_v1";
const METRICS_LOG_KEY = "saedni_7day_metrics_v1";

interface AuditFindingRow {
  id: string;
  location: string;
  issue: string;
  impact: string;
  priority: "عالية" | "متوسطة" | "منخفضة";
}

interface OfferSheetState {
  offerName: string;
  targetAudience: string;
  problemOneLine: string;
  includedItems: string;
  excludedItems: string;
  priceAndDuration: string;
  paymentTerms: string;
  contactChannel: string;
  keywordCta: string;
}

interface MetricsSnapshot {
  projectName: string;
  beforeVisits: string;
  beforeLeads: string;
  afterVisits: string;
  afterLeads: string;
  dropOffNote: string;
}

const DEFAULT_OFFER_SHEET: OfferSheetState = {
  offerName: "باقة إعداد وتخصيص صفحة عرض أو أداة ويب جاهزة",
  targetAudience: "أصحاب المشاريع والعيادات والمهنيون الذين لديهم نشاط قائم",
  problemOneLine: "تشتت العملاء وعدم وضوح تفاصيل الخدمة أو السعر أو طريقة التواصل",
  includedItems: `استلام الهوية الأساسية (الاسم، الشعار، الألوان، ووصف الخدمات)\nتخصيص القالب الأساسي وتنسيق النصوص والصور المرسلة\nربط أزرار التواصل المباشر والنماذج الأساسية\nفحص شامل على الهاتف والكمبيوتر ضد الروابط المكسورة\nتسليم الرابط النهائي مع شرح مبسط للاستخدام`,
  excludedItems: `رسوم اشتراكات أو تجديد النطاقات (Domains) أو الاستضافات الخارجية\nكتابة محتوى مطوّل من الصفر أو تصوير أو إدخال بيانات ضخمة\nالتعديلات الجذرية خارج جولات التعديل المتفق عليها (جولتان مشمولتان)`,
  priceAndDuration: "$55 · التنفيذ خلال 3 إلى 5 أيام عمل من استلام البيانات",
  paymentTerms: "50% دفعة أولى للبدء، و50% عند المعاينة وقبل التسليم النهائي",
  contactChannel: "رسائل واتساب أو المنصة",
  keywordCta: "عرض",
};

const DEFAULT_FINDINGS: AuditFindingRow[] = [
  {
    id: "f_1",
    location: "العنوان الرئيسي (أول الشاشة)",
    issue: "الوصف عام ولا يحدد الفئة المستهدفة خلال 5 ثوانٍ",
    impact: "يخرج الزائر قبل فهم الفائدة المباشرة",
    priority: "عالية",
  },
];



export type OfferAuditMode =
  | "offer"
  | "audit"
  | "weekly"
  | "vault"
  | "clients"
  | "workbook"
  | "product"
  | "offerflow"
  | "objections"
  | "retention"
  | "scaling"
  | "positioning"
  | "diagnostic";

interface OfferAndAuditStudioProps {
  initialMode?: OfferAuditMode;
  hideInternalNav?: boolean;
}

export const OfferAndAuditStudio: React.FC<OfferAndAuditStudioProps> = ({
  initialMode = "offer",
  hideInternalNav = false,
}) => {
  const [studioMode, setStudioMode] = useState<OfferAuditMode>(initialMode);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setStudioMode(initialMode);
  }, [initialMode]);

  // Offer Builder (4 Phases)
  const [offer, setOffer] = useDebouncedLocalStorage<OfferSheetState>(
    OFFER_SHEET_KEY,
    DEFAULT_OFFER_SHEET
  );
  const [offerPhaseChecks, setOfferPhaseChecks] = useDebouncedLocalStorage<string[]>(
    `${OFFER_SHEET_KEY}_checks`,
    []
  );

  // Project Audit (4 Phases)
  const [auditChecks, setAuditChecks] = useDebouncedLocalStorage<string[]>(
    `${AUDIT_FINDINGS_KEY}_checks`,
    []
  );
  const [findings, setFindings] = useDebouncedLocalStorage<AuditFindingRow[]>(
    AUDIT_FINDINGS_KEY,
    DEFAULT_FINDINGS
  );
  const [newLoc, setNewLoc] = useState("");
  const [newIssue, setNewIssue] = useState("");
  const [newImpact, setNewImpact] = useState("");
  const [newPriority, setNewPriority] = useState<"عالية" | "متوسطة" | "منخفضة">("عالية");

  const [quickWinPlan, setQuickWinPlan] = useDebouncedLocalStorage<string>(
    `${AUDIT_FINDINGS_KEY}_quickwin`,
    "توضيح العنوان الرئيسي في 15 كلمة وإبراز زر الخطوة التالية في أعلى الصفحة"
  );

  // Phase 3 Marketing Post (4 parts)
  const [mktProblem, setMktProblem] = useState("ضياع الوقت في الحساب اليدوي أو تشتت الطلبات بين الرسائل");
  const [mktSolution, setMktSolution] = useState("تنظيم العملية في خطوات واضحة بواجهة واحدة سريعة");
  const [mktResult, setMktResult] = useState("حصول المستخدم على النتيجة أو العرض الجاهز خلال ثوانٍ");
  const [mktCta, setMktCta] = useState("جرّب الرابط الآن أو راسلنا بكلمة «تفاصيل»");

  // Phase 4 7-Day Metrics Comparison
  const [metrics, setMetrics] = useDebouncedLocalStorage<MetricsSnapshot>(METRICS_LOG_KEY, {
    projectName: "المشروع قيد التحسين",
    beforeVisits: "",
    beforeLeads: "",
    afterVisits: "",
    afterLeads: "",
    dropOffNote: "",
  });

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const toggleCheck = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAddFinding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLoc.trim() || !newIssue.trim()) return;
    setFindings((prev) => [
      {
        id: `f_${Date.now()}`,
        location: newLoc.trim(),
        issue: newIssue.trim(),
        impact: newImpact.trim() || "يقلل الوضوح أو التفاعل",
        priority: newPriority,
      },
      ...prev,
    ]);
    setNewLoc("");
    setNewIssue("");
    setNewImpact("");
  };

  const includedLines = offer.includedItems
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const excludedLines = offer.excludedItems
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const fullAdText = `${offer.offerName}

مناسب لـ: ${offer.targetAudience}.

إذا كنت تواجه مشكلة (${offer.problemOneLine})، فهذا العرض يرتب لك ذلك بخطوات واضحة وبتكلفة محددة مسبقاً.

ماذا يشمل العرض؟
${includedLines.map((line) => `- ${line}`).join("\n")}

تفاصيل مهمة قبل البدء:
- السعر والمدة: ${offer.priceAndDuration}
- آلية الدفع: ${offer.paymentTerms}
- ما لا يشمله السعر:
${excludedLines.map((line) => `  • ${line}`).join("\n")}

للطلب أو لمشاهدة نموذج العمل: راسلنا عبر ${offer.contactChannel} واكتب كلمة "${offer.keywordCta}" مع نوع نشاطك.`;

  const firstReplyText = `أهلاً بك، يسعدني تواصلك!
إليك رابط/صور نموذج العمل للمعاينة: [ضعي رابط أو صور العينة هنا]

حتى أؤكد لك النطاق والسعر الدقيق خلال دقائق، أجبني باختصار على هذه الأسئلة الثلاثة:
1. ما هو نشاطك أو مشروعك باختصار؟
2. ما هو الهدف الأساسي الذي تريد تحقيقه من هذا العرض؟
3. هل لديك المعلومات والصور جاهزة أم تحتاج تجهيزاً إضافياً؟`;

  const scopeSummaryText = `ملخص الاتفاق قبل البدء:
1. ما سيتم تنفيذه: ${offer.offerName} (${includedLines.slice(0, 3).join(" + ")}).
2. ما لا يشمله الاتفاق: ${excludedLines[0] || "النطاقات والاشتراكات الخارجية والتعديلات الإضافية"}.
3. السعر والمدة: ${offer.priceAndDuration} (${offer.paymentTerms}).
4. خطوة البدء: إرسال المعلومات الأساسية + تأكيد الدفعة الأولى لنبدأ فوراً.`;

  const marketingPostText = `${mktProblem}

الحل العملي:
${mktSolution}

النتيجة عند التجربة:
${mktResult}

الخطوة التالية:
${mktCta}`;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      {!hideInternalNav && (
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStudioMode("offer")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              studioMode === "offer"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            1. بناء عرض جاهز للبيع
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("audit")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              studioMode === "audit"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <SearchCheck className="w-3.5 h-3.5" />
            2. تدقيق المشروع والقياس
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("weekly")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              studioMode === "weekly"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <CalendarClock className="w-3.5 h-3.5" />
            3. نظام الإنتاج الأسبوعي
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("vault")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              studioMode === "vault"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Archive className="w-3.5 h-3.5" />
            4. الأرشفة والنسخ الاحتياطي
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("clients")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "clients"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Handshake className="w-3.5 h-3.5" />
            5. إدارة العملاء والتسعير والتسليم
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("workbook")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "workbook"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <TableProperties className="w-3.5 h-3.5" />
            6. ورقة المتابعة الموحدة (4 ألسنة)
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("product")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "product"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Rocket className="w-3.5 h-3.5" />
            7. إطلاق منتج رقمي
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("offerflow")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "offerflow"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <LayoutTemplate className="w-3.5 h-3.5" />
            8. مسار العرض وتحويل الزائر
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("objections")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "objections"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            9. معالجة الاعتراضات والتحويل
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("retention")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "retention"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Gift className="w-3.5 h-3.5" />
            10. الاحتفاظ والتوصيات والبيع المتكرر
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("scaling")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "scaling"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            11. التوسع والأتمتة ورفع الأسعار
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("positioning")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "positioning"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            12. التموضع والهوية التنافسية
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("diagnostic")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studioMode === "diagnostic"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            13. التشخيص وحل الأعطال
          </button>
        </div>
        <span className="text-xs text-slate-500">تُحفظ جميع المدخلات والنتائج تلقائياً على جهازكِ</span>
      </div>
      )}

      {studioMode === "weekly" ? (
        <WeeklyProductionStudio />
      ) : studioMode === "vault" ? (
        <KnowledgeVaultStudio />
      ) : studioMode === "clients" ? (
        <ClientsAndDeliveryStudio />
      ) : studioMode === "workbook" ? (
        <UnifiedTrackingWorkbookStudio />
      ) : studioMode === "product" ? (
        <DigitalProductLaunchStudio />
      ) : studioMode === "offerflow" ? (
        <OfferFlowBuilderStudio />
      ) : studioMode === "objections" ? (
        <ObjectionsAndConversionStudio />
      ) : studioMode === "retention" ? (
        <RetentionAndReferralsStudio />
      ) : studioMode === "scaling" ? (
        <ScalingAndAutomationStudio />
      ) : studioMode === "positioning" ? (
        <PositioningAndIdentityStudio />
      ) : studioMode === "diagnostic" ? (
        <DiagnosticAndRecoveryStudio />
      ) : studioMode === "offer" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Phase 1 & 2: Internal Offer Sheet + Proof Checklist */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-teal-700">المرحلة 1 · 30–45 دقيقة</span>
                <h3 className="text-base font-bold text-slate-900">ورقة العرض الداخلية (6 حقول)</h3>
                <p className="text-xs text-slate-500">
                  املئي الحقول الستة هنا قبل نشر أي إعلان لتوليد النص والاتفاق تلقائياً.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">1. اسم العرض</label>
                  <input
                    type="text"
                    value={offer.offerName}
                    onChange={(e) => setOffer({ ...offer, offerName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">2. الشخص أو النشاط المستهدف</label>
                  <input
                    type="text"
                    value={offer.targetAudience}
                    onChange={(e) => setOffer({ ...offer, targetAudience: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">3. المشكلة التي يحلها العرض (في جملة)</label>
                  <input
                    type="text"
                    value={offer.problemOneLine}
                    onChange={(e) => setOffer({ ...offer, problemOneLine: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">
                    4. ما يشمله السعر بالضبط (سطر لكل بند)
                  </label>
                  <textarea
                    rows={4}
                    value={offer.includedItems}
                    onChange={(e) => setOffer({ ...offer, includedItems: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 leading-relaxed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">
                    5. ما لا يشمله السعر (تمنع الخلاف — سطر لكل بند)
                  </label>
                  <textarea
                    rows={3}
                    value={offer.excludedItems}
                    onChange={(e) => setOffer({ ...offer, excludedItems: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 leading-relaxed"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">6. السعر والمدة</label>
                    <input
                      type="text"
                      value={offer.priceAndDuration}
                      onChange={(e) => setOffer({ ...offer, priceAndDuration: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">آلية الدفع</label>
                    <input
                      type="text"
                      value={offer.paymentTerms}
                      onChange={(e) => setOffer({ ...offer, paymentTerms: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">قناة التواصل</label>
                    <input
                      type="text"
                      value={offer.contactChannel}
                      onChange={(e) => setOffer({ ...offer, contactChannel: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">كلمة الطلب المفتاحية</label>
                    <input
                      type="text"
                      value={offer.keywordCta}
                      onChange={(e) => setOffer({ ...offer, keywordCta: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 2 & 3 Readiness Checklist */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="text-xs font-bold text-slate-900">
                المرحلة 2 و3: قائمة الجاهزية قبل النشر
              </div>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                {[
                  { id: "op_demo", text: "تجهيز نموذج حي أو 3 صور معاينة قبل/بعد خالية من النصوص الوهمية" },
                  { id: "op_links", text: "التأكد أن جميع أزرار وروابط النموذج تعمل فعلاً على الهاتف والكمبيوتر" },
                  { id: "op_channel", text: "نشر الإعلان في قناة واحدة فقط باليوم الأول وتثبيته في الأعلى" },
                ].map((chk) => {
                  const done = offerPhaseChecks.includes(chk.id);
                  return (
                    <button
                      key={chk.id}
                      type="button"
                      onClick={() => toggleCheck(offerPhaseChecks, setOfferPhaseChecks, chk.id)}
                      className={`w-full text-right p-3.5 flex items-start gap-2.5 text-xs cursor-pointer ${
                        done ? "bg-teal-50/50" : "hover:bg-slate-50"
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span className={done ? "text-slate-500 line-through" : "text-slate-800"}>
                        {chk.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Phase 3 & 4: Generated Ad + First Reply + 4-Line Scope Confirmation */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-teal-700 block">المرحلة 3 · النشر</span>
                  <h4 className="text-sm font-bold text-slate-900">الإعلان النهائي الجاهز للنشر</h4>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phase3_ad", fullAdText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
                >
                  {copiedKey === "phase3_ad" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === "phase3_ad" ? "تم النسخ" : "نسخ الإعلان"}
                </button>
              </div>
              <pre className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {fullAdText}
              </pre>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <span className="text-xs font-bold text-teal-700 block">المرحلة 4 · إدارة الردود والإغلاق</span>

              <div className="p-4 bg-teal-50/70 border border-teal-200 rounded-lg space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-teal-900">1. الرد الأول + الأسئلة الثلاثة</span>
                  <button
                    type="button"
                    onClick={() => handleCopy("phase4_reply", firstReplyText)}
                    className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
                  >
                    {copiedKey === "phase4_reply" ? "تم النسخ" : "نسخ الرد الأول"}
                  </button>
                </div>
                <pre className="text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                  {firstReplyText}
                </pre>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">2. ملخص تأكيد النطاق والاتفاق (4 أسطر)</span>
                  <button
                    type="button"
                    onClick={() => handleCopy("phase4_scope", scopeSummaryText)}
                    className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
                  >
                    {copiedKey === "phase4_scope" ? "تم النسخ" : "نسخ الملخص"}
                  </button>
                </div>
                <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {scopeSummaryText}
                </pre>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mode 2: 4-Phase Existing Project Audit, Quick Win, Marketing & 7-Day Measurement */
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Phase 1: 5-Point Checklist + 4-Column Findings Table */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-teal-700 block">المرحلة 1 · 45–60 دقيقة</span>
                    <h3 className="text-base font-bold text-slate-900">
                      الفحص الخماسي (افتحي المشروع في نافذة تصفح خفي على الهاتف أولاً)
                    </h3>
                  </div>
                  <span className="font-mono-num text-xs font-bold text-teal-700">
                    {auditChecks.length}/{FIVE_POINT_AUDIT_ITEMS.length}
                  </span>
                </div>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {FIVE_POINT_AUDIT_ITEMS.map((item) => {
                    const passed = auditChecks.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleCheck(auditChecks, setAuditChecks, item.id)}
                        className={`w-full text-right p-3.5 flex items-start gap-2.5 cursor-pointer ${
                          passed ? "bg-teal-50/50" : "hover:bg-slate-50"
                        }`}
                      >
                        {passed ? (
                          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="text-xs font-bold text-slate-900">{item.title}</div>
                          <p className="text-xs text-slate-600">{item.question}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4-Column Audit Findings Table */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h4 className="text-sm font-bold text-slate-900">
                  جدول ملاحظات التدقيق (4 أعمدة)
                </h4>

                <form onSubmit={handleAddFinding} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                  <input
                    type="text"
                    value={newLoc}
                    onChange={(e) => setNewLoc(e.target.value)}
                    placeholder="المكان / الصفحة"
                    className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                  <input
                    type="text"
                    value={newIssue}
                    onChange={(e) => setNewIssue(e.target.value)}
                    placeholder="المشكلة المكتشفة"
                    className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                  <input
                    type="text"
                    value={newImpact}
                    onChange={(e) => setNewImpact(e.target.value)}
                    placeholder="الأثر على الزائر"
                    className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                  <div className="flex gap-1.5">
                    <select
                      value={newPriority}
                      onChange={(e) =>
                        setNewPriority(e.target.value as "عالية" | "متوسطة" | "منخفضة")
                      }
                      className="flex-1 px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    >
                      <option value="عالية">عالية</option>
                      <option value="متوسطة">متوسطة</option>
                      <option value="منخفضة">منخفضة</option>
                    </select>
                    <button
                      type="submit"
                      aria-label="إضافة ملاحظة"
                      className="px-3 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 cursor-pointer shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </form>

                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <th className="py-2.5 px-3 font-semibold">المكان / الصفحة</th>
                        <th className="py-2.5 px-3 font-semibold">المشكلة</th>
                        <th className="py-2.5 px-3 font-semibold">الأثر على الزائر</th>
                        <th className="py-2.5 px-3 font-semibold">الأولوية</th>
                        <th className="py-2.5 px-2" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {findings.map((row) => (
                        <tr key={row.id}>
                          <td className="py-2.5 px-3 font-semibold text-slate-900">{row.location}</td>
                          <td className="py-2.5 px-3 text-slate-700">{row.issue}</td>
                          <td className="py-2.5 px-3 text-slate-600">{row.impact}</td>
                          <td className="py-2.5 px-3 font-semibold">
                            <span
                              className={
                                row.priority === "عالية"
                                  ? "text-rose-700"
                                  : row.priority === "متوسطة"
                                  ? "text-amber-700"
                                  : "text-slate-600"
                              }
                            >
                              {row.priority}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-left">
                            <button
                              type="button"
                              onClick={() =>
                                setFindings((prev) => prev.filter((x) => x.id !== row.id))
                              }
                              aria-label="حذف"
                              className="text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Phase 2, 3, 4: Quick Win + 4-Part Marketing Post + 7-Day Metrics */}
            <div className="lg:col-span-5 space-y-5">
              {/* Phase 2 */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <span className="text-xs font-bold text-teal-700 block">
                  المرحلة 2 · أسرع خطوة تحسين (24–72 ساعة)
                </span>
                <label className="text-xs font-bold text-slate-900 block">
                  اختاري مشكلة واحدة عالية الأولوية واكتبي التعديل المحدد:
                </label>
                <textarea
                  rows={2}
                  value={quickWinPlan}
                  onChange={(e) => setQuickWinPlan(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <p className="text-[11px] text-slate-500">
                  بعد التعديل، أعيدي فحص الصفحة في نافذة تصفح خفي على الهاتف والكمبيوتر.
                </p>
              </div>

              {/* Phase 3: 4-Part Marketing Post */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-teal-700 block">
                      المرحلة 3 · خطوة التسويق (1–2 يوم)
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">منشور حل مشكلة واحدة (4 أجزاء)</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("phase3_mkt", marketingPostText)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                  >
                    {copiedKey === "phase3_mkt" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === "phase3_mkt" ? "تم النسخ" : "نسخ المنشور"}
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <input
                    type="text"
                    value={mktProblem}
                    onChange={(e) => setMktProblem(e.target.value)}
                    placeholder="1. المشكلة كما يعيشها الجمهور"
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={mktSolution}
                    onChange={(e) => setMktSolution(e.target.value)}
                    placeholder="2. الحل العملي في مشروعكِ"
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={mktResult}
                    onChange={(e) => setMktResult(e.target.value)}
                    placeholder="3. النتيجة السريعة عند التجربة"
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={mktCta}
                    onChange={(e) => setMktCta(e.target.value)}
                    placeholder="4. الخطوة التالية (CTA)"
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Phase 4: 7-Day Measurement */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <BarChart3 className="w-4 h-4 text-teal-700" />
                  <span>المرحلة 4 · القياس والمراجعة بعد 7 أيام</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-600 block">الزيارات (قبل التحسين)</label>
                    <input
                      type="number"
                      value={metrics.beforeVisits}
                      onChange={(e) => setMetrics({ ...metrics, beforeVisits: e.target.value })}
                      placeholder="مثال: 40"
                      className="w-full px-2.5 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 block">الزيارات (بعد 7 أيام)</label>
                    <input
                      type="number"
                      value={metrics.afterVisits}
                      onChange={(e) => setMetrics({ ...metrics, afterVisits: e.target.value })}
                      placeholder="مثال: 95"
                      className="w-full px-2.5 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 block">الطلبات/الضغطات (قبل)</label>
                    <input
                      type="number"
                      value={metrics.beforeLeads}
                      onChange={(e) => setMetrics({ ...metrics, beforeLeads: e.target.value })}
                      placeholder="مثال: 2"
                      className="w-full px-2.5 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 block">الطلبات/الضغطات (بعد)</label>
                    <input
                      type="number"
                      value={metrics.afterLeads}
                      onChange={(e) => setMetrics({ ...metrics, afterLeads: e.target.value })}
                      placeholder="مثال: 7"
                      className="w-full px-2.5 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <input
                  type="text"
                  value={metrics.dropOffNote}
                  onChange={(e) => setMetrics({ ...metrics, dropOffNote: e.target.value })}
                  placeholder="أين توقف الناس إن لم تتغير النتيجة؟ (المنشور / الضغط / داخل الصفحة)"
                  className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
