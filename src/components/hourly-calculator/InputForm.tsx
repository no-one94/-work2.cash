import React from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

export interface HourlyCalculatorInputs {
  totalEarnings: string;
  hoursSpent: string;
  platformFees: string;
  withdrawalFees: string;
  otherCosts: string;
}

interface InputFormProps {
  inputs: HourlyCalculatorInputs;
  onChange: (field: keyof HourlyCalculatorInputs, value: string) => void;
  onReset: () => void;
}

export const EMPTY_HOURLY_INPUTS: HourlyCalculatorInputs = {
  totalEarnings: "",
  hoursSpent: "",
  platformFees: "",
  withdrawalFees: "",
  otherCosts: "",
};

interface FieldConfig {
  id: keyof HourlyCalculatorInputs;
  labelAr: string;
  labelEn: string;
  placeholderAr: string;
  placeholderEn: string;
  required: boolean;
  unitAr: string;
  unitEn: string;
  helpTextAr?: string;
  helpTextEn?: string;
}

const INPUT_FIELDS: FieldConfig[] = [
  {
    id: "totalEarnings",
    labelAr: "إجمالي الأرباح",
    labelEn: "Total Earnings",
    placeholderAr: "مثال: 100",
    placeholderEn: "e.g. 100",
    required: true,
    unitAr: "USD",
    unitEn: "USD",
  },
  {
    id: "hoursSpent",
    labelAr: "الوقت المستغرق (بالساعات)",
    labelEn: "Hours Spent",
    placeholderAr: "مثال: 10",
    placeholderEn: "e.g. 10",
    required: true,
    unitAr: "ساعة",
    unitEn: "hrs",
  },
  {
    id: "platformFees",
    labelAr: "عمولة المنصة",
    labelEn: "Platform Fees",
    placeholderAr: "مثال: 20 (20% من 100$)",
    placeholderEn: "e.g. 20 (20% of $100)",
    required: true,
    unitAr: "USD",
    unitEn: "USD",
    helpTextAr: "مثلاً: Upwork يأخذ 10%، Fiverr يأخذ 20%",
    helpTextEn: "e.g. Upwork takes 10%, Fiverr takes 20%",
  },
  {
    id: "withdrawalFees",
    labelAr: "رسوم السحب",
    labelEn: "Withdrawal Fees",
    placeholderAr: "مثال: 3",
    placeholderEn: "e.g. 3",
    required: false,
    unitAr: "USD",
    unitEn: "USD",
    helpTextAr: "الرسوم التي تدفعها لسحب أموالك (Payoneer، PayPal، إلخ)",
    helpTextEn: "Fees paid to withdraw your funds (Payoneer, PayPal, etc.)",
  },
  {
    id: "otherCosts",
    labelAr: "تكاليف أخرى",
    labelEn: "Other Costs",
    placeholderAr: "مثال: 2",
    placeholderEn: "e.g. 2",
    required: false,
    unitAr: "USD",
    unitEn: "USD",
    helpTextAr: "تكلفة الإنترنت، اشتراكات أدوات، أو أي مصاريف تشغيلية مباشرة",
    helpTextEn: "Internet, software tools, or direct project expenses",
  },
];

export const InputForm: React.FC<InputFormProps> = ({ inputs, onChange, onReset }) => {
  const { t } = useLanguage();

  const hasAnyValue = Object.values(inputs).some((v) => v.trim() !== "");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          {t("أدخل بياناتك الفعلية يدوياً:", "Enter your actual figures manually:")}
        </span>
        {hasAnyValue && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t("إفراغ الحقول", "Clear inputs")}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {INPUT_FIELDS.map((field) => {
          const inputId = `hourly_${field.id}`;
          return (
            <div key={field.id} className="space-y-1.5">
              <label
                htmlFor={inputId}
                className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span>
                  {t(field.labelAr, field.labelEn)}
                  {field.required && <span className="text-rose-500 ms-1">*</span>}
                </span>
                <span className="text-[11px] font-normal text-slate-400 dark:text-slate-500">
                  {t(field.unitAr, field.unitEn)}
                </span>
              </label>

              <input
                id={inputId}
                type="number"
                min={0}
                step="any"
                inputMode="decimal"
                value={inputs[field.id]}
                onChange={(e) => onChange(field.id, e.target.value)}
                placeholder={t(field.placeholderAr, field.placeholderEn)}
                className="w-full px-3.5 py-2.5 min-h-[42px] bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono-num text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-500"
              />

              {field.helpTextAr && (
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {t(field.helpTextAr, field.helpTextEn || field.helpTextAr)}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
