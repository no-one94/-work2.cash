import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Copy,
  LayoutTemplate,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Trash2,
  TrendingUp,
} from "lucide-react";

const OFFER_FLOW_KEY = "saedni_offer_flow_v1";
const OFFER_FLOW_CHECKS_KEY = "saedni_offer_flow_checks_v1";
const OBJECTIONS_STATE_KEY = "saedni_objections_state_v1";
const CONVERSION_LOG_KEY = "saedni_conversion_log_v1";

type SingleGoalType = "service_quote" | "digital_product" | "live_demo";

interface OfferFlowState {
  singleGoal: SingleGoalType;
  heroH1: string;
  heroSubheadline: string;
  primaryCta: string;
  problemBullets: string;
  includedBullets: string;
  step1: string;
  step2: string;
  step3: string;
  faqDuration: string;
  faqExcluded: string;
  faqPayment: string;
  faqRevisions: string;
  closingKeyword: string;
}

interface ObjectionsState {
  offerTitle: string;
  fullPriceUsd: number;
  basicPackagePriceUsd: number;
  basicPackageScope: string;
  summaryOutcome: string;
  summaryDuration: string;
  fitCriteria: string;
  portfolioSampleUrl: string;
  paymentSplitNote: string;
}

interface ConversionRetroRow {
  id: string;
  repeatedQuestion: string;
  whereAdded: "صفحة العرض" | "نص الإعلان" | "الرد الأول";
  frictionRemoved: string;
}

const DEFAULT_OFFER_FLOW: OfferFlowState = {
  singleGoal: "service_quote",
  heroH1: "جهّز واجهة عرض واضحة لخدمتك أو مشروعك خلال أيام",
  heroSubheadline:
    "مناسب للمشاريع والخدمات والمهنيين؛ نرتب لك العرض والصفحات والروابط بخطوات واضحة وتكلفة محددة مسبقاً.",
  primaryCta: "اطلب الباقة الآن",
  problemBullets:
    "تشتت الروابط والخدمات بين أكثر من منصة ورسالة\nغموض الأسعار وتكرار شرح نفس التفاصيل لكل عميل\nبطء تحوّل الزائر من قراءة المنشور إلى طلب فعلي",
  includedBullets:
    "تخصيص الهوية الأساسية (الألوان، الشعار، ووصف الخدمات)\nإعداد أقسام العرض وترتيب أزرار التواصل المباشر\nفحص شامل على شاشة الهاتف والكمبيوتر ضد الروابط المكسورة\nتسليم النسخة النهائية مع شرح استخدام مبسط",
  step1: "إرسال البيانات الأساسية وتأكيد الباقة المتفق عليها",
  step2: "التنفيذ وإرسال رابط نسخة المعاينة للمراجعة وتجميع الملاحظات",
  step3: "اعتماد التعديلات المشمولة والتسليم النهائي مع دليل التشغيل",
  faqDuration: "من 3 إلى 5 أيام عمل تبدأ بعد استلام البيانات وتأكيد الدفعة الأولى.",
  faqExcluded: "رسوم النطاقات والاستضافات السنوية، وكتابة محتوى تسويقي مطوّل من الصفر.",
  faqPayment: "50% دفعة أولى للبدء، و50% عند المعاينة وقبل التسليم النهائي (أو عبر ضمان المنصة).",
  faqRevisions: "تشمل الباقة جولتي تعديل منسقتين؛ وأي ميزة إضافية تُسعّر باتفاق مستقل.",
  closingKeyword: "تفاصيل الباقة",
};

const FLOW_INSPECTION_CHECKS = [
  { id: "fl_btn", text: "هل الزر أو الرابط الرئيسي يعمل فعلاً ويفتح المكان الصحيح مباشرة؟" },
  { id: "fl_mobile", text: "هل النصوص والأزرار واضحة على الهاتف دون تكبير مجهد أو تمرير أفقي؟" },
  { id: "fl_clean", text: "هل الصفحة خالية من الحشو أو الوعود المبالغ فيها أو الروابط المكسورة؟" },
  { id: "fl_10sec", text: "هل يفهم الزائر الجديد خلال 10 ثوانٍ ما الخطوة التالية إذا أراد البدء؟" },
];

const DEFAULT_OBJECTIONS: ObjectionsState = {
  offerTitle: "باقة تجهيز صفحة العرض وبطاقة الخدمات",
  fullPriceUsd: 60,
  basicPackagePriceUsd: 35,
  basicPackageScope: "صفحة واحدة مركّزة بالبيانات الأساسية وأزرار التواصل المباشر بدون إضافات",
  summaryOutcome: "صفحة عرض منظمة ومختبرة على الهاتف تحوّل الزائر لطلب واضح",
  summaryDuration: "3 إلى 5 أيام عمل",
  fitCriteria: "مناسب إذا كان لديكِ خدمة أو منتج محدد وتحتاجين لتجميعه في رابط عرض واضح",
  portfolioSampleUrl: "https://preview.example.com/sample",
  paymentSplitNote: "50% للبدء و50% قبل التسليم النهائي (أو عبر نظام الضمان في المنصة)",
};

const DEFAULT_CONVERSION_ROWS: ConversionRetroRow[] = [
  {
    id: "cr_1",
    repeatedQuestion: "هل السعر يشمل شراء الدومين والاستضافة أم لا؟",
    whereAdded: "صفحة العرض",
    frictionRemoved: "إلغاء سؤال طويل غير ضروري من نموذج الطلب الأولي",
  },
];

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const OfferFlowBuilderStudio: React.FC = () => {
  const [flow, setFlow] = useState<OfferFlowState>(() =>
    loadState<OfferFlowState>(OFFER_FLOW_KEY, DEFAULT_OFFER_FLOW)
  );
  const [checks, setChecks] = useState<string[]>(() =>
    loadState<string[]>(OFFER_FLOW_CHECKS_KEY, [])
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(OFFER_FLOW_KEY, JSON.stringify(flow));
    } catch {
      // ignore
    }
  }, [flow]);

  useEffect(() => {
    try {
      localStorage.setItem(OFFER_FLOW_CHECKS_KEY, JSON.stringify(checks));
    } catch {
      // ignore
    }
  }, [checks]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const problemList = flow.problemBullets.split("\n").map((s) => s.trim()).filter(Boolean);
  const includedList = flow.includedBullets.split("\n").map((s) => s.trim()).filter(Boolean);

  const goalLabel =
    flow.singleGoal === "service_quote"
      ? "طلب خدمة أو باقة محددة"
      : flow.singleGoal === "digital_product"
      ? "شراء وتحميل منتج رقمي"
      : "تجربة نموذج حي ثم الترقية أو الطلب";

  const fullFlowCopyText = `# ${flow.heroH1}
${flow.heroSubheadline}
[الزر الرئيسي: ${flow.primaryCta}]

## المشكلة والحل
${problemList.map((p) => `- ${p}`).join("\n")}

## ماذا يشمل العرض؟
${includedList.map((i) => `- ${i}`).join("\n")}

## كيف تتم الخطوات؟
1. ${flow.step1}
2. ${flow.step2}
3. ${flow.step3}

## الشفافية والأسئلة الشائعة
- كم يستغرق التنفيذ؟ ${flow.faqDuration}
- ما الذي لا يشمله السعر؟ ${flow.faqExcluded}
- كيف يتم الدفع؟ ${flow.faqPayment}
- ماذا عن التعديلات والإضافات؟ ${flow.faqRevisions}

## الخطوة التالية (${goalLabel})
اضغط على "${flow.primaryCta}" أو أرسل كلمة "${flow.closingKeyword}" لنبدأ فوراً.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Phase 1 & 2 Inputs */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-teal-700 block">
              ثامناً · المرحلة 1 و2 (تحديد الهدف الواحد وبناء عناصر العرض)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              مخطط صفحة ومسار العرض (Offer Flow) من الأعلى للأسفل
            </h3>
            <p className="text-xs text-slate-500">
              اختاري هدفاً واحداً فقط للصفحة أو الرابط حتى لا يتشتت الزائر بين 4 قرارات متزامنة.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            {[
              { id: "service_quote" as const, label: "طلب خدمة / باقة" },
              { id: "digital_product" as const, label: "شراء منتج رقمي" },
              { id: "live_demo" as const, label: "تجربة نموذج حي" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFlow({ ...flow, singleGoal: opt.id })}
                className={`py-2 px-2.5 rounded-lg border font-semibold cursor-pointer ${
                  flow.singleGoal === opt.id
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">1. العنوان الرئيسي (H1)</label>
              <input
                type="text"
                value={flow.heroH1}
                onChange={(e) => setFlow({ ...flow, heroH1: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">السطر الفرعي (لمن وكيف)</label>
              <input
                type="text"
                value={flow.heroSubheadline}
                onChange={(e) => setFlow({ ...flow, heroSubheadline: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">نص الزر الرئيسي (CTA)</label>
                <input
                  type="text"
                  value={flow.primaryCta}
                  onChange={(e) => setFlow({ ...flow, primaryCta: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">كلمة التواصل في الختام</label>
                <input
                  type="text"
                  value={flow.closingKeyword}
                  onChange={(e) => setFlow({ ...flow, closingKeyword: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                2. قسم «المشكلة والحل» (3 نقاط — سطر لكل نقطة)
              </label>
              <textarea
                rows={3}
                value={flow.problemBullets}
                onChange={(e) => setFlow({ ...flow, problemBullets: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg leading-relaxed"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                3. قسم «ماذا يشمل العرض؟» (4–6 بنود ملموسة)
              </label>
              <textarea
                rows={3}
                value={flow.includedBullets}
                onChange={(e) => setFlow({ ...flow, includedBullets: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg leading-relaxed"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 block">4. كيف تتم الخطوات (3 خطوات)</label>
              <input
                type="text"
                value={flow.step1}
                onChange={(e) => setFlow({ ...flow, step1: e.target.value })}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={flow.step2}
                onChange={(e) => setFlow({ ...flow, step2: e.target.value })}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={flow.step3}
                onChange={(e) => setFlow({ ...flow, step3: e.target.value })}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Live Offer Flow Wireframe Preview + Phase 3 20-min Audit */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <LayoutTemplate className="w-4 h-4 text-teal-700" />
                <span>المعاينة الهيكلية لمسار العرض (6 أقسام)</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("flow_full", fullFlowCopyText)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
              >
                {copiedKey === "flow_full" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "flow_full" ? "تم النسخ" : "نسخ مسار العرض كاملاً"}
              </button>
            </div>

            {/* Structured Page Preview */}
            <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 text-xs">
              <div className="p-4 bg-slate-50 space-y-2">
                <div className="text-[11px] font-semibold text-teal-700">
                  الواجهة العلوية (Hero) · الهدف: {goalLabel}
                </div>
                <div className="text-sm font-bold text-slate-900">{flow.heroH1}</div>
                <p className="text-slate-600 leading-relaxed">{flow.heroSubheadline}</p>
                <span className="inline-block px-3.5 py-1.5 bg-teal-700 text-white font-semibold rounded-md">
                  {flow.primaryCta}
                </span>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="font-bold text-slate-900">المشكلة والحل + ماذا يشمل العرض:</div>
                <ul className="list-disc pr-4 text-slate-700 space-y-1">
                  {includedList.slice(0, 4).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="font-bold text-slate-900">5. الأسئلة الشائعة والشفافية:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={flow.faqDuration}
                    onChange={(e) => setFlow({ ...flow, faqDuration: e.target.value })}
                    placeholder="كم يستغرق التنفيذ؟"
                    className="px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded"
                  />
                  <input
                    type="text"
                    value={flow.faqExcluded}
                    onChange={(e) => setFlow({ ...flow, faqExcluded: e.target.value })}
                    placeholder="ما لا يشمله السعر"
                    className="px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded"
                  />
                  <input
                    type="text"
                    value={flow.faqPayment}
                    onChange={(e) => setFlow({ ...flow, faqPayment: e.target.value })}
                    placeholder="كيف يتم الدفع؟"
                    className="px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded"
                  />
                  <input
                    type="text"
                    value={flow.faqRevisions}
                    onChange={(e) => setFlow({ ...flow, faqRevisions: e.target.value })}
                    placeholder="التعديلات والإضافات"
                    className="px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Phase 3: 20-min New User Check */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-teal-700 block">
                  المرحلة 3 · فحص المسار من زاوية المستخدم الجديد (20 دقيقة)
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  افتحي الرابط على هاتف آخر وتحققي من النقاط الأربع
                </h4>
              </div>
              <span className="font-mono-num text-xs font-bold text-teal-700">
                {checks.length}/{FLOW_INSPECTION_CHECKS.length}
              </span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {FLOW_INSPECTION_CHECKS.map((chk) => {
                const done = checks.includes(chk.id);
                return (
                  <button
                    key={chk.id}
                    type="button"
                    onClick={() =>
                      setChecks((prev) =>
                        prev.includes(chk.id) ? prev.filter((x) => x !== chk.id) : [...prev, chk.id]
                      )
                    }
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
      </div>
    </div>
  );
};

export const ObjectionsAndConversionStudio: React.FC = () => {
  const [obj, setObj] = useState<ObjectionsState>(() =>
    loadState<ObjectionsState>(OBJECTIONS_STATE_KEY, DEFAULT_OBJECTIONS)
  );
  const [retroRows, setRetroRows] = useState<ConversionRetroRow[]>(() =>
    loadState<ConversionRetroRow[]>(CONVERSION_LOG_KEY, DEFAULT_CONVERSION_ROWS)
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [newQuestion, setNewQuestion] = useState("");
  const [newWhere, setNewWhere] = useState<ConversionRetroRow["whereAdded"]>("صفحة العرض");
  const [newFriction, setNewFriction] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(OBJECTIONS_STATE_KEY, JSON.stringify(obj));
    } catch {
      // ignore
    }
  }, [obj]);

  useEffect(() => {
    try {
      localStorage.setItem(CONVERSION_LOG_KEY, JSON.stringify(retroRows));
    } catch {
      // ignore
    }
  }, [retroRows]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleAddRetro = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    setRetroRows((prev) => [
      {
        id: `cr_${Date.now()}`,
        repeatedQuestion: newQuestion.trim(),
        whereAdded: newWhere,
        frictionRemoved: newFriction.trim() || "تبسيط خطوة التواصل",
      },
      ...prev,
    ]);
    setNewQuestion("");
    setNewFriction("");
  };

  const replyPriceObjection = `أهلاً بك، أقدّر حرصك على الميزانية!
سعر (${obj.offerTitle}) وهو $${obj.fullPriceUsd} يغطي التنفيذ المتكامل والاختبار والدعم الموضحين في الباقة دون تكاليف مخفية.
إذا كنت تفضلين البدء بنطاق أصغر يفي بالغرض الأساسي الآن، تتوفر باقة أساسية بسعر $${obj.basicPackagePriceUsd} تشمل: (${obj.basicPackageScope}).
أخبريني أي الخيارين يناسبك أكثر وسيسعدني خدمتك.`;

  const replyThinkLater = `بكل تأكيد خذي وقتك الكامل! هل هناك نقطة معينة في التفاصيل أو المدة أو النطاق غير واضحة يمكنني توضيحها لكِ الآن؟
وهذا ملخص سريع من 3 أسطر للرجوع إليه متى شئتِ:
- النتيجة: ${obj.summaryOutcome}
- المدة: ${obj.summaryDuration}
- السعر: $${obj.fullPriceUsd}
إذا قررتِ البدء أو أردتِ معاينة نموذج إضافي أخبريني في أي وقت.`;

  const replyIsItFit = `حتى أكون صريحة معكِ ولا تشتري شيئاً لا يخدم مرحلتك الحالية: اكتب لي وصف نشاطك وحاجتك في سطرين فقط.
بشكل عام: ${obj.fitCriteria}. إذا رأيتُ أنه لن يفيدك الآن سأخبركِ بذلك بوضوح أو أقترح عليكِ الخطوة الأنسب لمشروعك.`;

  const replyTrustQuality = `سؤال مهم جداً وحقكِ الكامل أن تطمئني قبل البدء!
1. يمكنك معاينة نموذج عمل فعلي هنا: ${obj.portfolioSampleUrl}
2. نعمل بخطوات واضحة وموثقة: (تأكيد الاتفاق المختصر ← البدء ← إرسال رابط المعاينة ← التعديلات المشمولة ← التسليم النهائي).
3. آلية الدفع: ${obj.paymentSplitNote}، ونكتب كافة البنود في رسالة اتفاق قصيرة قبل البدء حتى يكون كل شيء واضحاً للطرفين.`;

  const objectionCards = [
    {
      id: "obj_price",
      title: "1. اعتراض «السعر مرتفع أو أريد تقليله»",
      rule: "لا تردي بدفاعية؛ وضّحي القيمة والعمل المشمول، أو اعرضي باقة أساسية أصغر دون إخلال بالجودة، أو اعتذري بلطف وثبّتي سعرك.",
      text: replyPriceObjection,
    },
    {
      id: "obj_think",
      title: "2. اعتراض «سأفكر وأرد عليك لاحقاً»",
      rule: "اسألي بهدوء إن كانت هناك نقطة غير واضحة، وأرسلي ملخص 3 أسطر (النتيجة، المدة، السعر) دون إلحاح مزعج.",
      text: replyThinkLater,
    },
    {
      id: "obj_fit",
      title: "3. اعتراض «هل هذا مناسب لمشروعي فعلاً؟»",
      rule: "اطلبي وصف النشاط في سطرين؛ الصراحة في عدم ملاءمة العرض لمرحلة العميل تبني ثقة عالية وتمنع مشاريع متعثرة.",
      text: replyIsItFit,
    },
    {
      id: "obj_trust",
      title: "4. اعتراض «كيف أضمن جودة التنفيذ والالتزام؟»",
      rule: "اعرضي نموذجاً سابقاً واشرحي خطوات العمل والدفعات المتدرجة وأرفقي ملخص الاتفاق المكتوب قبل البدء.",
      text: replyTrustQuality,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Shared Personalization Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-bold text-teal-700 block">
            تاسعاً · معالجة الاعتراضات الأربعة المتكررة وتحسين التحويل
          </span>
          <h3 className="text-base font-bold text-slate-900">
            مولّد ردود الاعتراضات المنضبطة (تخصيص سريع لخدمتكِ أو منتجكِ)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">اسم العرض/المنتج</label>
            <input
              type="text"
              value={obj.offerTitle}
              onChange={(e) => setObj({ ...obj, offerTitle: e.target.value })}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">السعر الأساسي ($)</label>
            <input
              type="number"
              min={1}
              value={obj.fullPriceUsd}
              onChange={(e) => setObj({ ...obj, fullPriceUsd: Math.max(1, Number(e.target.value)) })}
              className="w-full px-3 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">سعر الباقة المصغّرة ($)</label>
            <input
              type="number"
              min={1}
              value={obj.basicPackagePriceUsd}
              onChange={(e) =>
                setObj({ ...obj, basicPackagePriceUsd: Math.max(1, Number(e.target.value)) })
              }
              className="w-full px-3 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">رابط نموذج عمل سابق</label>
            <input
              type="text"
              dir="ltr"
              value={obj.portfolioSampleUrl}
              onChange={(e) => setObj({ ...obj, portfolioSampleUrl: e.target.value })}
              className="w-full px-3 py-1.5 font-mono text-left bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="sm:col-span-2 space-y-1">
            <label className="font-semibold text-slate-700 block">نطاق الباقة المصغّرة</label>
            <input
              type="text"
              value={obj.basicPackageScope}
              onChange={(e) => setObj({ ...obj, basicPackageScope: e.target.value })}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="sm:col-span-2 space-y-1">
            <label className="font-semibold text-slate-700 block">ملخص النتيجة والمدة</label>
            <input
              type="text"
              value={obj.summaryOutcome}
              onChange={(e) => setObj({ ...obj, summaryOutcome: e.target.value })}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* 4 Objection Playbook Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {objectionCards.map((card) => (
          <div
            key={card.id}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquareText className="w-4 h-4 text-teal-700 shrink-0" />
                  <h4 className="text-sm font-bold text-slate-900">{card.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(card.id, card.text)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer shrink-0"
                >
                  {copiedKey === card.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === card.id ? "تم النسخ" : "نسخ الرد"}
                </button>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{card.rule}</p>
            </div>
            <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {card.text}
            </pre>
          </div>
        ))}
      </div>

      {/* 5. Bi-weekly Conversion Improvement Tracker */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-700">
              <TrendingUp className="w-4 h-4" />
              <span>5. مراجعة وتحسين التحويل كل أسبوعين (Conversion Improvement)</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              حوّلي أكثر الأسئلة والاعتراضات تكراراً في Clients_Pipeline إلى إجابات استباقية
            </h4>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-teal-700" />
            <span>أجيبي مبكراً واحذفي أي خطوة تبطّئ القرار</span>
          </div>
        </div>

        <form onSubmit={handleAddRetro} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="السؤال أو الاعتراض المتكرر"
            required
            className="sm:col-span-2 px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
          />
          <select
            value={newWhere}
            onChange={(e) => setNewWhere(e.target.value as ConversionRetroRow["whereAdded"])}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
          >
            <option value="صفحة العرض">أضيف إلى: صفحة العرض</option>
            <option value="نص الإعلان">أضيف إلى: نص الإعلان</option>
            <option value="الرد الأول">أضيف إلى: الرد الأول</option>
          </select>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={newFriction}
              onChange={(e) => setNewFriction(e.target.value)}
              placeholder="الخطوة المعقدة المحذوفة"
              className="flex-1 min-w-0 px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <button
              type="submit"
              aria-label="إضافة تحسين"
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
                <th className="py-2.5 px-3 font-semibold">أكثر سؤال/اعتراض تكرر</th>
                <th className="py-2.5 px-3 font-semibold">أين أُضيفت إجابته مبكراً؟</th>
                <th className="py-2.5 px-3 font-semibold">ما العائق/الخطوة التي حُذفت؟</th>
                <th className="py-2.5 px-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {retroRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    {row.repeatedQuestion}
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-teal-700">{row.whereAdded}</td>
                  <td className="py-2.5 px-3 text-slate-600">{row.frictionRemoved}</td>
                  <td className="py-2.5 px-2 text-left">
                    <button
                      type="button"
                      onClick={() =>
                        setRetroRows((prev) => prev.filter((item) => item.id !== row.id))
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
  );
};
