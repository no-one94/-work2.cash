import React, { useState } from "react";
import { ArrowLeft, Calculator, ShieldCheck, Loader2 } from "lucide-react";
import type { PlanConfigInput } from "../types/plan";

interface GoalPlannerWizardProps {
  isSignedIn: boolean;
  isGenerating: boolean;
  errorMessage: string | null;
  onGeneratePlan: (config: PlanConfigInput) => void;
}

const PRESET_AMOUNTS = [50, 100, 150, 250];

const SKILL_OPTIONS = [
  "مبتدئ بدون خبرة سابقة",
  "بناء مواقع ويب وحاسبات تفاعلية",
  "هوية بصرية وبطاقة رقمية",
  "توثيق فني ورقمنة ملفات",
  "كتابة وترجمة",
  "تصميم Canva بسيط",
  "تفريغ صوتي وإدخال بيانات",
  "اختبار مواقع وتطبيقات",
  "مهام مصغرة واستطلاعات",
  "تدريس العربية",
];

export const GoalPlannerWizard: React.FC<GoalPlannerWizardProps> = ({
  isSignedIn,
  isGenerating,
  errorMessage,
  onGeneratePlan,
}) => {
  const [targetAmount, setTargetAmount] = useState<number>(100);
  const [expenseLabel, setExpenseLabel] = useState<string>("مصاريف الشهر الأساسية");
  const [capitalBudget, setCapitalBudget] = useState<number>(0);
  const [dailyHours, setDailyHours] = useState<string>("4-6 ساعات يومياً");
  const [device, setDevice] = useState<string>("كمبيوتر / لابتوب + إنترنت");
  const [languageLevel, setLanguageLevel] = useState<string>("متوسط");
  const [skills, setSkills] = useState<string[]>(["مهام مصغرة واستطلاعات", "تفريغ صوتي وإدخال بيانات"]);
  const [payoutMethod, setPayoutMethod] = useState<string>("PayPal");

  const dailyPace = Math.round((targetAmount / 3) * 10) / 10;

  const toggleSkill = (skill: string) => {
    setSkills((prev) => {
      if (prev.includes(skill)) {
        return prev.length > 1 ? prev.filter((s) => s !== skill) : prev;
      }
      return [...prev, skill];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGeneratePlan({
      targetAmount: Math.min(5000, Math.max(5, Number(targetAmount) || 100)),
      expenseLabel: expenseLabel.trim() || "مصاريف شهرية عاجلة",
      capitalBudget: Math.min(5, Math.max(0, Number(capitalBudget) || 0)),
      dailyHours,
      device,
      languageLevel,
      skills,
      payoutMethod,
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Intro & Calculation Preview */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-medium text-teal-700">
              خطة تنفيذية لمدة 3 أيام · رأس مال 0 إلى 5 دولارات فقط
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight [text-wrap:balance]">
              حدّد مصاريفك الآن، ودعنا نمشي معك خطوة بخطوة حتى تحققها
            </h1>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              أدخل المبلغ الذي تحتاجه هذا الشهر وإمكاناتك الحالية، وسنبني لك جدول عمل عملياً ليوم 1 ويوم 2 ويوم 3 عبر مواقع حقيقية موثوقة مع نصوص جاهزة للنسخ ومرشد يرافقك في كل خطوة.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calculator className="w-4 h-4 text-teal-700" />
                تقدير الخطة الفوري
              </span>
              <span>3 أيام متواصلة</span>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-1 border-t border-slate-200">
              <div>
                <div className="text-xs text-slate-500">الهدف الكلي</div>
                <div className="text-xl font-bold text-slate-900 font-mono-num">${targetAmount}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">المعدل اليومي</div>
                <div className="text-xl font-bold text-teal-700 font-mono-num">${dailyPace}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">أقصى رأس مال</div>
                <div className="text-xl font-bold text-slate-900 font-mono-num">${capitalBudget}</div>
              </div>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-600 pt-2 border-t border-slate-200">
              <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
              <span>جميع الطرق المقترحة مجربة وموثوقة ولا تتطلب أي إيداعات تتجاوز 5 دولارات.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Setup Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Target Amount */}
          <div className="space-y-2">
            <label htmlFor="targetAmount" className="block text-sm font-semibold text-slate-800">
              كم المبلغ الذي تحتاجه؟ (بالدولار)
            </label>
            <div className="flex items-center gap-2">
              <input
                id="targetAmount"
                type="number"
                min={5}
                max={5000}
                required
                value={targetAmount}
                onChange={(e) => setTargetAmount(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-mono-num text-base focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {PRESET_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setTargetAmount(amt)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer font-mono-num ${
                    targetAmount === amt
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>

          {/* Expense Purpose */}
          <div className="space-y-2">
            <label htmlFor="expenseLabel" className="block text-sm font-semibold text-slate-800">
              ما هي المصاريف التي تغطيها بهذا المبلغ؟
            </label>
            <input
              id="expenseLabel"
              type="text"
              maxLength={140}
              required
              value={expenseLabel}
              onChange={(e) => setExpenseLabel(e.target.value)}
              placeholder="مثال: مصاريف الشهر، فاتورة كهرباء وإنترنت، كتب دراسية"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
            />
            <p className="text-xs text-slate-500">يساعدك تذكر السبب على الالتزام بخطوات الأيام الثلاثة.</p>
          </div>
        </div>

        {/* Capital Budget (0 to 5 max) */}
        <div className="space-y-2 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-semibold text-slate-800">
              رأس المال المتاح لديك (بحد أقصى 5 دولارات)
            </label>
            <span className="text-sm font-bold text-teal-700 font-mono-num">${capitalBudget} دولار</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { val: 0, label: "$0 · بدون رأس مال تماماً" },
              { val: 3, label: "$1 - $3 · رأس مال بسيط" },
              { val: 5, label: "$5 · الحد الأقصى المسموح" },
            ].map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setCapitalBudget(opt.val)}
                className={`px-3 py-2.5 text-xs md:text-sm font-medium rounded-lg border transition-colors text-center cursor-pointer ${
                  capitalBudget === opt.val
                    ? "bg-teal-50 border-teal-700 text-teal-900"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Context Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
          <div className="space-y-1.5">
            <label htmlFor="dailyHours" className="block text-xs font-semibold text-slate-700">
              الوقت المتاح يومياً
            </label>
            <select
              id="dailyHours"
              value={dailyHours}
              onChange={(e) => setDailyHours(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="2-3 ساعات يومياً">2 - 3 ساعات يومياً</option>
              <option value="4-6 ساعات يومياً">4 - 6 ساعات يومياً</option>
              <option value="7+ ساعات يومياً (تفرغ كامل)">7+ ساعات يومياً</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="device" className="block text-xs font-semibold text-slate-700">
              الجهاز المتاح
            </label>
            <select
              id="device"
              value={device}
              onChange={(e) => setDevice(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="هاتف ذكي فقط + إنترنت">هاتف ذكي فقط</option>
              <option value="كمبيوتر / لابتوب + إنترنت">كمبيوتر / لابتوب</option>
              <option value="كمبيوتر + ميكروفون واضح">كمبيوتر + ميكروفون</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="languageLevel" className="block text-xs font-semibold text-slate-700">
              مستوى اللغة الإنجليزية
            </label>
            <select
              id="languageLevel"
              value={languageLevel}
              onChange={(e) => setLanguageLevel(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="أساسي (أعتمد على العربية)">أساسي (العربية فقط)</option>
              <option value="متوسط (أفهم وأقرأ بالترجمة)">متوسط</option>
              <option value="متقدم (قراءة وتحدث بطلاقة)">متقدم</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="payoutMethod" className="block text-xs font-semibold text-slate-700">
              وسيلة السحب المفضلة
            </label>
            <select
              id="payoutMethod"
              value={payoutMethod}
              onChange={(e) => setPayoutMethod(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="PayPal">PayPal</option>
              <option value="Payoneer">Payoneer</option>
              <option value="Wise / حساب بنكي">Wise / تحويل بنكي</option>
              <option value="محفظة محلية / ويسترن يونيون">محفظة محلية / تحويل</option>
            </select>
          </div>
        </div>

        {/* Skills Selection */}
        <div className="space-y-2 pt-4 border-t border-slate-100">
          <label className="block text-sm font-semibold text-slate-800">
            اختر ما يناسبك من مهارات أو مجالات (يمكنك اختيار أكثر من خيار)
          </label>
          <div className="flex flex-wrap gap-2">
            {SKILL_OPTIONS.map((skill) => {
              const selected = skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                    selected
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        {errorMessage && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-lg text-sm text-rose-800">
            {errorMessage}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div className="text-xs text-slate-500">
            {isSignedIn
              ? "سيتم حفظ خطتك وتقدّمك اليومي تلقائياً في حسابك السحابي."
              : "تُحفظ خطتك وتقدّمك فوراً على جهازك، ويمكنك تسجيل الدخول لاحقاً للمزامنة السحابية."}
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-700 text-white text-sm font-semibold rounded-lg hover:bg-teal-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                جارٍ إعداد خطتك التفصيلية...
              </>
            ) : (
              <>
                أنشئ خطة الـ 3 أيام الآن
                <ArrowLeft className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
