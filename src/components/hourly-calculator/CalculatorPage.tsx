import React, { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import {
  EMPTY_HOURLY_INPUTS,
  InputForm,
  type HourlyCalculatorInputs,
} from "./InputForm";
import { InsightMessage } from "./InsightMessage";
import { ResultsDisplay, type HourlyCalculationResult } from "./ResultsDisplay";

function parseSafeNonNegative(raw: string): number {
  if (!raw.trim()) return 0;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

export const CalculatorPage: React.FC = () => {
  const { t } = useLanguage();
  const [inputs, setInputs] = useState<HourlyCalculatorInputs>(EMPTY_HOURLY_INPUTS);

  const handleFieldChange = (field: keyof HourlyCalculatorInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setInputs(EMPTY_HOURLY_INPUTS);
  };

  const result = useMemo<HourlyCalculationResult>(() => {
    const hasEarningsInput = inputs.totalEarnings.trim() !== "";
    const rawHours = parseSafeNonNegative(inputs.hoursSpent);
    const hasValidHours = inputs.hoursSpent.trim() !== "" && rawHours > 0;

    const totalEarnings = parseSafeNonNegative(inputs.totalEarnings);
    const platformFees = parseSafeNonNegative(inputs.platformFees);
    const withdrawalFees = parseSafeNonNegative(inputs.withdrawalFees);
    const otherCosts = parseSafeNonNegative(inputs.otherCosts);

    const totalDeductions = platformFees + withdrawalFees + otherCosts;
    const netEarnings = totalEarnings - totalDeductions;

    const realHourlyWorth = hasValidHours ? netEarnings / rawHours : null;
    const effectiveHourlyRate = hasValidHours ? totalEarnings / rawHours : null;

    return {
      hasEarningsInput,
      hasValidHours,
      totalEarnings,
      hoursSpent: rawHours,
      totalDeductions,
      netEarnings,
      realHourlyWorth,
      effectiveHourlyRate,
    };
  }, [inputs]);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-base md:text-lg font-bold text-slate-900 dark:text-slate-100">
          <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <h2>{t("حاسبة القيمة الحقيقية للساعة", "Real Hourly Worth Calculator")}</h2>
        </div>
        <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {t(
            "احسب ربحك الحقيقي في الساعة بعد خصم كل التكاليف والعمولات.",
            "Calculate your true hourly earnings after deducting all platform fees and costs."
          )}
        </p>
      </div>

      <InputForm inputs={inputs} onChange={handleFieldChange} onReset={handleReset} />

      <ResultsDisplay result={result} />

      <InsightMessage
        realHourlyWorth={result.realHourlyWorth}
        hasValidHours={result.hasValidHours}
        hasEarningsInput={result.hasEarningsInput}
      />
    </div>
  );
};
