import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Compass,
  Copy,
  LifeBuoy,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Wrench,
} from "lucide-react";

const POSITIONING_STATE_KEY = "saedni_positioning_state_v1";
const POSITIONING_CHECKS_KEY = "saedni_positioning_checks_v1";
const DIAGNOSTIC_STATE_KEY = "saedni_diagnostic_focus_v1";

interface PositioningState {
  targetSegment: string;
  concreteOutcome: string;
  expectedDuration: string;
  mechanismOrOffer: string;
  competitorPain: string;
  diffTimeOurs: string;
  diffCostOurs: string;
  diffClarityOurs: string;
  diffHandoverOurs: string;
}

interface FocusLockState {
  activeProject14d: string;
  lockStartDate: string;
  maintenanceProject: string;
  archivedIdeas: string[];
}

const DEFAULT_POSITIONING: PositioningState = {
  targetSegment: "أصحاب المشاريع والخدمات المستقلة",
  concreteOutcome: "إطلاق واجهة عرض واضحة ومرتبة لاستقبال الطلبات",
  expectedDuration: "5 أيام",
  mechanismOrOffer: "باقة تخصيص متكاملة من 6 بنود واضحة",
  competitorPain: "تكاليف اشتراكات شهرية معقدة أو غموض في الأسعار",
  diffTimeOurs: "مدة محددة بجدول خطوات واضح",
  diffCostOurs: "ملكية واضحة وتكلفة تشغيلية منخفضة",
  diffClarityOurs: "اتفاق مكتوب من 6 بنود يحدد المشمول وخارج النطاق",
  diffHandoverOurs: "تسليم مُختبَر مع شرح عملي لكيفية الاستخدام",
};

const TOUCHPOINT_CHECKS = [
  { id: "tp_bio", text: "تحديث وصف الحساب (Bio) بجملة التموضع أو خلاصتها المباشرة" },
  { id: "tp_hero", text: "تثبيت جملة التموضع في مقدمة صفحة العرض أو ملف الخدمة" },
  { id: "tp_welcome", text: "تضمين نفس زاوية التميز في الرسالة الترحيبية عند التواصل الأول" },
];

const DEFAULT_FOCUS_LOCK: FocusLockState = {
  activeProject14d: "باقة عرض وتخصيص صفحات المشاريع الصغيرة",
  lockStartDate: new Date().toISOString().slice(0, 10),
  maintenanceProject: "ساعة أسبوعية لصيانة السجل المالي والنسخ الاحتياطي",
  archivedIdeas: ["تطوير قالب إضافي للحاسبات (مؤجل لبعد إتمام هدف الـ 14 يوماً)"],
};

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const PositioningAndIdentityStudio: React.FC = () => {
  const [pos, setPos] = useState<PositioningState>(() =>
    loadState<PositioningState>(POSITIONING_STATE_KEY, DEFAULT_POSITIONING)
  );
  const [checks, setChecks] = useState<string[]>(() =>
    loadState<string[]>(POSITIONING_CHECKS_KEY, [])
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(POSITIONING_STATE_KEY, JSON.stringify(pos));
    } catch {
      // ignore
    }
  }, [pos]);

  useEffect(() => {
    try {
      localStorage.setItem(POSITIONING_CHECKS_KEY, JSON.stringify(checks));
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

  const positioningStatement = `نساعد ${pos.targetSegment} على تحقيق ${pos.concreteOutcome} خلال ${pos.expectedDuration} عبر ${pos.mechanismOrOffer}، دون ${pos.competitorPain}.`;

  const comparisonRows = [
    {
      axis: "الوقت",
      traditional: "أسابيع من الانتظار غير الواضح",
      ours: pos.diffTimeOurs,
    },
    {
      axis: "التكلفة المستمرة",
      traditional: "اشتراكات شهرية متراكمة وقيود على الملفات",
      ours: pos.diffCostOurs,
    },
    {
      axis: "الوضوح",
      traditional: "وعود عامة وتعديلات تسبب الخلاف",
      ours: pos.diffClarityOurs,
    },
    {
      axis: "الاستلام والتشغيل",
      traditional: "تسليم ملفات خام غير مفهومة",
      ours: pos.diffHandoverOurs,
    },
  ];

  const comparisonText = comparisonRows
    .map((r) => `- ${r.axis}: ${r.traditional} ⟵ مقابل ${r.ours}`)
    .join("\n");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Phase 1 & 2: Niche Angle + One-Sentence Positioning */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-teal-700 block">
              ثاني عشر · المرحلة 1 و2 (زاوية التخصص + جملة التموضع)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              صياغة التموضع التنافسي للتميز دون حرق الأسعار (30 دقيقة)
            </h3>
            <p className="text-xs text-slate-500">
              إذا كان عرضكِ عاماً «للجميع»، سيقارنكِ العميل بالسعر فقط. خصصي الزاوية لكل حملة.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                1. الفئة المستهدفة الأكثر حاجة للوقت أو الدقة
              </label>
              <input
                type="text"
                value={pos.targetSegment}
                onChange={(e) => setPos({ ...pos, targetSegment: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                2. النتيجة الملموسة (العقبة التي تزيلينها)
              </label>
              <input
                type="text"
                value={pos.concreteOutcome}
                onChange={(e) => setPos({ ...pos, concreteOutcome: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">3. المدة المتوقعة</label>
                <input
                  type="text"
                  value={pos.expectedDuration}
                  onChange={(e) => setPos({ ...pos, expectedDuration: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">4. الآلية أو الباقة</label>
                <input
                  type="text"
                  value={pos.mechanismOrOffer}
                  onChange={(e) => setPos({ ...pos, mechanismOrOffer: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                5. التعقيد أو المشكلة المعتادة عند المنافسين
              </label>
              <input
                type="text"
                value={pos.competitorPain}
                onChange={(e) => setPos({ ...pos, competitorPain: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="p-4 bg-teal-50/70 border border-teal-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-teal-900 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                جملة التموضع الواحدة (احفظيها أعلى ملف العرض)
              </span>
              <button
                type="button"
                onClick={() => handleCopy("pos_stmt", positioningStatement)}
                className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
              >
                {copiedKey === "pos_stmt" ? "تم النسخ" : "نسخ الجملة"}
              </button>
            </div>
            <p className="text-xs text-slate-900 font-medium leading-relaxed">
              «{positioningStatement}»
            </p>
          </div>
        </div>

        {/* Phase 3 & 4: Silent Differentiation Matrix + Touchpoints */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-teal-700 block">
                  المرحلة 3 · جدول المقارنة الهادئة (بدون ذكر منافسين بالاسم)
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  الطريقة التقليدية العشوائية مقابل أسلوبكِ المنظم (4 محاور)
                </h4>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("pos_matrix", comparisonText)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer shrink-0"
              >
                {copiedKey === "pos_matrix" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "pos_matrix" ? "تم النسخ" : "نسخ المقارنة"}
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 px-3 font-semibold">المحور</th>
                    <th className="py-2.5 px-3 font-semibold">الطريقة العشوائية</th>
                    <th className="py-2.5 px-3 font-semibold text-teal-800">طريقتكِ المنظمة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900">الوقت</td>
                    <td className="py-2.5 px-3 text-slate-600">أسابيع من الانتظار غير الواضح</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="text"
                        value={pos.diffTimeOurs}
                        onChange={(e) => setPos({ ...pos, diffTimeOurs: e.target.value })}
                        className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900">التكلفة المستمرة</td>
                    <td className="py-2.5 px-3 text-slate-600">اشتراكات متراكمة وقيود على الملفات</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="text"
                        value={pos.diffCostOurs}
                        onChange={(e) => setPos({ ...pos, diffCostOurs: e.target.value })}
                        className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900">الوضوح</td>
                    <td className="py-2.5 px-3 text-slate-600">وعود عامة وتعديلات تسبب الخلاف</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="text"
                        value={pos.diffClarityOurs}
                        onChange={(e) => setPos({ ...pos, diffClarityOurs: e.target.value })}
                        className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900">الاستلام والتشغيل</td>
                    <td className="py-2.5 px-3 text-slate-600">تسليم ملفات خام غير مفهومة</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="text"
                        value={pos.diffHandoverOurs}
                        onChange={(e) => setPos({ ...pos, diffHandoverOurs: e.target.value })}
                        className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-teal-700 block">
                  المرحلة 4 · توحيد الظهور عبر نقاط التماس
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  تكرار نفس رسالة التموضع في 3 مواضع رئيسية
                </h4>
              </div>
              <span className="font-mono-num text-xs font-bold text-teal-700">
                {checks.length}/{TOUCHPOINT_CHECKS.length}
              </span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {TOUCHPOINT_CHECKS.map((chk) => {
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

export const DiagnosticAndRecoveryStudio: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<"no_leads" | "no_close" | "tech_bug" | "focus">(
    "no_leads"
  );
  const [symptomNoLeads, setSymptomNoLeads] = useState<"views" | "clicks" | "bounce">("views");
  const [symptomNoClose, setSymptomNoClose] = useState<"price" | "long" | "unqualified">("price");
  const [techChecks, setTechChecks] = useState<string[]>([]);

  const [focusLock, setFocusLock] = useState<FocusLockState>(() =>
    loadState<FocusLockState>(DIAGNOSTIC_STATE_KEY, DEFAULT_FOCUS_LOCK)
  );
  const [newIdeaText, setNewIdeaText] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(DIAGNOSTIC_STATE_KEY, JSON.stringify(focusLock));
    } catch {
      // ignore
    }
  }, [focusLock]);

  const handleAddIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdeaText.trim()) return;
    setFocusLock((prev) => ({
      ...prev,
      archivedIdeas: [
        `${newIdeaText.trim()} — تُراجع بعد إتمام هدف الـ 14 يوماً`,
        ...prev.archivedIdeas,
      ],
    }));
    setNewIdeaText("");
  };

  return (
    <div className="space-y-6">
      {/* 4 Diagnostic Cases Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-bold text-teal-700 block">
            ثالث عشر · دليل التشخيص السريع وحل الأعطال الشائعة (Diagnostic &amp; Recovery)
          </span>
          <h3 className="text-base font-bold text-slate-900">
            اختاري الحالة المتعثرة للحصول على إجراء فوري محدد دون تخمين
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          {[
            { id: "no_leads" as const, title: "1. أنشر ولا تصل رسائل أو طلبات" },
            { id: "no_close" as const, title: "2. استفسارات كثيرة بلا صفقات مدفوعة" },
            { id: "tech_bug" as const, title: "3. عطل تقني في موقع أو أداة أو قاعدة" },
            { id: "focus" as const, title: "4. تشتت التركيز وتراكم الأفكار" },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCase(c.id)}
              className={`p-3 text-right rounded-lg border font-bold cursor-pointer transition-colors ${
                selectedCase === c.id
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {/* Case 1 */}
      {selectedCase === "no_leads" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <LifeBuoy className="w-4 h-4 text-teal-700" />
            <span>الحالة 1: عزل السبب من الأرقام (10 دقائق) ثم تعديل نقطة اختناق واحدة</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => setSymptomNoLeads("views")}
              className={`p-3 text-right rounded-lg border cursor-pointer ${
                symptomNoLeads === "views"
                  ? "bg-teal-50 border-teal-700 text-teal-900"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <div className="font-bold">المشاهدات والوصول منخفضان جداً</div>
              <div className="text-[11px] opacity-80 mt-0.5">الناس لا يتوقفون أصلاً للقراءة</div>
            </button>
            <button
              type="button"
              onClick={() => setSymptomNoLeads("clicks")}
              className={`p-3 text-right rounded-lg border cursor-pointer ${
                symptomNoLeads === "clicks"
                  ? "bg-teal-50 border-teal-700 text-teal-900"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <div className="font-bold">مشاهدات جيدة لكن لا ضغطات أو رسائل</div>
              <div className="text-[11px] opacity-80 mt-0.5">القراءة تتم دون انتقال للخطوة التالية</div>
            </button>
            <button
              type="button"
              onClick={() => setSymptomNoLeads("bounce")}
              className={`p-3 text-right rounded-lg border cursor-pointer ${
                symptomNoLeads === "bounce"
                  ? "bg-teal-50 border-teal-700 text-teal-900"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <div className="font-bold">يدخلون الصفحة ثم يخرجون دون تواصل</div>
              <div className="text-[11px] opacity-80 mt-0.5">اختناق داخل واجهة العرض نفسها</div>
            </button>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 space-y-2 leading-relaxed">
            <div className="font-bold text-slate-900">التشخيص والإجراء الفوري (اختبار 5 أيام):</div>
            {symptomNoLeads === "views" ? (
              <p>
                الخلل في <strong>جملة البداية (Hook)</strong> أو توقيت/قناة النشر. بدّلي السطر الأول إلى سؤال مشكلة محددة أو مقارنة واضحة، واختبري نفس العرض لمدة 5 أيام دون تغيير الباقي.
              </p>
            ) : symptomNoLeads === "clicks" ? (
              <p>
                الخلل في <strong>ضعف الـ CTA أو غموض العرض</strong>. استبدلي أي CTA عام مثل «تابعونا» بـ CTA محدد: «أرسل كلمة باقة للحصول على نموذج المعاينة والسعر»، وراقبي النتيجة 5 أيام.
              </p>
            ) : (
              <p>
                الخلل في <strong>واجهة العرض أو السعر غير المبرر أو طول خطوات التواصل</strong>. راجعي أول شاشة على الهاتف، أضيفي جدول «ماذا يشمل السعر»، واختصري التواصل لزر أو كلمة واحدة.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Case 2 */}
      {selectedCase === "no_close" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="text-sm font-bold text-slate-900">
            الحالة 2: مراجعة آخر 10 محادثات (15 دقيقة) وتحديد سطر التوقف
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
            {[
              { id: "price" as const, label: "توقفوا عند ذكر السعر" },
              { id: "long" as const, label: "المحادثة طالت وتفرعت" },
              { id: "unqualified" as const, label: "العملاء غير جادين أصلاً" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSymptomNoClose(item.id)}
                className={`p-3 rounded-lg border font-bold text-right cursor-pointer ${
                  symptomNoClose === item.id
                    ? "bg-teal-50 border-teal-700 text-teal-900"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 leading-relaxed">
            {symptomNoClose === "price"
              ? "أضيفي شرح القيمة وما يشمله السعر قبل ذكر الرقم مباشرة، وقدّمي باقة أساسية محددة النطاق لمن ميزانيته محدودة."
              : symptomNoClose === "long"
              ? "استخدمي أسئلة التأهيل الثلاثة دفعة واحدة من الرد الأول، ثم أرسلي ملخص العرض في 4 أسطر واضحة بدل الدردشة الطويلة."
              : "اذكري السعر الابتدائي أو طبيعة الخدمة بوضوح في المنشور نفسه لتصفية غير المناسبين قبل دخولهم للرسائل."}
          </div>
        </div>
      )}

      {/* Case 3 */}
      {selectedCase === "tech_bug" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Wrench className="w-4 h-4 text-teal-700" />
            <span>الحالة 3: الاحتواء السريع (5 دقائق) وإصلاح العطل التقني بلا خسائر</span>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
            {[
              {
                id: "tb_1",
                text: "نسخ الوضع الحالي احتياطياً أولاً — ممنوع تعديل الملفات الحية مباشرة بدون نسخة احتياطية",
              },
              {
                id: "tb_2",
                text: "فتح أدوات المطور (F12 → Console وNetwork) أو Server Logs لقراءة رسالة الخطأ الفعلية بدل التخمين",
              },
              {
                id: "tb_3",
                text: "مراجعة آخر تغيير عبر سجل التعديلات أو .patch في GitHub لمعرفة السطر الذي تغيّر",
              },
              {
                id: "tb_4",
                text: "إذا طال الإصلاح والمشروع حي: تنفيذ Rollback للنسخة المستقرة مؤقتاً، ثم الإصلاح والاختبار محلياً قبل النشر",
              },
            ].map((step) => {
              const done = techChecks.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() =>
                    setTechChecks((prev) =>
                      prev.includes(step.id) ? prev.filter((x) => x !== step.id) : [...prev, step.id]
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
                    {step.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Case 4: 14-day Focus Lock (1 Active + 1 Maintenance + Archive) */}
      {selectedCase === "focus" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Lock className="w-4 h-4 text-teal-700" />
              <span>الحالة 4: قاعدة «1 نشط + 1 صيانة + الباقي مؤرشف» (لمدة 14 يوماً)</span>
            </div>
            <span className="text-xs font-mono-num text-teal-700 font-bold">
              البداية: {focusLock.lockStartDate}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                1. المشروع/العرض النشط الوحيد (بناء وترويج 14 يوماً):
              </label>
              <input
                type="text"
                value={focusLock.activeProject14d}
                onChange={(e) => setFocusLock({ ...focusLock, activeProject14d: e.target.value })}
                className="w-full px-3 py-2 bg-teal-50/60 border border-teal-200 rounded-lg font-semibold text-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">
                2. مشروع الصيانة الخفيفة (ساعة أسبوعياً للردود والنسخ الاحتياطي):
              </label>
              <input
                type="text"
                value={focusLock.maintenanceProject}
                onChange={(e) =>
                  setFocusLock({ ...focusLock, maintenanceProject: e.target.value })
                }
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              <span>3. سجل الأفكار المؤجلة (01_Notes_And_Ideas):</span>
            </div>
            <form onSubmit={handleAddIdea} className="flex gap-2">
              <input
                type="text"
                value={newIdeaText}
                onChange={(e) => setNewIdeaText(e.target.value)}
                placeholder="أضيفي أي فكرة جديدة تخطر الآن لحفظها دون فتح مسار جديد..."
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 py-2 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                أرشفة الفكرة
              </button>
            </form>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {focusLock.archivedIdeas.map((idea, idx) => (
                <div key={idx} className="p-3 flex items-center justify-between gap-2">
                  <span className="text-slate-700">{idea}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFocusLock((prev) => ({
                        ...prev,
                        archivedIdeas: prev.archivedIdeas.filter((_, i) => i !== idx),
                      }))
                    }
                    aria-label="حذف"
                    className="text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
