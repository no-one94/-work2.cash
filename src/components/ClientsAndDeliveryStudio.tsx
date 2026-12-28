import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Copy,
  CreditCard,
  FileCheck2,
  Handshake,
  MessageSquareWarning,
  Plus,
  Send,
  ShieldAlert,
  Trash2,
  Users,
} from "lucide-react";

const CLIENTS_BRIEF_KEY = "saedni_clients_brief_v1";
const CLIENTS_CHECKS_KEY = "saedni_clients_checks_v1";
const CLIENTS_LOG_KEY = "saedni_clients_delivery_log_v1";

type PricingModel = "fixed" | "milestone";

interface ClientBriefState {
  clientName: string;
  serviceTitle: string;
  pricingModel: PricingModel;
  totalPriceUsd: number;
  upfrontPercent: number;
  revisionRounds: number;
  durationNote: string;
  finalDeliverable: string;
  clientInputs: string;
  includedScope: string;
  excludedScope: string;
  milestone1Label: string;
  milestone2Label: string;
  milestone3Label: string;
  stagingUrl: string;
  extraFeatureName: string;
  extraFeatureCostUsd: number;
  extraFeatureDays: number;
  finalDeliveryLinkOrNote: string;
  usageGuideNote: string;
  externalRenewalNote: string;
}

interface DeliveredClientRow {
  id: string;
  clientName: string;
  serviceName: string;
  deliveredDate: string;
  amountUsd: number;
  followUpNote: string;
}

const DEFAULT_BRIEF_STATE: ClientBriefState = {
  clientName: "عميل جديد",
  serviceTitle: "إعداد وتخصيص صفحة عرض/أداة ويب متكاملة",
  pricingModel: "fixed",
  totalPriceUsd: 60,
  upfrontPercent: 50,
  revisionRounds: 2,
  durationNote: "4 أيام عمل بعد استلام البيانات وتأكيد الدفعة الأولى",
  finalDeliverable: "رابط منشور ومختبر على الهاتف والكمبيوتر + ملفات المشروع النهائية",
  clientInputs: "الاسم والشعار، الألوان المفضلة، وصف الخدمات، وبيانات التواصل الرسمية",
  includedScope:
    "تخصيص التصميم والهوية، ربط نماذج وأزرار التواصل، فحص الأداء والتوافق مع الهاتف، وتسليم النسخة النهائية",
  excludedScope:
    "شراء أو تجديد النطاقات والاستضافات المدفوعة، كتابة محتوى تسويقي مطوّل من الصفر، وأي ميزات جديدة بعد الاعتماد",
  milestone1Label: "المرحلة 1: اعتماد الهيكل والتصميم الأولي",
  milestone2Label: "المرحلة 2: التنفيذ الفعلي ورابط المعاينة",
  milestone3Label: "المرحلة 3: التعديلات النهائية والتسليم الكامل",
  stagingUrl: "https://preview.example.com/demo",
  extraFeatureName: "إضافة صفحة حجز أو تكامل إضافي",
  extraFeatureCostUsd: 20,
  extraFeatureDays: 2,
  finalDeliveryLinkOrNote: "الرابط النهائي + ملف الشرح المرفق",
  usageGuideNote: "تغيير النصوص أو الصور يتم من الملف المحدد، وتحديث الرابط قبل أي حملة",
  externalRenewalNote: "تذكير: تجديد النطاق/الاستضافة السنوي يدار من حسابكِ الشخصي مباشرة",
};

const DEFAULT_DELIVERY_LOG: DeliveredClientRow[] = [
  {
    id: "cl_1",
    clientName: "عيادة الرعاية الحديثة",
    serviceName: "صفحة عرض خدمات + رابط حجز واتساب",
    deliveredDate: new Date().toISOString().slice(0, 10),
    amountUsd: 55,
    followUpNote: "فرصة لاحقة: إضافة حاسبة تكلفة استشارة خلال الشهر القادم",
  },
];

const PRE_DELIVERY_ITEMS = [
  {
    id: "pd_clean",
    text: "مراجعة النسخة النهائية للتأكد من خلوّها من الروابط المكسورة، النصوص الوهمية، أو الأخطاء الظاهرة",
  },
  {
    id: "pd_devices",
    text: "اختبار التجربة كاملة على الهاتف والكمبيوتر في نافذة تصفح خفي قبل إرسال التسليم",
  },
  {
    id: "pd_guide",
    text: "تضمين ملف أو فقرة استخدام مختصرة توضح كيفية التشغيل وحفظ النسخ الاحتياطية وتجديد الخدمات الخارجية",
  },
];

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const ClientsAndDeliveryStudio: React.FC = () => {
  const [brief, setBrief] = useState<ClientBriefState>(() =>
    loadJson<ClientBriefState>(CLIENTS_BRIEF_KEY, DEFAULT_BRIEF_STATE)
  );
  const [deliveryChecks, setDeliveryChecks] = useState<string[]>(() =>
    loadJson<string[]>(CLIENTS_CHECKS_KEY, [])
  );
  const [clientLog, setClientLog] = useState<DeliveredClientRow[]>(() =>
    loadJson<DeliveredClientRow[]>(CLIENTS_LOG_KEY, DEFAULT_DELIVERY_LOG)
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // New log entry state
  const [logName, setLogName] = useState("");
  const [logService, setLogService] = useState("");
  const [logDate, setLogDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [logAmount, setLogAmount] = useState("55");
  const [logNote, setLogNote] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CLIENTS_BRIEF_KEY, JSON.stringify(brief));
    } catch {
      // ignore
    }
  }, [brief]);

  useEffect(() => {
    try {
      localStorage.setItem(CLIENTS_CHECKS_KEY, JSON.stringify(deliveryChecks));
    } catch {
      // ignore
    }
  }, [deliveryChecks]);

  useEffect(() => {
    try {
      localStorage.setItem(CLIENTS_LOG_KEY, JSON.stringify(clientLog));
    } catch {
      // ignore
    }
  }, [clientLog]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const togglePreDeliveryCheck = (id: string) => {
    setDeliveryChecks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddDeliveredClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logName.trim() || !logService.trim()) return;
    const parsedAmount = Math.max(0, Number(logAmount) || 0);
    setClientLog((prev) => [
      {
        id: `cl_${Date.now()}`,
        clientName: logName.trim(),
        serviceName: logService.trim(),
        deliveredDate: logDate || new Date().toISOString().slice(0, 10),
        amountUsd: Math.round(parsedAmount * 100) / 100,
        followUpNote: logNote.trim() || "لا توجد ملاحظات إضافية",
      },
      ...prev,
    ]);
    setLogName("");
    setLogService("");
    setLogNote("");
  };

  const safePrice = Math.max(5, Number(brief.totalPriceUsd) || 0);
  const safeUpfrontPct = Math.min(60, Math.max(30, Number(brief.upfrontPercent) || 50));
  const upfrontAmount = Math.round(safePrice * (safeUpfrontPct / 100) * 100) / 100;
  const finalAmount = Math.round((safePrice - upfrontAmount) * 100) / 100;
  const milestone1Amt = Math.round(safePrice * 0.4 * 100) / 100;
  const milestone2Amt = Math.round(safePrice * 0.3 * 100) / 100;
  const milestone3Amt = Math.round((safePrice - milestone1Amt - milestone2Amt) * 100) / 100;

  const paymentSummaryText =
    brief.pricingModel === "fixed"
      ? `باقة بسعر ثابت ($${safePrice}) تشمل ${brief.revisionRounds} جولات تعديل — ${safeUpfrontPct}% ($${upfrontAmount}) دفعة أولى للبدء، و${100 - safeUpfrontPct}% ($${finalAmount}) بعد المعاينة وقبل تسليم الملفات النهائية.`
      : `تسعير على 3 مراحل بإجمالي ($${safePrice}):\n  • ${brief.milestone1Label}: $${milestone1Amt}\n  • ${brief.milestone2Label}: $${milestone2Amt}\n  • ${brief.milestone3Label}: $${milestone3Amt}`;

  const scopeBriefText = `أهلاً ${brief.clientName}، لتكون الصورة واضحة ومريحة للطرفين قبل البدء في (${brief.serviceTitle})، إليك ملخص الاتفاق المختصر (6 بنود):

1. الهدف والمخرج النهائي: ${brief.finalDeliverable}
2. المدخلات المطلوبة منك قبل البدء: ${brief.clientInputs}
3. نطاق العمل المشمول: ${brief.includedScope} (يشمل ${brief.revisionRounds} جولات تعديل منسقة).
4. خارج النطاق الحالي: ${brief.excludedScope}
5. المدة الزمنية: ${brief.durationNote}
6. السعر وآلية الدفع: ${paymentSummaryText}

بمجرد تأكيدك لهذه البنود وإرسال المدخلات مع تأكيد الدفعة الأولى/الطلب عبر المنصة نبدأ التنفيذ مباشرة.`;

  const stagingMessageText = `مرحباً ${brief.clientName}، تم تجهيز نسخة المعاينة المبدئية للعمل:
${brief.stagingUrl}

يرجى مراجعتها على الهاتف والكمبيوتر، وتجميع أي ملاحظات أو تعديلات مطلوبة في رسالة واحدة منظمة ضمن جولات التعديل المتفق عليها (${brief.revisionRounds} جولات)، حتى ننفذها بدفعة واحدة بدقة وسرعة.`;

  const outOfScopeReplyText = `بكل سرور! هذه الإضافة (${brief.extraFeatureName}) خارج نطاق الاتفاق الحالي؛ تكلفتها الإضافية $${Math.max(
    1,
    Number(brief.extraFeatureCostUsd) || 0
  )} وتستغرق ${Math.max(
    1,
    Number(brief.extraFeatureDays) || 1
  )} يوم عمل إضافي. هل تفضلين تنفيذها بعد إنهاء النسخة الحالية أم إضافتها الآن كطلب مستقل؟`;

  const finalDeliveryMessageText = `مرحباً ${brief.clientName}، تم بحمد الله إكمال ومراجعة (${brief.serviceTitle}) بشكل نهائي على الهاتف والكمبيوتر.

ملخص التسليم النهائي:
- المخرجات النهائية: ${brief.finalDeliveryLinkOrNote}
- إرشادات التشغيل والتعديل: ${brief.usageGuideNote}
- تنبيه إداري مهم: ${brief.externalRenewalNote} (يرجى حفظ نسخة احتياطية آمنة من الملفات).

أرجو تأكيد الاستلام وإتمام الدفعة المتبقية/إغلاق الطلب، ويسعدني دائماً خدمتك في أي تطوير قادم.`;

  const totalLoggedRevenue =
    Math.round(clientLog.reduce((sum, r) => sum + r.amountUsd, 0) * 100) / 100;

  return (
    <div className="space-y-6">
      {/* Top Banner: Pricing Strategy & Payment Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Phase 1: Pricing Model & Payment Calculator */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-teal-700 block">
              المرحلة 1 · التسعير وآلية الدفع
            </span>
            <h3 className="text-base font-bold text-slate-900">
              نموذج التسعير وحاسبة تقسيم الدفعات
            </h3>
            <p className="text-xs text-slate-500">
              حدّدي قاعدة تسعير ثابتة قبل استقبال الطلبات، ولا تبدئي التنفيذ الفعلي قبل الدفعة الأولى أو تأكيد المنصة.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setBrief({ ...brief, pricingModel: "fixed" })}
              className={`p-3 text-right rounded-lg border text-xs transition-colors cursor-pointer ${
                brief.pricingModel === "fixed"
                  ? "bg-teal-50 border-teal-700 text-teal-900"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <div className="font-bold">باقة بسعر ثابت</div>
              <div className="text-[11px] opacity-80 mt-0.5">
                للخدمات الواضحة والمنتجات الجاهزة
              </div>
            </button>
            <button
              type="button"
              onClick={() => setBrief({ ...brief, pricingModel: "milestone" })}
              className={`p-3 text-right rounded-lg border text-xs transition-colors cursor-pointer ${
                brief.pricingModel === "milestone"
                  ? "bg-teal-50 border-teal-700 text-teal-900"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <div className="font-bold">تسعير حسب المراحل</div>
              <div className="text-[11px] opacity-80 mt-0.5">
                للمشاريع المخصصة أو الأكبر حجماً
              </div>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">السعر الكلي ($)</label>
              <input
                type="number"
                min={5}
                value={brief.totalPriceUsd}
                onChange={(e) =>
                  setBrief({ ...brief, totalPriceUsd: Math.max(0, Number(e.target.value)) })
                }
                className="w-full px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">الدفعة الأولى (%)</label>
              <select
                value={brief.upfrontPercent}
                onChange={(e) =>
                  setBrief({ ...brief, upfrontPercent: Number(e.target.value) })
                }
                className="w-full px-2 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
              >
                <option value={40}>40%</option>
                <option value={50}>50% (موصى به)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">جولات التعديل</label>
              <input
                type="number"
                min={1}
                max={5}
                value={brief.revisionRounds}
                onChange={(e) =>
                  setBrief({ ...brief, revisionRounds: Math.max(1, Number(e.target.value)) })
                }
                className="w-full px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          {brief.pricingModel === "fixed" ? (
            <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <div>
                <div className="text-slate-500">قبل البدء ({safeUpfrontPct}%)</div>
                <div className="text-lg font-bold font-mono-num text-teal-700 mt-0.5">
                  ${upfrontAmount}
                </div>
              </div>
              <div>
                <div className="text-slate-500">قبل التسليم النهائي ({100 - safeUpfrontPct}%)</div>
                <div className="text-lg font-bold font-mono-num text-slate-900 mt-0.5">
                  ${finalAmount}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2 p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={brief.milestone1Label}
                  onChange={(e) => setBrief({ ...brief, milestone1Label: e.target.value })}
                  className="flex-1 px-2 py-1 bg-white border border-slate-200 rounded text-xs"
                />
                <span className="font-mono-num font-bold text-teal-700 shrink-0">
                  ${milestone1Amt}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={brief.milestone2Label}
                  onChange={(e) => setBrief({ ...brief, milestone2Label: e.target.value })}
                  className="flex-1 px-2 py-1 bg-white border border-slate-200 rounded text-xs"
                />
                <span className="font-mono-num font-bold text-slate-800 shrink-0">
                  ${milestone2Amt}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={brief.milestone3Label}
                  onChange={(e) => setBrief({ ...brief, milestone3Label: e.target.value })}
                  className="flex-1 px-2 py-1 bg-white border border-slate-200 rounded text-xs"
                />
                <span className="font-mono-num font-bold text-slate-800 shrink-0">
                  ${milestone3Amt}
                </span>
              </div>
            </div>
          )}

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2 text-xs text-amber-900 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong className="font-bold">قاعدة حماية الجهد: </strong>
              في المنصات (مثل خمسات ومستقل) يضمن الضمان الوسيط حقك؛ أما في التعامل المباشر فلا تباشري التنفيذ قبل استلام الدفعة الأولى ولا تسلمي الملفات النهائية قبل إتمام الباقي.
            </span>
          </div>
        </div>

        {/* Phase 2: 6-Point Scope Brief Builder */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs font-bold text-teal-700 block">
                المرحلة 2 · وثيقة الاتفاق المختصر (Scope Brief)
              </span>
              <h3 className="text-base font-bold text-slate-900">
                بنود الاتفاق الستة قبل التنفيذ (تمنع الخلاف وتغيّر الطلبات)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("scope_brief", scopeBriefText)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
            >
              {copiedKey === "scope_brief" ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedKey === "scope_brief" ? "تم نسخ الاتفاق" : "نسخ الاتفاق للعميل"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">اسم العميل / النشاط</label>
              <input
                type="text"
                value={brief.clientName}
                onChange={(e) => setBrief({ ...brief, clientName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">الخدمة أو المنتج المتفق عليه</label>
              <input
                type="text"
                value={brief.serviceTitle}
                onChange={(e) => setBrief({ ...brief, serviceTitle: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">1. الهدف والمخرج النهائي</label>
              <input
                type="text"
                value={brief.finalDeliverable}
                onChange={(e) => setBrief({ ...brief, finalDeliverable: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">2. المدخلات المطلوبة من العميل</label>
              <input
                type="text"
                value={brief.clientInputs}
                onChange={(e) => setBrief({ ...brief, clientInputs: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-slate-700 block">3. نطاق العمل المشمول</label>
              <input
                type="text"
                value={brief.includedScope}
                onChange={(e) => setBrief({ ...brief, includedScope: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-slate-700 block">4. خارج النطاق الحالي</label>
              <input
                type="text"
                value={brief.excludedScope}
                onChange={(e) => setBrief({ ...brief, excludedScope: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-slate-700 block">
                5. المدة الزمنية (تُحسب بعد استلام المدخلات والدفعة الأولى)
              </label>
              <input
                type="text"
                value={brief.durationNote}
                onChange={(e) => setBrief({ ...brief, durationNote: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
            {scopeBriefText}
          </pre>
        </div>
      </div>

      {/* Phase 3 & 4: Staging Review + Out-of-Scope Handler + Final Delivery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Phase 3: Staging & Out-of-Scope */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-teal-700 block">
                  المرحلة 3 · المعاينة المبدئية (Staging)
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  رسالة تسليم نسخة المعاينة وتجميع الملاحظات
                </h4>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("staging_msg", stagingMessageText)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer shrink-0"
              >
                {copiedKey === "staging_msg" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "staging_msg" ? "تم النسخ" : "نسخ الرسالة"}
              </button>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-semibold text-slate-700 block">رابط أو مسار المعاينة</label>
              <input
                type="text"
                dir="ltr"
                value={brief.stagingUrl}
                onChange={(e) => setBrief({ ...brief, stagingUrl: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono text-left focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {stagingMessageText}
            </pre>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageSquareWarning className="w-4 h-4 text-amber-700 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-amber-800 block">
                    معالجة التعديلات الإضافية
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">
                    رد مهذب على أي طلب خارج النطاق
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("out_of_scope", outOfScopeReplyText)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer shrink-0"
              >
                {copiedKey === "out_of_scope" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "out_of_scope" ? "تم النسخ" : "نسخ الرد"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="sm:col-span-1 space-y-1">
                <label className="font-semibold text-slate-700 block">الإضافة المطلوبة</label>
                <input
                  type="text"
                  value={brief.extraFeatureName}
                  onChange={(e) => setBrief({ ...brief, extraFeatureName: e.target.value })}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">التكلفة ($)</label>
                <input
                  type="number"
                  min={1}
                  value={brief.extraFeatureCostUsd}
                  onChange={(e) =>
                    setBrief({ ...brief, extraFeatureCostUsd: Math.max(1, Number(e.target.value)) })
                  }
                  className="w-full px-2.5 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">أيام إضافية</label>
                <input
                  type="number"
                  min={1}
                  value={brief.extraFeatureDays}
                  onChange={(e) =>
                    setBrief({ ...brief, extraFeatureDays: Math.max(1, Number(e.target.value)) })
                  }
                  className="w-full px-2.5 py-1.5 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <pre className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-950 whitespace-pre-wrap font-sans leading-relaxed">
              {outOfScopeReplyText}
            </pre>
          </div>
        </div>

        {/* Phase 4: Pre-Delivery Checklist & Final Delivery Handover */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-teal-700" />
                <div>
                  <span className="text-xs font-bold text-teal-700 block">
                    المرحلة 4 · التسليم النهائي والإغلاق
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">
                    فحص الجودة الثلاثي قبل إرسال النسخة النهائية
                  </h4>
                </div>
              </div>
              <span className="font-mono-num text-xs font-bold text-teal-700">
                {deliveryChecks.length}/{PRE_DELIVERY_ITEMS.length}
              </span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {PRE_DELIVERY_ITEMS.map((item) => {
                const checked = deliveryChecks.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePreDeliveryCheck(item.id)}
                    className={`w-full text-right p-3.5 flex items-start gap-2.5 text-xs cursor-pointer ${
                      checked ? "bg-teal-50/50" : "hover:bg-slate-50"
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span className={checked ? "text-slate-500 line-through" : "text-slate-800"}>
                      {item.text}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 text-xs pt-1">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">
                  المخرجات والروابط النهائية المسلمة
                </label>
                <input
                  type="text"
                  value={brief.finalDeliveryLinkOrNote}
                  onChange={(e) =>
                    setBrief({ ...brief, finalDeliveryLinkOrNote: e.target.value })
                  }
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">
                  ملخص الاستخدام (كيفية التعديل والتشغيل)
                </label>
                <input
                  type="text"
                  value={brief.usageGuideNote}
                  onChange={(e) => setBrief({ ...brief, usageGuideNote: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">
                  تذكير حفظ النسخ وتجديد الخدمات الخارجية
                </label>
                <input
                  type="text"
                  value={brief.externalRenewalNote}
                  onChange={(e) => setBrief({ ...brief, externalRenewalNote: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-teal-900 flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5" />
                  رسالة التسليم النهائي الجاهزة
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("final_delivery", finalDeliveryMessageText)}
                  className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
                >
                  {copiedKey === "final_delivery" ? "تم النسخ" : "نسخ رسالة التسليم"}
                </button>
              </div>
              <pre className="text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {finalDeliveryMessageText}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Post-Delivery Client Tracker */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-700">
              <Users className="w-4 h-4" />
              <span>سجل العملاء والخدمات بعد التسليم</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              توثيق كل عميل ومبلغ محصّل وفرصة تطوير مستقبلية (يُحفظ على جهازكِ)
            </h4>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-600 flex items-center gap-1">
              <Handshake className="w-3.5 h-3.5 text-teal-700" />
              العملاء: <strong className="font-mono-num text-slate-900">{clientLog.length}</strong>
            </span>
            <span className="text-slate-600 flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5 text-teal-700" />
              الإجمالي:{" "}
              <strong className="font-mono-num text-teal-700">${totalLoggedRevenue}</strong>
            </span>
          </div>
        </div>

        <form onSubmit={handleAddDeliveredClient} className="grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs">
          <input
            type="text"
            value={logName}
            onChange={(e) => setLogName(e.target.value)}
            placeholder="اسم العميل"
            required
            className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <input
            type="text"
            value={logService}
            onChange={(e) => setLogService(e.target.value)}
            placeholder="الخدمة أو المنتج"
            required
            className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <input
            type="date"
            value={logDate}
            onChange={(e) => setLogDate(e.target.value)}
            className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <input
            type="number"
            min={0}
            step="0.5"
            value={logAmount}
            onChange={(e) => setLogAmount(e.target.value)}
            placeholder="المبلغ ($)"
            className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <input
            type="text"
            value={logNote}
            onChange={(e) => setLogNote(e.target.value)}
            placeholder="ملاحظة / طلب تطوير قادم"
            className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            إضافة للسجل
          </button>
        </form>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-right text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-2.5 px-3 font-semibold">العميل</th>
                <th className="py-2.5 px-3 font-semibold">الخدمة / المنتج</th>
                <th className="py-2.5 px-3 font-semibold">تاريخ التسليم</th>
                <th className="py-2.5 px-3 font-semibold">المبلغ</th>
                <th className="py-2.5 px-3 font-semibold">ملاحظة / فرصة قادمة</th>
                <th className="py-2.5 px-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {clientLog.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-bold text-slate-900">{row.clientName}</td>
                  <td className="py-2.5 px-3 text-slate-700">{row.serviceName}</td>
                  <td className="py-2.5 px-3 font-mono-num text-slate-600 whitespace-nowrap">
                    {row.deliveredDate}
                  </td>
                  <td className="py-2.5 px-3 font-mono-num font-bold text-teal-700 whitespace-nowrap">
                    ${row.amountUsd}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600">{row.followUpNote}</td>
                  <td className="py-2.5 px-2 text-left">
                    <button
                      type="button"
                      onClick={() =>
                        setClientLog((prev) => prev.filter((item) => item.id !== row.id))
                      }
                      aria-label="حذف السجل"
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
