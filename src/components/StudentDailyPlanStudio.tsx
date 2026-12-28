import React, { useEffect, useMemo, useState } from "react";
import {
  Calculator,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  GraduationCap,
  RotateCcw,
  Sparkles,
} from "lucide-react";

const STUDENT_EXPENSES_KEY = "saedni_student_daily_budget_v1";
const STUDENT_TRACK_CHECKS_KEY = "saedni_student_track_checks_v1";

interface StudentDailyTrack {
  id: string;
  order: number;
  title: string;
  platforms: string;
  howToEarnDaily: string;
  aiAndHelperTools: Array<{
    tool: string;
    usage: string;
  }>;
  typicalTaskValueUsd: number;
}

interface BudgetRow {
  id: string;
  label: string;
  dailyUsd: number;
  note: string;
}

const DEFAULT_BUDGET_ROWS: BudgetRow[] = [
  {
    id: "transport",
    label: "مواصلات / تنقل",
    dailyUsd: 2.5,
    note: "يختلف حسب المسافة والجامعة",
  },
  {
    id: "food",
    label: "طعام ومشروبات خفيفة",
    dailyUsd: 3.5,
    note: "وجبة بسيطة أو قهوة وسناك",
  },
  {
    id: "supplies",
    label: "طباعة وقرطاسية واحتياجات",
    dailyUsd: 1.0,
    note: "مخصص تراكمي للأوراق والملفات",
  },
];

const STUDENT_DAILY_TRACKS: StudentDailyTrack[] = [
  {
    id: "st_micro",
    order: 1,
    title: "خدمات مصغرة سريعة (تنظيف جداول، تفريغ صوتي، أو تلخيص/تنسيق ملفات)",
    platforms: "خمسات (khamsat.com) · Fiverr (fiverr.com) · Upwork (upwork.com) · مستقل (mostaql.com)",
    howToEarnDaily:
      "خدمة واحدة بسيطة بسعر 5$ إلى 15$ (مثل: تفريغ تسجيل قصير، تنسيق ملف Word أو Excel أو عرض تقديمي، أو تجميع قائمة بيانات منظمة). إنجاز طلب أو طلبين كل بضعة أيام يغطي المصاريف اليومية بوضوح.",
    aiAndHelperTools: [
      {
        tool: "Google Sheets / Excel",
        usage: "لتنظيف القوائم وإزالة التكرار (TRIM وRemove Duplicates) وتنسيق الأعمدة بسرعة.",
      },
      {
        tool: "Gemini",
        usage: "لصياغة وصف الخدمة، ترتيب العناوين، وتلخيص النقاط الطويلة في مسودة منظمة قبل مراجعتها يدوياً.",
      },
    ],
    typicalTaskValueUsd: 10,
  },
  {
    id: "st_ux",
    order: 2,
    title: "اختبار تجربة المستخدم والملاحظات والبحوث القصيرة",
    platforms: "UserTesting (usertesting.com) · Trymata (trymata.com) · Prolific (prolific.com) · UserCrowd (usercrowd.com)",
    howToEarnDaily:
      "اختبارات قصيرة لتجربة مواقع أو تطبيقات (تسجيل الشاشة والصوت أثناء الاستخدام) أو دراسات قصيرة؛ لا تأتي كل يوم بنفس الوتيرة، لكن إتمام عدة اختبارات خلال الأسبوع يرفع المتوسط اليومي في الأيام النشطة.",
    aiAndHelperTools: [
      {
        tool: "Google PageSpeed Insights (pagespeed.web.dev) وأدوات المطور (F12)",
        usage: "لاكتشاف بطء الصفحة أو كسر التصميم على شاشة الهاتف بسرعة.",
      },
      {
        tool: "Gemini",
        usage: "لترتيب ملاحظاتك المكتوبة إلى نقاط واضحة (أخطاء، صعوبات واجهة، مقترحات تحسين).",
      },
    ],
    typicalTaskValueUsd: 10,
  },
  {
    id: "st_data",
    order: 3,
    title: "مهام تصنيف البيانات، مراجعة النصوص، وتقييم المخرجات",
    platforms: "Clickworker (clickworker.com) · Toloka (toloka.ai) · Outlier (outlier.ai) · OneForma (oneforma.com)",
    howToEarnDaily:
      "تنفيذ دفعات من المهام الصغيرة (تصنيف نصوص، مقارنة إجابتين، تفريغ قصير، أو مراجعة لغوية) بعد اجتياز اختبارات التأهيل. النجاح هنا يعتمد على قراءة التعليمات بدقة لتجنب رفض المهام.",
    aiAndHelperTools: [
      {
        tool: "Gemini",
        usage: "لمقارنة صياغتين أو تلخيص قاعدة طويلة في تعليمات المهمة، مع التزامك التام بشروط المنصة وتدقيقك النهائي.",
      },
      {
        tool: "معجم المعاني (almaany.com)",
        usage: "للتحقق السريع من دقة الكلمات العربية.",
      },
    ],
    typicalTaskValueUsd: 7,
  },
  {
    id: "st_design",
    order: 4,
    title: "تصميم منشورات سوشيال ميديا أو قوالب دراسية/تنظيمية بسيطة",
    platforms: "خمسات (khamsat.com) · Fiverr (fiverr.com) · Payhip (payhip.com) · Gumroad (gumroad.com)",
    howToEarnDaily:
      "بيع باقة منشورات بسيطة لأصحاب مشاريع/صفحات صغيرة أو بيع ملف تنظيمي/دراسي جاهز (جدول مهام، ملخص مادة، أو قالب عرض) بسعر 5$–10$ للمنتج أو الباقة.",
    aiAndHelperTools: [
      {
        tool: "Photopea (photopea.com) وInkscape (inkscape.org)",
        usage: "لتصميم المنشورات والملفات وتصديرها بجودة واضحة دون اشتراكات مدفوعة.",
      },
      {
        tool: "Gemini",
        usage: "لاقتراح عناوين ونصوص قصيرة ومرتبة للمنشورات أو وصف المنتج.",
      },
    ],
    typicalTaskValueUsd: 8,
  },
  {
    id: "st_tutoring",
    order: 5,
    title: "دروس خصوصية أو مساعدة في فهم مادة دراسية / لغة عربية",
    platforms: "Preply (preply.com) · iTalki (italki.com) · Superprof (superprof.com) · طلاب الجامعات والمدارس",
    howToEarnDaily:
      "تقديم جلسة شرح أو محادثة أو مراجعة لمدة ساعة أو نصف ساعة بمقابل مناسب للبداية، ثم زيادته تدريجياً مع الخبرة والتقييمات.",
    aiAndHelperTools: [
      {
        tool: "Gemini",
        usage: "لتوليد تمارين وأسئلة تدريبية إضافية بنفس مستوى الطالب.",
      },
      {
        tool: "Google Docs / Slides",
        usage: "لمشاركة الشرح والتمارين بوضوح أثناء الحصة.",
      },
    ],
    typicalTaskValueUsd: 9,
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

export const StudentDailyPlanStudio: React.FC = () => {
  const [budgetRows, setBudgetRows] = useState<BudgetRow[]>(() =>
    loadJson<BudgetRow[]>(STUDENT_EXPENSES_KEY, DEFAULT_BUDGET_ROWS)
  );
  const [daysPerMonth, setDaysPerMonth] = useState<number>(30);
  const [checkedTracks, setCheckedTracks] = useState<string[]>(() =>
    loadJson<string[]>(STUDENT_TRACK_CHECKS_KEY, [])
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STUDENT_EXPENSES_KEY, JSON.stringify(budgetRows));
    } catch {
      // ignore
    }
  }, [budgetRows]);

  useEffect(() => {
    try {
      localStorage.setItem(STUDENT_TRACK_CHECKS_KEY, JSON.stringify(checkedTracks));
    } catch {
      // ignore
    }
  }, [checkedTracks]);

  const totals = useMemo(() => {
    const dailyTotal = budgetRows.reduce((acc, row) => acc + (Number(row.dailyUsd) || 0), 0);
    const monthlyTotal = dailyTotal * daysPerMonth;
    const weeklyTarget = dailyTotal * 7;
    return {
      dailyTotal: Math.round(dailyTotal * 100) / 100,
      monthlyTotal: Math.round(monthlyTotal * 100) / 100,
      weeklyTarget: Math.round(weeklyTarget * 100) / 100,
    };
  }, [budgetRows, daysPerMonth]);

  const handleBudgetChange = (id: string, value: string) => {
    const num = Math.max(0, Number(value) || 0);
    setBudgetRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, dailyUsd: num } : row))
    );
  };

  const handleResetBudget = () => {
    setBudgetRows(DEFAULT_BUDGET_ROWS);
    setDaysPerMonth(30);
  };

  const toggleTrackCheck = (id: string) => {
    setCheckedTracks((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCopySummary = async () => {
    const lines = [
      `خطة مصاريف الطالب اليومية والهدف المطلوب (${daysPerMonth} يوماً):`,
      ...budgetRows.map(
        (r) =>
          `- ${r.label}: $${r.dailyUsd.toFixed(2)} يومياً ($${(r.dailyUsd * daysPerMonth).toFixed(2)} شهرياً) — ${r.note}`
      ),
      `الإجمالي اليومي المستهدف: $${totals.dailyTotal.toFixed(2)} | الشهري: $${totals.monthlyTotal.toFixed(2)} | الأسبوعي: $${totals.weeklyTarget.toFixed(2)}`,
      `الهدف العملي: ${Math.ceil(totals.weeklyTarget / 7)} مهام أو طلبات بمتوسط 7$ أسبوعياً تغطي المصاريف بالكامل.`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopiedId("budget_summary");
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
              <GraduationCap className="w-4 h-4" />
              <span>خطة مصاريف الطالب اليومية (5$ – 10$ يومياً)</span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900">
              تغطية المصاريف الجامعية اليومية بـ 5 مسارات مرنة وحاسبة الميزانية
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              مسارات خفيفة تناسب وقت الطالب بين المحاضرات بدون رأس مال، مع حساب دقيق لعدد المهام المطلوبة أسبوعياً لتغطية المواصلات والطعام والقرطاسية.
            </p>
          </div>
          <div className="bg-teal-50 border border-teal-200 rounded-lg px-4 py-3 shrink-0 text-xs space-y-0.5">
            <div className="text-teal-800 font-medium">الهدف اليومي / الشهري الحالي</div>
            <div className="text-base font-bold font-mono-num text-teal-900">
              ${totals.dailyTotal.toFixed(2)}/يوم · ${totals.monthlyTotal.toFixed(2)}/شهر
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Student Daily Expense Table & Target Breakdown */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-teal-700" />
            <div>
              <h4 className="text-base font-bold text-slate-900">
                خطة مصاريف طالب الجامعة اليومية (مثال توضيحي بـ 7$ يومياً = ~210$ شهرياً)
              </h4>
              <p className="text-xs text-slate-500">
                عدّلي أرقام المصاريف اليومية حسب وضعكِ لحساب الهدف الأسبوعي والشهري تلقائياً.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === "budget_summary" ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  تم نسخ الميزانية
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  نسخ الجدول
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleResetBudget}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              استعادة مثال 7$
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-right text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-3 px-4 font-semibold">البند اليومي</th>
                <th className="py-3 px-4 font-semibold">التقدير اليومي ($)</th>
                <th className="py-3 px-4 font-semibold">التقدير الشهري ({daysPerMonth} يوماً)</th>
                <th className="py-3 px-4 font-semibold">ملاحظة عملية</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {budgetRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{row.label}</td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      value={row.dailyUsd}
                      onChange={(e) => handleBudgetChange(row.id, e.target.value)}
                      className="w-24 px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-md font-mono-num font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </td>
                  <td className="py-3 px-4 font-mono-num font-bold text-slate-800">
                    ${(row.dailyUsd * daysPerMonth).toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{row.note}</td>
                </tr>
              ))}
              <tr className="bg-teal-50/60 font-bold">
                <td className="py-3.5 px-4 text-slate-900">الإجمالي اليومي المستهدف</td>
                <td className="py-3.5 px-4 font-mono-num text-teal-800 text-sm">
                  ${totals.dailyTotal.toFixed(2)}
                </td>
                <td className="py-3.5 px-4 font-mono-num text-teal-800 text-sm">
                  ${totals.monthlyTotal.toFixed(2)}
                </td>
                <td className="py-3.5 px-4 text-teal-900">
                  يتحقق بمتوسط طلب صغير أو مهام يومية (هدف أسبوعي: ${totals.weeklyTarget.toFixed(2)})
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Weekly Order Equivalents */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-lg text-xs">
          <div>
            <span className="text-slate-500 block">لتغطية الأسبوع (${totals.weeklyTarget.toFixed(2)}) بخدمات 5$:</span>
            <span className="font-mono-num font-bold text-slate-900 text-sm">
              {Math.ceil(totals.weeklyTarget / 5)} خدمات صغيرة / أسبوع
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">لتغطية الأسبوع بجلسات/اختبارات 10$:</span>
            <span className="font-mono-num font-bold text-teal-700 text-sm">
              {Math.ceil(totals.weeklyTarget / 10)} اختبارات أو جلسات / أسبوع
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">لتغطية الأسبوع بمنتجات 7$:</span>
            <span className="font-mono-num font-bold text-slate-900 text-sm">
              {Math.ceil(totals.weeklyTarget / 7)} مبيعات أو مهام / أسبوع
            </span>
          </div>
        </div>
      </div>

      {/* 5 Student Daily $5-$10 Tracks */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-base font-bold text-slate-900">
            أفضل 5 مسارات لتحقيق 5$–10$ يومياً للطالب (مع أدوات AI المساندة)
          </h4>
          <span className="text-xs font-mono-num text-slate-500">
            المختارة للتجربة: {checkedTracks.length} / {STUDENT_DAILY_TRACKS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {STUDENT_DAILY_TRACKS.map((track) => {
            const isChosen = checkedTracks.includes(track.id);
            const ordersNeededWeek = Math.ceil(totals.weeklyTarget / track.typicalTaskValueUsd);
            return (
              <div
                key={track.id}
                className={`bg-white border rounded-xl p-6 space-y-4 transition-colors ${
                  isChosen ? "border-teal-600 bg-teal-50/20" : "border-slate-200"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-mono-num font-bold text-teal-700">
                      مسار 0{track.order} · يكفيك ~{ordersNeededWeek} مهام/طلبات أسبوعياً
                    </div>
                    <h5 className="text-sm font-bold text-slate-900 leading-snug">
                      {track.title}
                    </h5>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTrackCheck(track.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                      isChosen
                        ? "bg-teal-700 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {isChosen ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        في خطتي
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" />
                        اختيار المسار
                      </>
                    )}
                  </button>
                </div>

                <div className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-bold text-slate-800">المواقع: </span>
                  {track.platforms}
                </div>

                <div className="p-3.5 bg-slate-50 rounded-lg space-y-1">
                  <div className="text-xs font-bold text-slate-900">
                    كيف يحقق الطالب 5$–10$ يومياً؟
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{track.howToEarnDaily}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>أدوات AI ومواقع مساندة:</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {track.aiAndHelperTools.map((helper, i) => (
                      <li key={i} className="leading-relaxed">
                        <span className="font-bold text-slate-900">{helper.tool}: </span>
                        {helper.usage}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
