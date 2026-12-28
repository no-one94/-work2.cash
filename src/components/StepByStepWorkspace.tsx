import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Copy,
  Check,
  ExternalLink,
  HelpCircle,
  Lock,
  Pause,
  Play,
  PlusCircle,
  RotateCcw,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Timer,
} from "lucide-react";
import type { EarningEntry, StoredPlan, StoredStep } from "../types/plan";

interface StepByStepWorkspaceProps {
  plan: StoredPlan;
  steps: StoredStep[];
  earnings: EarningEntry[];
  activeDay: number;
  onSelectDay: (day: number) => void;
  onToggleStep: (step: StoredStep) => void;
  onAskCoachAboutStep: (step: StoredStep) => void;
  onQuickLogEarning: (platformName: string, dayNumber: number, suggestedAmount: number) => void;
  onCompletePlan: () => void;
  isUpdatingStepId: string | null;
}

const DAY_LABELS: Record<number, { title: string; subtitle: string }> = {
  1: { title: "اليوم الأول", subtitle: "التأسيس وأول مهام سريعة" },
  2: { title: "اليوم الثاني", subtitle: "التكثيف وتنفيذ الطلبات" },
  3: { title: "اليوم الثالث", subtitle: "التسليم والإغلاق والسحب" },
};

export const StepByStepWorkspace: React.FC<StepByStepWorkspaceProps> = ({
  plan,
  steps,
  earnings,
  activeDay,
  onSelectDay,
  onToggleStep,
  onAskCoachAboutStep,
  onQuickLogEarning,
  onCompletePlan,
  isUpdatingStepId,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedTemplates, setExpandedTemplates] = useState<Record<string, boolean>>({});
  const [focusOpen, setFocusOpen] = useState(false);
  const [focusPresetMin, setFocusPresetMin] = useState<number>(25);
  const [focusSecondsLeft, setFocusSecondsLeft] = useState<number>(25 * 60);
  const [focusRunning, setFocusRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!focusRunning) return;
    const timer = setInterval(() => {
      setFocusSecondsLeft((prev) => {
        if (prev <= 1) {
          setFocusRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [focusRunning]);

  const selectFocusPreset = (minutes: number) => {
    setFocusRunning(false);
    setFocusPresetMin(minutes);
    setFocusSecondsLeft(minutes * 60);
  };

  const formattedFocusClock = `${String(Math.floor(focusSecondsLeft / 60)).padStart(2, "0")}:${String(
    focusSecondsLeft % 60
  ).padStart(2, "0")}`;

  const totalEarned = earnings
    .filter((e) => e.entryType === "earning")
    .reduce((sum, e) => sum + e.amountUsd, 0);
  const totalCapitalSpent = earnings
    .filter((e) => e.entryType === "capital")
    .reduce((sum, e) => sum + e.amountUsd, 0);

  const remainingUsd = Math.max(0, Math.round((plan.targetAmount - totalEarned) * 100) / 100);
  const progressPct = Math.min(100, Math.round((totalEarned / Math.max(1, plan.targetAmount)) * 100));

  const completedStepsCount = steps.filter((s) => s.completed).length;
  const totalStepsCount = steps.length;

  const daySteps = steps.filter((s) => s.dayNumber === activeDay);
  const dayExpectedSum = daySteps.reduce((sum, s) => sum + s.expectedEarningUsd, 0);

  const handleCopyTemplate = async (stepId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(stepId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const toggleTemplate = (stepId: string) => {
    setExpandedTemplates((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  return (
    <div className="space-y-6">
      {/* Plan Header & Live Financial Progress */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{plan.expenseLabel}</span>
              <span aria-hidden="true">·</span>
              <span>رأس المال المسموح: ${plan.capitalBudget}</span>
              <span aria-hidden="true">·</span>
              <span>السحب: {plan.payoutMethod}</span>
              <span aria-hidden="true">·</span>
              <span className={plan.status === "completed" ? "text-emerald-700 font-semibold" : "text-teal-700 font-semibold"}>
                {plan.status === "completed" ? "خطة منجزة ومغلقة" : "خطة نشطة"}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">{plan.planTitle}</h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{plan.summary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setFocusOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                focusOpen || focusRunning
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100"
              }`}
            >
              <Timer className="w-4 h-4" />
              {focusRunning ? `التركيز: ${formattedFocusClock}` : "وضع التركيز"}
            </button>
            <button
              type="button"
              onClick={() => onQuickLogEarning(daySteps[0]?.platformName || "خمسات", activeDay, 10)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-teal-700 text-white text-xs md:text-sm font-semibold rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              سجّل ربحاً الآن
            </button>
            {plan.status === "active" && (
              <button
                type="button"
                onClick={onCompletePlan}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-300 text-slate-700 text-xs md:text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                إنهاء الخطة
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Focus Mode Timer (Pomodoro) */}
        {focusOpen && (
          <div className="p-4 bg-slate-900 text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold font-mono-num text-teal-300 tracking-wider">
                {formattedFocusClock}
              </div>
              <div className="text-xs text-slate-300 space-y-0.5">
                <div className="font-bold text-white">وضع التركيز العميق (بدون تشتيت)</div>
                <div>
                  {focusSecondsLeft === 0
                    ? "انتهت الجلسة! خذ استراحة 5 دقائق ثم حدّث خطوتك."
                    : "اختر مدة الجلسة ونفذ خطوة واحدة فقط حتى يرن المؤقت."}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {[15, 25, 45].map((min) => (
                <button
                  key={min}
                  type="button"
                  onClick={() => selectFocusPreset(min)}
                  className={`px-2.5 py-1 text-xs font-mono-num font-semibold rounded-md cursor-pointer ${
                    focusPresetMin === min
                      ? "bg-teal-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {min}د
                </button>
              ))}
              <button
                type="button"
                onClick={() => setFocusRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-md cursor-pointer"
              >
                {focusRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {focusRunning ? "إيقاف" : "ابدأ"}
              </button>
              <button
                type="button"
                onClick={() => selectFocusPreset(focusPresetMin)}
                aria-label="إعادة ضبط المؤقت"
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* 4-column Tabular Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
          <div>
            <div className="text-xs text-slate-500">المبلغ المطلوب</div>
            <div className="text-2xl font-bold text-slate-900 font-mono-num">${plan.targetAmount}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">ما تم تحصيله</div>
            <div className="text-2xl font-bold text-emerald-700 font-mono-num">${totalEarned.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">المتبقي للهدف</div>
            <div className="text-2xl font-bold text-amber-700 font-mono-num">${remainingUsd.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">الخطوات ورأس المال</div>
            <div className="text-lg font-bold text-slate-900 font-mono-num">
              {completedStepsCount}/{totalStepsCount} خطوة · ${totalCapitalSpent.toFixed(2)}/${plan.capitalBudget}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>نسبة تغطية المصاريف</span>
            <span className="font-semibold font-mono-num">{progressPct}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-700 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Safety Reminder */}
        <div className="flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{plan.safetyReminder}</span>
        </div>
      </section>

      {/* 3-Day Switcher */}
      <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-xl">
        {[1, 2, 3].map((day) => {
          const items = steps.filter((s) => s.dayNumber === day);
          const done = items.filter((s) => s.completed).length;
          const isActive = activeDay === day;
          const meta = DAY_LABELS[day];
          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelectDay(day)}
              className={`px-3 py-2.5 rounded-lg text-right transition-colors cursor-pointer ${
                isActive
                  ? "bg-white text-slate-900 shadow-sm border border-slate-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold whitespace-nowrap">{meta.title}</span>
                <span className="text-xs font-mono-num text-teal-700 font-semibold">
                  {done}/{items.length}
                </span>
              </div>
              <div className="text-xs text-slate-500 truncate mt-0.5 hidden sm:block">
                {meta.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Day Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            خطوات {DAY_LABELS[activeDay]?.title} ({daySteps.length} خطوات)
          </h3>
          <p className="text-xs text-slate-500">
            نفذ كل خطوة بالترتيب، واضغط على علامة الإنجاز عند إتمامها أو اطلب مساعدة المرشد فوراً.
          </p>
        </div>
        <div className="text-left shrink-0">
          <div className="text-xs text-slate-500">العائد المتوقع لليوم</div>
          <div className="text-base font-bold text-teal-700 font-mono-num">~${dayExpectedSum}</div>
        </div>
      </div>

      {/* Steps List */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {daySteps.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            لا توجد خطوات مسجلة لهذا اليوم.
          </div>
        ) : (
          daySteps.map((step, idx) => {
            const isExpanded = !!expandedTemplates[step.id];
            const isUpdating = isUpdatingStepId === step.id;
            return (
              <div
                key={step.id}
                className={`p-5 md:p-6 transition-colors ${step.completed ? "bg-slate-50/70" : "bg-white"}`}
              >
                <div className="flex items-start gap-4">
                  {/* Completion Checkbox */}
                  <button
                    type="button"
                    disabled={plan.status === "completed" || isUpdating}
                    onClick={() => onToggleStep(step)}
                    aria-label={step.completed ? "إلغاء تحديد الخطوة" : "تحديد الخطوة كمكتملة"}
                    className="mt-0.5 text-teal-700 hover:text-teal-800 disabled:opacity-50 shrink-0 cursor-pointer"
                  >
                    {step.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-300 hover:text-teal-600" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0 space-y-3">
                    {/* Title & Metadata (Zero-Pill Rule) */}
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          className={`text-base font-bold ${
                            step.completed ? "line-through text-slate-500" : "text-slate-900"
                          }`}
                        >
                          {idx + 1}. {step.title}
                        </h4>
                        <a
                          href={step.platformUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 hover:underline whitespace-nowrap shrink-0"
                        >
                          فتح {step.platformName}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono-num">
                        <span>المنصة: {step.platformName}</span>
                        <span aria-hidden="true">·</span>
                        <span>المدة: {step.estimatedMinutes} دقيقة</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 font-semibold">
                          العائد المتوقع: ${step.expectedEarningUsd}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>رأس المال: ${step.capitalCostUsd}</span>
                      </div>
                    </div>

                    {/* Actionable Instructions */}
                    <p className="text-sm text-slate-700 leading-relaxed">{step.instructions}</p>

                    {/* Verification Tip */}
                    {step.verificationTip && (
                      <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                        <span className="font-semibold text-slate-800">نصيحة القبول: </span>
                        {step.verificationTip}
                      </div>
                    )}

                    {/* Ready-to-copy Template */}
                    {step.quickTemplate && (
                      <div className="border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() => toggleTemplate(step.id)}
                          className="w-full flex items-center justify-between px-3.5 py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
                        >
                          <span>نموذج نص جاهز للاستخدام في هذه الخطوة</span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-slate-500" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-500" />
                          )}
                        </button>
                        {isExpanded && (
                          <div className="p-3.5 bg-white space-y-2.5 border-t border-slate-200">
                            <p className="text-xs md:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                              {step.quickTemplate}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleCopyTemplate(step.id, step.quickTemplate)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
                            >
                              {copiedId === step.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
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
                        )}
                      </div>
                    )}

                    {/* Step Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onAskCoachAboutStep(step)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                      >
                        <HelpCircle className="w-4 h-4" />
                        اسأل المرشد عن هذه الخطوة
                      </button>
                      <span className="text-slate-300" aria-hidden="true">|</span>
                      <button
                        type="button"
                        onClick={() =>
                          onQuickLogEarning(step.platformName, step.dayNumber, step.expectedEarningUsd)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                      >
                        <PlusCircle className="w-4 h-4" />
                        سجّل ما كسبته من هنا
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
