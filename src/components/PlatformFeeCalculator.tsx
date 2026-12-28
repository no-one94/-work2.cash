import React, { useMemo, useState } from "react";
import { Calculator, ArrowDownLeft, Clock } from "lucide-react";
import { CalculatorPage } from "./hourly-calculator/CalculatorPage";

interface PlatformPreset {
  id: string;
  name: string;
  defaultRatePct: number;
  minFeeUsd: number;
  defaultWithdrawalFeeUsd: number;
  note: string;
  allowRateAdjust?: boolean;
  maxRatePct?: number;
}

const PLATFORM_FEE_PRESETS: PlatformPreset[] = [
  {
    id: "khamsat",
    name: "خمسات (Khamsat)",
    defaultRatePct: 20,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0,
    note: "عمولة ثابتة 20% على كل طلب ($1 من كل $5). التحويل عبر PayPal مجاني من المنصة (قد يطبق PayPal فرق تحويل عملة).",
  },
  {
    id: "fiverr",
    name: "Fiverr",
    defaultRatePct: 20,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0,
    note: "عمولة ثابتة 20% على جميع الطلبات والإضافات. السحب عبر Payoneer بتحويل بنكي محلي يكلف عادة نحو $3.",
    allowRateAdjust: false,
  },
  {
    id: "mostaql",
    name: "مستقل (Mostaql)",
    defaultRatePct: 15,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0,
    note: "عمولة 15% على العضوية الأساسية في مستقل بعد تخفيضها من 20%، مع فترة تعليق 14 يوم عمل.",
  },
  {
    id: "upwork",
    name: "Upwork",
    defaultRatePct: 10,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0.99,
    note: "رسوم خدمة متغيرة من 0% إلى 15% حسب العقد (تظهر قبل التقديم)، إضافة إلى تكلفة Connects (~$0.15 للوحدة) ورسوم السحب ($0.99+).",
    allowRateAdjust: true,
    maxRatePct: 15,
  },
  {
    id: "kafiil",
    name: "كفيل (Kafiil)",
    defaultRatePct: 20,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0,
    note: "تتراوح العمولة بين 15% للمشاريع و25% في بعض الأقسام والمسابقات؛ تحقّق من النسبة الظاهرة في لوحة حسابك.",
    allowRateAdjust: true,
    maxRatePct: 25,
  },
  {
    id: "respondent",
    name: "Respondent.io",
    defaultRatePct: 5,
    minFeeUsd: 1,
    defaultWithdrawalFeeUsd: 0,
    note: "رسوم تنفيذ 5% بحد أدنى $1 لكل دراسة، ويُصرف المبلغ عبر Tremendous (بطاقة Visa افتراضية أو قسائم).",
  },
  {
    id: "payhip",
    name: "Payhip",
    defaultRatePct: 5,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0.3,
    note: "عمولة Payhip المجانية 5% لكل بيعة، ويُضاف إليها رسوم PayPal أو Stripe (نحو 2.9% + $0.30). بدون حد أدنى للسحب ($0).",
    allowRateAdjust: true,
    maxRatePct: 15,
  },
  {
    id: "prolific_ut",
    name: "Prolific / UserTesting",
    defaultRatePct: 0,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0,
    note: "لا تُخصم عمولة من المكافأة المعروضة لك (0%)؛ المبلغ الذي يظهر في الدراسة هو ما تستلمه عند الموافقة.",
  },
  {
    id: "custom",
    name: "نسبة مخصصة",
    defaultRatePct: 10,
    minFeeUsd: 0,
    defaultWithdrawalFeeUsd: 0,
    note: "أدخل أي نسبة عمولة أو رسوم سحب خاصة بالمنصة أو الوسيط الذي تعمل عبره.",
    allowRateAdjust: true,
    maxRatePct: 50,
  },
];

interface PlatformFeeCalculatorProps {
  remainingToGoal: number;
  onApplyToLedgerForm: (platformName: string, netAmountUsd: number) => void;
}

export const PlatformFeeCalculator: React.FC<PlatformFeeCalculatorProps> = ({
  remainingToGoal,
  onApplyToLedgerForm,
}) => {
  const [calcTab, setCalcTab] = useState<"fees" | "hourly">("fees");
  const [selectedId, setSelectedId] = useState<string>("fiverr");
  const [mode, setMode] = useState<"grossToNet" | "netToGross">("grossToNet");
  const [amountInput, setAmountInput] = useState<number>(
    remainingToGoal > 0 ? Math.min(500, Math.max(5, Math.round(remainingToGoal))) : 100
  );
  const [customRatePct, setCustomRatePct] = useState<number>(20);
  const [withdrawalFeeUsd, setWithdrawalFeeUsd] = useState<number>(0);

  const preset = useMemo(
    () => PLATFORM_FEE_PRESETS.find((p) => p.id === selectedId) ?? PLATFORM_FEE_PRESETS[0],
    [selectedId]
  );

  const handleSelectPlatform = (id: string) => {
    setSelectedId(id);
    const next = PLATFORM_FEE_PRESETS.find((p) => p.id === id);
    if (next) {
      setCustomRatePct(next.defaultRatePct);
      setWithdrawalFeeUsd(next.defaultWithdrawalFeeUsd);
    }
  };

  const ratePct = preset.allowRateAdjust ? customRatePct : preset.defaultRatePct;

  const calculation = useMemo(() => {
    const safeAmount = Math.max(0, Number(amountInput) || 0);
    const safeRate = Math.min(80, Math.max(0, Number(ratePct) || 0)) / 100;
    const safeWithdraw = Math.max(0, Number(withdrawalFeeUsd) || 0);

    if (mode === "grossToNet") {
      const pctFee = safeAmount * safeRate;
      const platformFee = safeAmount > 0 ? Math.max(preset.minFeeUsd, pctFee) : 0;
      const net = Math.max(0, safeAmount - platformFee - safeWithdraw);
      return {
        gross: safeAmount,
        platformFee,
        withdrawalFee: safeAmount > 0 ? safeWithdraw : 0,
        net,
      };
    } else {
      // Reverse: user wants `safeAmount` net in hand
      const neededBeforeMin =
        safeRate < 1 ? (safeAmount + safeWithdraw) / (1 - safeRate) : safeAmount + safeWithdraw;
      const minFeeApplied =
        preset.minFeeUsd > 0 && neededBeforeMin * safeRate < preset.minFeeUsd;
      const gross = minFeeApplied
        ? safeAmount + safeWithdraw + preset.minFeeUsd
        : neededBeforeMin;
      const platformFee = Math.max(preset.minFeeUsd, gross * safeRate);
      return {
        gross,
        platformFee: safeAmount > 0 ? platformFee : 0,
        withdrawalFee: safeAmount > 0 ? safeWithdraw : 0,
        net: safeAmount,
      };
    }
  }, [amountInput, mode, preset.minFeeUsd, ratePct, withdrawalFeeUsd]);

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setCalcTab("fees")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            calcTab === "fees"
              ? "bg-slate-900 dark:bg-teal-600 text-white"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          حاسبة عمولات المنصات
        </button>
        <button
          type="button"
          onClick={() => setCalcTab("hourly")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            calcTab === "hourly"
              ? "bg-blue-600 text-white"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          حاسبة القيمة الحقيقية للساعة
        </button>
      </div>

      {calcTab === "hourly" ? (
        <CalculatorPage />
      ) : (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Calculator className="w-4 h-4 text-teal-700" />
                حاسبة عمولات المنصات وصافي الربح
              </div>
              <p className="text-xs text-slate-500">
                احسب الصافي الحقيقي بعد خصم عمولة المنصة ورسوم السحب، أو اعرف السعر الذي يجب طلبه لتحقيق هدفك الصافي.
              </p>
            </div>

            {/* Mode Segmented Buttons */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start">
              <button
                type="button"
                onClick={() => setMode("grossToNet")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === "grossToNet"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                صافي الربح من السعر
              </button>
              <button
                type="button"
                onClick={() => setMode("netToGross")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === "netToGross"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                السعر المطلوب لصافي محدد
              </button>
            </div>
          </div>

      {/* Platform Selector Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {PLATFORM_FEE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSelectPlatform(p.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedId === p.id
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {p.name} · {p.allowRateAdjust ? "متغيرة" : `${p.defaultRatePct}%`}
          </button>
        ))}
      </div>

      {/* Inputs & Live Result */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-3 border-t border-slate-100 items-start">
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5 sm:col-span-1">
            <label htmlFor="feeCalcAmount" className="block text-xs font-semibold text-slate-700">
              {mode === "grossToNet" ? "سعر الطلب ($)" : "الصافي المطلوب ($)"}
            </label>
            <input
              id="feeCalcAmount"
              type="number"
              min={0}
              max={10000}
              step="1"
              value={amountInput}
              onChange={(e) => setAmountInput(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-mono-num text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="feeCalcPct" className="block text-xs font-semibold text-slate-700">
              نسبة المنصة (%)
            </label>
            <input
              id="feeCalcPct"
              type="number"
              min={0}
              max={preset.maxRatePct ?? 50}
              step="0.5"
              disabled={!preset.allowRateAdjust}
              value={ratePct}
              onChange={(e) => setCustomRatePct(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-mono-num text-slate-900 disabled:bg-slate-100 disabled:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="feeCalcWithdraw" className="block text-xs font-semibold text-slate-700">
              رسوم السحب ($)
            </label>
            <input
              id="feeCalcWithdraw"
              type="number"
              min={0}
              max={100}
              step="0.1"
              value={withdrawalFeeUsd}
              onChange={(e) => setWithdrawalFeeUsd(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-mono-num text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
        </div>

        {/* Outputs */}
        <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div className="grid grid-cols-3 gap-3 text-right">
            <div>
              <div className="text-[11px] text-slate-500">
                {mode === "grossToNet" ? "إجمالي الطلب" : "السعر المطلوب عرضه"}
              </div>
              <div className="text-lg font-bold text-slate-900 font-mono-num">
                ${calculation.gross.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">إجمالي العمولات</div>
              <div className="text-lg font-bold text-rose-700 font-mono-num">
                -${(calculation.platformFee + calculation.withdrawalFee).toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">صافي ربحك الفعلي</div>
              <div className="text-lg font-bold text-emerald-700 font-mono-num">
                ${calculation.net.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2.5 border-t border-slate-200">
            <span className="text-[11px] text-slate-600 leading-relaxed">{preset.note}</span>
            {calculation.net > 0 && (
              <button
                type="button"
                onClick={() =>
                  onApplyToLedgerForm(
                    preset.name.split(" (")[0],
                    Math.round(calculation.net * 100) / 100
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-700 text-white text-xs font-semibold rounded-md hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowDownLeft className="w-3.5 h-3.5" />
                نقل الصافي للتسجيل
              </button>
            )}
          </div>
        </div>
      </div>
        </>
      )}
    </section>
  );
};
