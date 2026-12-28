import React, { useEffect, useState } from "react";
import {
  Award,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Gift,
  HeartHandshake,
  Layers,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";

const RETENTION_STATE_KEY = "saedni_retention_state_v1";
const PROOF_BANK_KEY = "saedni_proof_bank_v1";
const SCALING_STATE_KEY = "saedni_scaling_state_v1";
const SCALING_CHECKS_KEY = "saedni_scaling_checks_v1";
const REUSABLE_ASSETS_KEY = "saedni_reusable_assets_v1";

type DeliveryCategory = "website" | "branding" | "tool";

interface RetentionState {
  clientName: string;
  deliveredService: string;
  deliveryDate: string;
  category: DeliveryCategory;
  vipPriceUsd: number;
  referralPerk: string;
}

interface ProofItem {
  id: string;
  clientLabel: string;
  quote: string;
  permissionStatus: "مسموح بالاسم" | "مسموح بدون اسم" | "بانتظار الإذن";
}

interface ScalingState {
  topProfitPath: string;
  drainingPath: string;
  drainingDecision: "رفع السعر بوضوح" | "تقييد النطاق بدقة" | "إيقاف المسار";
  bestAcquisitionChannel: string;
  currentPriceUsd: number;
  increasePct: number;
  priceUpgradeJustification: string;
}

interface ReusableAssetRow {
  id: string;
  category: "رسائل وردود" | "قالب تصميم (PSD/SVG)" | "وحدة برمجية";
  title: string;
  savedLocation: string;
}

const DEFAULT_RETENTION: RetentionState = {
  clientName: "أحمد",
  deliveredService: "صفحة عرض الخدمات والروابط",
  deliveryDate: new Date().toISOString().slice(0, 10),
  category: "website",
  vipPriceUsd: 30,
  referralPerk: "إضافة تعديل/تحديث خفيف مجاني عند إتمام مشروع عبر توصيتكم",
};

const DEFAULT_PROOF_BANK: ProofItem[] = [
  {
    id: "pr_1",
    clientLabel: "صاحب مكتب استشاري",
    quote:
      "كانت بيانات خدماتنا متفرقة بين رسائل متعددة، وبعد استلام الصفحة أصبحت الطلبات تصل واضحة ومنظمة خلال أيام.",
    permissionStatus: "مسموح بدون اسم",
  },
];

const DEFAULT_SCALING: ScalingState = {
  topProfitPath: "باقة تجهيز صفحة عرض جاهزة + ربط التواصل",
  drainingPath: "تصميمات عشوائية مخصصة بدون باقة محددة",
  drainingDecision: "تقييد النطاق بدقة",
  bestAcquisitionChannel: "منشورات حل مشكلة واحدة + التوصيات",
  currentPriceUsd: 55,
  increasePct: 25,
  priceUpgradeJustification: "تسليم أسرع خلال 3 أيام + دليل استخدام مفصل و3 قوالب إضافية",
};

const DEFAULT_ASSETS: ReusableAssetRow[] = [
  {
    id: "ra_1",
    category: "رسائل وردود",
    title: "حزمة الرد الأول + الاتفاق المختصر + رسالة التسليم",
    savedLocation: "منظومة التشغيل / 01_Templates",
  },
  {
    id: "ra_2",
    category: "وحدة برمجية",
    title: "نظام رفع الملفات والتحقق + تصدير CSV/PDF",
    savedLocation: "C:\\WorkVault\\04_Scripts_And_APIs\\modules",
  },
];

const SCALING_CHECKLIST = [
  {
    id: "sc_ready_proof",
    group: "price",
    text: "المرحلة 3: امتلاك 3 نماذج أعمال حقيقية أو تقييمات مكتوبة واضحة قبل رفع السعر",
  },
  {
    id: "sc_ready_demand",
    group: "price",
    text: "المرحلة 3: جدول التنفيذ ممتلئ ومعظم العملاء يوافقون على السعر الحالي دون تردد",
  },
  {
    id: "sc_cont_backup",
    group: "continuity",
    text: "المرحلة 4 (طوارئ): كل مشروع حي يملك نسخة احتياطية حديثة خارج الجهاز الأساسي",
  },
  {
    id: "sc_cont_creds",
    group: "continuity",
    text: "المرحلة 4 (طوارئ): ملف مرجعي محمي يوثق الاستضافة والنطاقات ومواعيد التجديد وخطة الاستعادة",
  },
  {
    id: "sc_cont_hour",
    group: "continuity",
    text: "المرحلة 4 (طوارئ): تخصيص ساعة أسبوعية ثابتة للصيانة والتنظيم والنسخ الاحتياطي",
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

function addDays(isoDate: string, days: number): string {
  const base = new Date(isoDate || Date.now());
  if (Number.isNaN(base.getTime())) return "بعد 5–7 أيام";
  base.setDate(base.getDate() + days);
  return base.toISOString().slice(0, 10);
}

export const RetentionAndReferralsStudio: React.FC = () => {
  const [ret, setRet] = useState<RetentionState>(() =>
    loadJson<RetentionState>(RETENTION_STATE_KEY, DEFAULT_RETENTION)
  );
  const [proofs, setProofs] = useState<ProofItem[]>(() =>
    loadJson<ProofItem[]>(PROOF_BANK_KEY, DEFAULT_PROOF_BANK)
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [newProofClient, setNewProofClient] = useState("");
  const [newProofQuote, setNewProofQuote] = useState("");
  const [newProofPerm, setNewProofPerm] =
    useState<ProofItem["permissionStatus"]>("مسموح بالاسم");

  useEffect(() => {
    try {
      localStorage.setItem(RETENTION_STATE_KEY, JSON.stringify(ret));
    } catch {
      // ignore
    }
  }, [ret]);

  useEffect(() => {
    try {
      localStorage.setItem(PROOF_BANK_KEY, JSON.stringify(proofs));
    } catch {
      // ignore
    }
  }, [proofs]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleAddProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProofClient.trim() || !newProofQuote.trim()) return;
    setProofs((prev) => [
      {
        id: `pr_${Date.now()}`,
        clientLabel: newProofClient.trim(),
        quote: newProofQuote.trim(),
        permissionStatus: newProofPerm,
      },
      ...prev,
    ]);
    setNewProofClient("");
    setNewProofQuote("");
  };

  const checkInDateStart = addDays(ret.deliveryDate, 5);
  const checkInDateEnd = addDays(ret.deliveryDate, 7);

  const checkInMessage = `مرحباً ${ret.clientName}، أتمنى أن يكون كل شيء يعمل بسلاسة لديكم بعد تسليم (${ret.deliveredService}).
هل واجهتكم أي نقطة تحتاج توضيحاً أو مساعدة سريعة في الاستخدام؟`;

  const testimonialPrompt = `يسعدني جداً أن العمل أفادكم! إذا سمح وقتكم بدقيقة واحدة، سيساعدني جداً إجابتكم باختصار على هذه الأسئلة الثلاثة (في سطرين أو ثلاثة):
1. ما المشكلة أو الحاجة التي كانت لديك قبل البدء؟
2. كيف ساعدك العمل أو المنتج الذي استلمته؟
3. هل ترشح التعامل معنا لغيرك؟ ولماذا؟

ملاحظة: لن أنشر أي اقتباس إلا بعد موافقتك الواضحة (بذكرك بالاسم أو بالصفة فقط حسب رغبتك).`;

  const nextStepOfferByCategory: Record<DeliveryCategory, { title: string; benefit: string }> = {
    website: {
      title: "باقة محتوى تعريفي + 5 بطاقات منشورات جاهزة للإعلان عن الموقع",
      benefit: "تساعدكِ على إطلاق الصفحة أمام جمهوركِ فوراً بصورة متناسقة دون تضييع وقت في التصميم",
    },
    branding: {
      title: "بطاقة أعمال رقمية + قوالب سوشيال ميديا موحدة بالهوية الجديدة",
      benefit: "تضمن ظهور كل منشوراتك وروابطكِ بنفس أسلوب الشعار الجديد باحترافية",
    },
    tool: {
      title: "جلسة تخصيص إضافية / ربط بيانات جديدة وتدريب مبسط للفريق",
      benefit: "تختصر وقت تشغيل الأداة وتضاعف استفادة الفريق منها يومياً",
    },
  };

  const activeUpsell = nextStepOfferByCategory[ret.category];
  const upsellMessage = `مرحباً ${ret.clientName}، بما أن (${ret.deliveredService}) أصبح جاهزاً للعمل، الخطوة المكملة الطبيعية الآن هي: ${activeUpsell.title}.
الفائدة المباشرة: ${activeUpsell.benefit}.
السعر الخاص لعملائنا الحاليين: $${Math.max(5, Number(ret.vipPriceUsd) || 0)} فقط — أخبرني إذا رغبت بتجهيزها لك دون أي التزام.`;

  const referralMessage = `سعدتُ جداً بالعمل معكم في (${ret.deliveredService})!
إذا كان لديك زميل أو صاحب مشروع يحتاج نفس الحل، يسعدني جداً أن ترشحنا له.
${ret.referralPerk ? `وميزة خاصة لكم: ${ret.referralPerk}.` : ""}`;

  return (
    <div className="space-y-6">
      {/* Shared Context Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-bold text-teal-700 block">
            عاشراً · نظام الاحتفاظ بالعملاء، التوصيات، والبيع المتكرر (ما بعد التسليم)
          </span>
          <h3 className="text-base font-bold text-slate-900">
            تحويل العميل الواحد إلى تقييم موثق + طلب مكمل + توصية مجانية
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">اسم العميل</label>
            <input
              type="text"
              value={ret.clientName}
              onChange={(e) => setRet({ ...ret, clientName: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="sm:col-span-2 space-y-1">
            <label className="font-semibold text-slate-700 block">الخدمة أو المنتج المُسلّم</label>
            <input
              type="text"
              value={ret.deliveredService}
              onChange={(e) => setRet({ ...ret, deliveredService: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">تاريخ التسليم</label>
            <input
              type="date"
              value={ret.deliveryDate}
              onChange={(e) => setRet({ ...ret, deliveryDate: e.target.value })}
              className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">سعر الخطوة المكملة ($)</label>
            <input
              type="number"
              min={5}
              value={ret.vipPriceUsd}
              onChange={(e) => setRet({ ...ret, vipPriceUsd: Math.max(1, Number(e.target.value)) })}
              className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* 4 Phases Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Phase 1: 5-7 day check-in */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-teal-700 block">
                المرحلة 1 · تذكير المتابعة: <span className="font-mono-num">{checkInDateStart}</span> إلى{" "}
                <span className="font-mono-num">{checkInDateEnd}</span>
              </span>
              <h4 className="text-sm font-bold text-slate-900">
                رسالة الاطمئنان بعد التسليم بـ 5–7 أيام (غير بيعية)
              </h4>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("ret_checkin", checkInMessage)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer shrink-0"
            >
              {copiedKey === "ret_checkin" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === "ret_checkin" ? "تم النسخ" : "نسخ"}
            </button>
          </div>
          <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
            {checkInMessage}
          </pre>
        </div>

        {/* Phase 2: 3-Question Testimonial */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-teal-700 block">المرحلة 2 · عند الرد الإيجابي</span>
              <h4 className="text-sm font-bold text-slate-900">
                طلب الشهادة المكتوبة بـ 3 أسئلة قصيرة (مع الاستئذان)
              </h4>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("ret_testi", testimonialPrompt)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer shrink-0"
            >
              {copiedKey === "ret_testi" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === "ret_testi" ? "تم النسخ" : "نسخ"}
            </button>
          </div>
          <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
            {testimonialPrompt}
          </pre>
        </div>

        {/* Phase 3: Natural Next-Step Upsell */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-teal-700 block">المرحلة 3 · البيع المتكرر</span>
              <h4 className="text-sm font-bold text-slate-900">
                تقديم «الخطوة المكملة الطبيعية» (3 أسطر دون ضغط)
              </h4>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("ret_upsell", upsellMessage)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
            >
              {copiedKey === "ret_upsell" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === "ret_upsell" ? "تم النسخ" : "نسخ الاقتراح"}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {[
              { id: "website" as const, label: "استلم موقع / صفحة" },
              { id: "branding" as const, label: "استلم هوية / شعار" },
              { id: "tool" as const, label: "استلم أداة / حاسبة" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setRet({ ...ret, category: cat.id })}
                className={`py-1.5 px-2 rounded-lg border font-semibold cursor-pointer ${
                  ret.category === cat.id
                    ? "bg-teal-50 border-teal-700 text-teal-900"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <pre className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
            {upsellMessage}
          </pre>
        </div>

        {/* Phase 4: Referral Loop */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-teal-700 shrink-0" />
              <div>
                <span className="text-xs font-bold text-teal-700 block">المرحلة 4 · التوصيات</span>
                <h4 className="text-sm font-bold text-slate-900">رسالة حلقة التوصية (Referral Loop)</h4>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("ret_ref", referralMessage)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer shrink-0"
            >
              {copiedKey === "ret_ref" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === "ret_ref" ? "تم النسخ" : "نسخ"}
            </button>
          </div>
          <input
            type="text"
            value={ret.referralPerk}
            onChange={(e) => setRet({ ...ret, referralPerk: e.target.value })}
            placeholder="ميزة التوصية للطرفين (اختياري)"
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg"
          />
          <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
            {referralMessage}
          </pre>
        </div>
      </div>

      {/* Proof / Testimonial Vault */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Award className="w-4 h-4 text-teal-700" />
          <span>مجلد الإثباتات والتقييمات الموثقة (Proof Bank)</span>
        </div>

        <form onSubmit={handleAddProof} className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
          <input
            type="text"
            value={newProofClient}
            onChange={(e) => setNewProofClient(e.target.value)}
            placeholder="الاسم أو الصفة (مثلاً: مديرة متجر)"
            required
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            value={newProofQuote}
            onChange={(e) => setNewProofQuote(e.target.value)}
            placeholder="نص الشهادة أو الاقتباس الموثق"
            required
            className="sm:col-span-2 px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
          />
          <select
            value={newProofPerm}
            onChange={(e) => setNewProofPerm(e.target.value as ProofItem["permissionStatus"])}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
          >
            <option value="مسموح بالاسم">مسموح بالاسم</option>
            <option value="مسموح بدون اسم">مسموح بدون اسم</option>
            <option value="بانتظار الإذن">بانتظار الإذن</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            حفظ في الإثباتات
          </button>
        </form>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
          {proofs.map((item) => (
            <div key={item.id} className="p-3.5 flex items-start justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{item.clientLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-teal-700">{item.permissionStatus}</span>
                </div>
                <p className="text-slate-700 leading-relaxed">«{item.quote}»</p>
              </div>
              <button
                type="button"
                onClick={() => setProofs((prev) => prev.filter((x) => x.id !== item.id))}
                aria-label="حذف التقييم"
                className="text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ScalingAndAutomationStudio: React.FC = () => {
  const [scale, setScale] = useState<ScalingState>(() =>
    loadJson<ScalingState>(SCALING_STATE_KEY, DEFAULT_SCALING)
  );
  const [checks, setChecks] = useState<string[]>(() =>
    loadJson<string[]>(SCALING_CHECKS_KEY, [])
  );
  const [assets, setAssets] = useState<ReusableAssetRow[]>(() =>
    loadJson<ReusableAssetRow[]>(REUSABLE_ASSETS_KEY, DEFAULT_ASSETS)
  );

  const [newAssetCat, setNewAssetCat] =
    useState<ReusableAssetRow["category"]>("رسائل وردود");
  const [newAssetTitle, setNewAssetTitle] = useState("");
  const [newAssetLoc, setNewAssetLoc] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(SCALING_STATE_KEY, JSON.stringify(scale));
    } catch {
      // ignore
    }
  }, [scale]);

  useEffect(() => {
    try {
      localStorage.setItem(SCALING_CHECKS_KEY, JSON.stringify(checks));
    } catch {
      // ignore
    }
  }, [checks]);

  useEffect(() => {
    try {
      localStorage.setItem(REUSABLE_ASSETS_KEY, JSON.stringify(assets));
    } catch {
      // ignore
    }
  }, [assets]);

  const toggleCheck = (id: string) => {
    setChecks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssetTitle.trim()) return;
    setAssets((prev) => [
      {
        id: `ra_${Date.now()}`,
        category: newAssetCat,
        title: newAssetTitle.trim(),
        savedLocation: newAssetLoc.trim() || "مجلد القوالب والوحدات",
      },
      ...prev,
    ]);
    setNewAssetTitle("");
    setNewAssetLoc("");
  };

  const basePrice = Math.max(5, Number(scale.currentPriceUsd) || 0);
  const pct = Math.min(50, Math.max(10, Number(scale.increasePct) || 25));
  const newPriceUsd = Math.round(basePrice * (1 + pct / 100));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Phase 1: 80/20 Monthly Review */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-teal-700 block">
              حادي عشر · المرحلة 1 (30 دقيقة كل شهر)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              مراجعة الأرقام وتحديد قاعدة «80 / 20» من Finance_Log
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                1. أعلى خدمة/منتج ربحاً صافياً مقابل أقل وقت وجهد (للتركيز والتطوير):
              </label>
              <input
                type="text"
                value={scale.topProfitPath}
                onChange={(e) => setScale({ ...scale, topProfitPath: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-slate-700 block">
                  2. الخدمة/الطلب المرهق ضعيف العائد:
                </label>
                <input
                  type="text"
                  value={scale.drainingPath}
                  onChange={(e) => setScale({ ...scale, drainingPath: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">القرار التنفيذي</label>
                <select
                  value={scale.drainingDecision}
                  onChange={(e) =>
                    setScale({
                      ...scale,
                      drainingDecision: e.target.value as ScalingState["drainingDecision"],
                    })
                  }
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
                >
                  <option value="رفع السعر بوضوح">رفع السعر بوضوح</option>
                  <option value="تقييد النطاق بدقة">تقييد النطاق بدقة</option>
                  <option value="إيقاف المسار">إيقاف المسار</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                3. القناة التي جلبت العملاء الفعليين (لمضاعفة الجهد فيها):
              </label>
              <input
                type="text"
                value={scale.bestAcquisitionChannel}
                onChange={(e) => setScale({ ...scale, bestAcquisitionChannel: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Phase 3: Price Raise Calculator */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <TrendingUp className="w-4 h-4 text-teal-700" />
            <span>المرحلة 3 · متى وكيف ترفعين الأسعار بثقة؟ (+20% إلى +30%)</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">السعر الحالي ($)</label>
              <input
                type="number"
                min={5}
                value={scale.currentPriceUsd}
                onChange={(e) =>
                  setScale({ ...scale, currentPriceUsd: Math.max(5, Number(e.target.value)) })
                }
                className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">نسبة الزيادة (%)</label>
              <select
                value={scale.increasePct}
                onChange={(e) => setScale({ ...scale, increasePct: Number(e.target.value) })}
                className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
              >
                <option value={20}>+20%</option>
                <option value={25}>+25%</option>
                <option value={30}>+30%</option>
              </select>
            </div>
            <div className="p-2.5 bg-teal-50 border border-teal-200 rounded-lg">
              <div className="text-[11px] text-teal-800">السعر للعملاء الجدد</div>
              <div className="text-lg font-bold font-mono-num text-teal-900">${newPriceUsd}</div>
            </div>
          </div>

          <div className="space-y-1 text-xs">
            <label className="font-semibold text-slate-700 block">
              التحسين الملموس المرافق لرفع السعر (أول 5 عروض جديدة):
            </label>
            <input
              type="text"
              value={scale.priceUpgradeJustification}
              onChange={(e) => setScale({ ...scale, priceUpgradeJustification: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2 text-xs text-amber-950 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              طبّقي السعر الجديد (<span className="font-mono-num font-bold">${newPriceUsd}</span>) على العملاء الجدد فقط مع الالتزام بالاتفاقات القائمة، وراقبي أول 5 عروض.
            </span>
          </div>
        </div>
      </div>

      {/* Phase 2 & 4: Reusable Assets Tracker + Continuity Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-700">
              <Layers className="w-4 h-4" />
              <span>المرحلة 2 · قاعدة التكرار &gt; 3 مرات</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              الأصول الجاهزة والقوالب القابلة لإعادة الاستخدام (Productize &amp; Template)
            </h4>
          </div>

          <form onSubmit={handleAddAsset} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
            <select
              value={newAssetCat}
              onChange={(e) => setNewAssetCat(e.target.value as ReusableAssetRow["category"])}
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            >
              <option value="رسائل وردود">رسائل وردود</option>
              <option value="قالب تصميم (PSD/SVG)">قالب تصميم (PSD/SVG)</option>
              <option value="وحدة برمجية">وحدة برمجية</option>
            </select>
            <input
              type="text"
              value={newAssetTitle}
              onChange={(e) => setNewAssetTitle(e.target.value)}
              placeholder="اسم القالب أو الوحدة الجاهزة"
              required
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={newAssetLoc}
              onChange={(e) => setNewAssetLoc(e.target.value)}
              placeholder="مكان الحفظ أو المجلد"
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              حفظ كأصل
            </button>
          </form>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
            {assets.map((asset) => (
              <div key={asset.id} className="p-3 flex items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-900">{asset.title}</div>
                  <div className="text-[11px] text-slate-500">
                    <span className="text-teal-700 font-semibold">{asset.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono" dir="ltr">
                      {asset.savedLocation}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAssets((prev) => prev.filter((x) => x.id !== asset.id))}
                  aria-label="حذف الأصل"
                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Phase 3 & 4 Checklist */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <HeartHandshake className="w-4 h-4 text-teal-700" />
              <span>مؤشرات رفع السعر + خطة الطوارئ والاستمرارية</span>
            </div>
            <span className="font-mono-num text-xs font-bold text-teal-700">
              {checks.length}/{SCALING_CHECKLIST.length}
            </span>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
            {SCALING_CHECKLIST.map((item) => {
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

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <span>
              حافظي على ساعة أسبوعية ثابتة للصيانة والنسخ الاحتياطي حتى لا تتراكم الأعطال الصغيرة وتتحول لأزمة.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
