import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Image,
  PackageCheck,
  Rocket,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const PRODUCT_LAUNCH_KEY = "saedni_digital_product_launch_v1";
const PRODUCT_CHECKS_KEY = "saedni_digital_product_checks_v1";

interface DigitalProductState {
  targetProblem: string;
  targetAudience: string;
  notForAudience: string;
  outcomeTitle: string;
  deliveryFormat: string;
  openStep: string;
  firstTenMinutes: string;
  commonIssueFix: string;
  mockup1Note: string;
  mockup2Note: string;
  mockup3Note: string;
  contentsSummary: string;
  deliveryMechanism: string;
  priceUsd: number;
  saleChannel: "platform" | "direct";
  channelName: string;
  productUrlOrOrderKeyword: string;
  launchChannelNote: string;
  v11FeedbackNotes: string;
}

const DEFAULT_PRODUCT_STATE: DigitalProductState = {
  targetProblem: "تشتت المهام الأسبوعية، الميزانية، ومتابعة العملاء بين ملاحظات متفرقة",
  targetAudience: "أصحاب المشاريع الصغيرة، المستقلون، ومقدمو الخدمات",
  notForAudience: "الشركات الكبرى التي تستخدم أنظمة ERP معقدة ومكلفة",
  outcomeTitle: "منظومة العمل الأسبوعية والمالية والعملاء — جاهزة للاستخدام الفوري",
  deliveryFormat: "ملف جدول منظم (Excel/Sheets) + ملف إرشادات PDF خطوة بخطوة + قوالب نسخ",
  openStep: "افتحي الرابط المرفق واضغطي File ← Make a copy لحفظ نسخة خاصة على حسابكِ.",
  firstTenMinutes:
    "ابدئي بإدخال 6 مهام فقط في لسان Weekly_Tasks، ثم سجّلي أول حركة في Finance_Log.",
  commonIssueFix:
    "إذا ظهرت الحقول للقراءة فقط، تأكدي من تسجيل الدخول لحساب Google ثم نسخ الملف لحسابكِ أولاً.",
  mockup1Note: "الغلاف الرئيسي: الاسم القائم على النتيجة + الفئة المستهدفة + المخرج المباشر",
  mockup2Note: "نظرة قريبة على الداخل: لقطة واضحة للألسنة الأربعة والأرقام المرتبة",
  mockup3Note: "ملخص سريع: ماذا يتضمن الملف؟ وكيف تستفيد منه خلال أول 10 دقائق؟",
  contentsSummary:
    "4 جداول مترابطة (المهام، المالية، العملاء، النسخ والتعلّم) + دليل بدء في 5 دقائق PDF + 6 قوالب رسائل جاهزة",
  deliveryMechanism: "تحميل فوري مباشرة بعد إتمام الطلب عبر رابط خاص + PDF مرفق",
  priceUsd: 12,
  saleChannel: "platform",
  channelName: "Payhip / Gumroad",
  productUrlOrOrderKeyword: "https://payhip.com/b/example",
  launchChannelNote: "نشر الإعلان الأول + 4 منشورات تعليمية قصيرة خلال الأسبوع الأول",
  v11FeedbackNotes: "توضيح عملة الحساب داخل الجدول وإضافة مثال جاهز مملوء للمبتدئين في v1.1",
};

const LAUNCH_QA_CHECKS = [
  { id: "dp_spell", text: "المرحلة 2: خلو المنتج من الأخطاء الإملائية والمعادلات الخاطئة والروابط المعطلة" },
  { id: "dp_first_timer", text: "المرحلة 2: تجربة المنتج من الصفر كمشترٍ جديد والتأكد من وضوح دليل «ابدأ هنا»" },
  { id: "dp_mockups", text: "المرحلة 3: تجهيز 3–5 صور معاينة مرتبة في Photopea / Inkscape بدون حشو" },
  { id: "dp_test_buy", text: "المرحلة 4: اختبار مسار الشراء والوصول الفعلي للملف الصحيح قبل نشر الإعلان" },
  { id: "dp_promo_posts", text: "المرحلة 5: نشر إعلان الإطلاق + 3 إلى 5 منشورات قصيرة تعالج نقاطاً فرعية" },
];

function loadLaunchJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const DigitalProductLaunchStudio: React.FC = () => {
  const [product, setProduct] = useState<DigitalProductState>(() =>
    loadLaunchJson<DigitalProductState>(PRODUCT_LAUNCH_KEY, DEFAULT_PRODUCT_STATE)
  );
  const [checks, setChecks] = useState<string[]>(() =>
    loadLaunchJson<string[]>(PRODUCT_CHECKS_KEY, [])
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCT_LAUNCH_KEY, JSON.stringify(product));
    } catch {
      // ignore
    }
  }, [product]);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCT_CHECKS_KEY, JSON.stringify(checks));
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

  const toggleCheck = (id: string) => {
    setChecks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const startHereGuideText = `ابدأ هنا — دليل الاستخدام في 5 دقائق
المنتج: ${product.outcomeTitle}

1. كيف تفتح الملف أو تنسخه لحسابك؟
${product.openStep}

2. ما الخطوة الأولى في أول 10 دقائق؟
${product.firstTenMinutes}

3. ماذا تفعل إذا واجهت مشكلة شائعة؟
${product.commonIssueFix}`;

  const salesDescriptionText = `${product.outcomeTitle}

المشكلة التي يحلها المنتج:
${product.targetProblem}

لمن هذا المنتج؟
- مناسب لـ: ${product.targetAudience}.
- غير مناسب لـ: ${product.notForAudience}.

ماذا يحتوي بالضبط؟
- المحتويات: ${product.contentsSummary}
- صيغة التسليم النهائية: ${product.deliveryFormat}

كيف يتم الاستلام والسعر؟
- آلية الاستلام: ${product.deliveryMechanism}
- السعر: $${Math.max(1, Number(product.priceUsd) || 0)}
- قناة الطلب (${product.channelName}): ${product.productUrlOrOrderKeyword}`;

  const feedbackRequestText = `أهلاً بك، شكراً لاقتنائك (${product.outcomeTitle})!
أتمنى أن يكون قد ساعدك عملياً. يسعدني جداً سماع ملاحظتك الصادقة في سطرين فقط حتى نحسّن الإصدار القادم (v1.1):
1. ما أكثر شيء أفادك في المنتج؟
2. ما الشيء الذي لو أضفناه أو أوضحناه أكثر لصار المنتج أفضل؟`;

  const launchAnnouncementText = `إذا كنتِ تواجهين (${product.targetProblem})، أطلقتُ اليوم:
${product.outcomeTitle}

يتضمن:
${product.contentsSummary}
مع دليل «ابدأ هنا في 5 دقائق» حتى تبدئي التطبيق مباشرة دون تعقيد.

السعر: $${Math.max(1, Number(product.priceUsd) || 0)} — الاستلام (${product.deliveryMechanism})
للحصول عليه الآن عبر ${product.channelName}: ${product.productUrlOrOrderKeyword}`;

  return (
    <div className="space-y-6">
      {/* Phase 1 & 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-teal-700 block">
              سابعاً · المرحلة 1 و2 (تحديد المنتج وبناء دليل «ابدأ هنا»)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              هيكلة المنتج الرقمي باسم يذكر النتيجة (1–4 أيام)
            </h3>
            <p className="text-xs text-slate-500">
              بدلاً من اسم عام مثل «ملف جداول»، صيغي العنوان ليوضح النتيجة المباشرة التي يحصل عليها المشتري.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                1. اسم المنتج القائم على النتيجة
              </label>
              <input
                type="text"
                value={product.outcomeTitle}
                onChange={(e) => setProduct({ ...product, outcomeTitle: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                المشكلة الواحدة التي يعالجها المنتج
              </label>
              <input
                type="text"
                value={product.targetProblem}
                onChange={(e) => setProduct({ ...product, targetProblem: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">لمن يناسب؟</label>
                <input
                  type="text"
                  value={product.targetAudience}
                  onChange={(e) => setProduct({ ...product, targetAudience: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">لمن لا يناسب؟ (شفافية)</label>
                <input
                  type="text"
                  value={product.notForAudience}
                  onChange={(e) => setProduct({ ...product, notForAudience: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">صيغة التسليم النهائية</label>
              <input
                type="text"
                value={product.deliveryFormat}
                onChange={(e) => setProduct({ ...product, deliveryFormat: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900">
                دليل «ابدأ هنا — الاستخدام في 5 دقائق»
              </span>
              <button
                type="button"
                onClick={() => handleCopy("start_here", startHereGuideText)}
                className="inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline cursor-pointer"
              >
                {copiedKey === "start_here" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "start_here" ? "تم النسخ" : "نسخ ملف الإرشادات"}
              </button>
            </div>
            <input
              type="text"
              value={product.openStep}
              onChange={(e) => setProduct({ ...product, openStep: e.target.value })}
              placeholder="كيف يفتح/ينسخ الملف؟"
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={product.firstTenMinutes}
              onChange={(e) => setProduct({ ...product, firstTenMinutes: e.target.value })}
              placeholder="الخطوة الأولى في أول 10 دقائق"
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={product.commonIssueFix}
              onChange={(e) => setProduct({ ...product, commonIssueFix: e.target.value })}
              placeholder="حل أكثر مشكلة شائعة"
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
        </div>

        {/* Phase 3 & 4: Mockups Plan, Sales Page & Channel */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-teal-700 block">
                  المرحلة 3 و4 · صور المعاينة وصفحة البيع وقناة التسليم
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  تخطيط 3 صور معاينة + نص صفحة البيع الجاهز
                </h4>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("sales_desc", salesDescriptionText)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
              >
                {copiedKey === "sales_desc" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "sales_desc" ? "تم النسخ" : "نسخ وصف المنتج"}
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <Image className="w-3.5 h-3.5 text-teal-700" />
                <span>خطة صور المعاينة (Photopea / Inkscape):</span>
              </div>
              <input
                type="text"
                value={product.mockup1Note}
                onChange={(e) => setProduct({ ...product, mockup1Note: e.target.value })}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={product.mockup2Note}
                onChange={(e) => setProduct({ ...product, mockup2Note: e.target.value })}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={product.mockup3Note}
                onChange={(e) => setProduct({ ...product, mockup3Note: e.target.value })}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs pt-1">
              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-slate-700 block">قناة البيع والاستلام</label>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setProduct({
                        ...product,
                        saleChannel: "platform",
                        channelName: "Payhip / Gumroad",
                        deliveryMechanism: "تحميل فوري مباشرة بعد إتمام الدفع",
                      })
                    }
                    className={`flex-1 py-2 px-2 rounded-lg border font-semibold cursor-pointer ${
                      product.saleChannel === "platform"
                        ? "bg-teal-50 border-teal-700 text-teal-900"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    منصة (Gumroad / Payhip)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setProduct({
                        ...product,
                        saleChannel: "direct",
                        channelName: "طلب مباشر / رسالة",
                        deliveryMechanism: "إرسال رابط التسليم فوراً بعد تأكيد الدفع",
                      })
                    }
                    className={`flex-1 py-2 px-2 rounded-lg border font-semibold cursor-pointer ${
                      product.saleChannel === "direct"
                        ? "bg-teal-50 border-teal-700 text-teal-900"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    طلب مباشر
                  </button>
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">السعر ($)</label>
                <input
                  type="number"
                  min={1}
                  value={product.priceUsd}
                  onChange={(e) =>
                    setProduct({ ...product, priceUsd: Math.max(1, Number(e.target.value)) })
                  }
                  className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="sm:col-span-3 space-y-1">
                <label className="font-semibold text-slate-700 block">
                  محتويات المنتج الدقيقة (الأجزاء وصيغ الملفات)
                </label>
                <input
                  type="text"
                  value={product.contentsSummary}
                  onChange={(e) => setProduct({ ...product, contentsSummary: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="sm:col-span-3 space-y-1">
                <label className="font-semibold text-slate-700 block">
                  رابط صفحة البيع أو كلمة الطلب
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={product.productUrlOrOrderKeyword}
                  onChange={(e) =>
                    setProduct({ ...product, productUrlOrOrderKeyword: e.target.value })
                  }
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg font-mono text-left"
                />
              </div>
            </div>

            <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {salesDescriptionText}
            </pre>
          </div>
        </div>
      </div>

      {/* Phase 5: Launch QA Checklist, Launch Post & Feedback -> v1.1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <PackageCheck className="w-4 h-4 text-teal-700" />
              <span>قائمة جاهزية الإطلاق (من الفحص حتى التسويق)</span>
            </div>
            <span className="font-mono-num text-xs font-bold text-teal-700">
              {checks.length}/{LAUNCH_QA_CHECKS.length}
            </span>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
            {LAUNCH_QA_CHECKS.map((item) => {
              const done = checks.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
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
                    {item.text}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-950 leading-relaxed space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>قاعدة النسخة الأولى (v1.0):</span>
            </div>
            <p>
              الوضوح في صيغة الملفات وما يحتويه المنتج يقلل الاعتراضات والشكاوى. أطلقي نسخة متينة ومفيدة أولاً، ثم طوّري <span className="font-mono">v1.1</span> من ملاحظات المستخدمين الحقيقيين.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Rocket className="w-4 h-4 text-teal-700" />
            <span>المرحلة 5 · إعلان الإطلاق + جمع التغذية الراجعة وتحديث v1.1 (أول 7–14 يوماً)</span>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-teal-700" />
                إعلان إطلاق المنتج الأول
              </span>
              <button
                type="button"
                onClick={() => handleCopy("launch_ad", launchAnnouncementText)}
                className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
              >
                {copiedKey === "launch_ad" ? "تم النسخ" : "نسخ إعلان الإطلاق"}
              </button>
            </div>
            <pre className="text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {launchAnnouncementText}
            </pre>
          </div>

          <div className="p-4 bg-teal-50/70 border border-teal-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-teal-900">
                رسالة طلب الملاحظات من أوائل المشترين (سطران)
              </span>
              <button
                type="button"
                onClick={() => handleCopy("feedback_req", feedbackRequestText)}
                className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
              >
                {copiedKey === "feedback_req" ? "تم النسخ" : "نسخ الرسالة"}
              </button>
            </div>
            <pre className="text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {feedbackRequestText}
            </pre>
          </div>

          <div className="space-y-1 text-xs">
            <label className="font-semibold text-slate-700 block">
              سجل التحسينات للإصدار القادم (v1.1) بناءً على ردود المشترين:
            </label>
            <textarea
              rows={2}
              value={product.v11FeedbackNotes}
              onChange={(e) => setProduct({ ...product, v11FeedbackNotes: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
