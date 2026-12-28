import React from "react";
import { AlertTriangle } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

export const ScamWarningBanner: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div
      role="alert"
      className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/70 text-rose-900 dark:text-rose-200"
    >
      <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
      <div className="space-y-0.5 text-xs md:text-sm leading-relaxed">
        <span className="font-bold block">
          {t(
            "تنبيه: لا تدفع أي أموال مسبقة لأي وسيط سحب. المنصات الرسمية لا تطلب رسوماً لتفعيل السحب.",
            "Warning: Never pay upfront money to any withdrawal broker. Official platforms never charge fees to unlock withdrawals."
          )}
        </span>
      </div>
    </div>
  );
};
