import React, { useState } from "react";
import type { User } from "firebase/auth";
import {
  Handshake,
  Loader2,
  LogIn,
  Search,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { BuddyPair } from "../../services/buddyPairService";

interface BuddyMatcherCardProps {
  user: User | null;
  onSignIn: () => void;
  searchingPair: BuddyPair | null;
  defaultTargetAmount: number;
  currentAmount: number;
  completedTasks: number;
  isBusy: boolean;
  onStartMatch: (goal: string, targetAmount: number) => Promise<void>;
  onCancelSearch: (pairId: string) => Promise<void>;
}

const PRESET_GOALS = [
  {
    ar: "تحقيق أول 50$ من العمل الحر خلال 30 يوماً",
    en: "Earn my first $50 from freelancing within 30 days",
    target: 50,
  },
  {
    ar: "تحقيق 15$ خلال 3 أيام برأس مال $0",
    en: "Earn $15 in 3 days with $0 capital",
    target: 15,
  },
  {
    ar: "إكمال شهادة مجانية وإرسال 5 عروض احترافية",
    en: "Finish 1 free certificate & send 5 tailored proposals",
    target: 30,
  },
];

export const BuddyMatcherCard: React.FC<BuddyMatcherCardProps> = ({
  user,
  onSignIn,
  searchingPair,
  defaultTargetAmount,
  currentAmount,
  completedTasks,
  isBusy,
  onStartMatch,
  onCancelSearch,
}) => {
  const { t } = useLanguage();
  const [sharedGoal, setSharedGoal] = useState(PRESET_GOALS[0].ar);
  const [targetAmount, setTargetAmount] = useState<number>(
    Math.min(5000, Math.max(5, defaultTargetAmount || 50))
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    if (sharedGoal.trim().length < 3) {
      setValidationError(
        t("يرجى كتابة هدف واضح لا يقل عن 3 أحرف.", "Please enter a goal of at least 3 characters.")
      );
      return;
    }
    await onStartMatch(sharedGoal.trim(), targetAmount);
  };

  if (searchingPair && searchingPair.status === "searching") {
    return (
      <div className="bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 rounded-2xl p-6 sm:p-8 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center">
          <Loader2 className="w-7 h-7 text-teal-700 dark:text-teal-400 animate-spin" />
        </div>

        <div className="space-y-1.5 max-w-lg mx-auto">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            {t(
              "جاري البحث عن شخص يشاركك نفس الهدف...",
              "Searching for an accountability buddy who shares your goal..."
            )}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {t(
              "طلبك منشور الآن في قائمة الانتظار السحابية. فور انضمام عضو آخر، ستُفتح غرفة التقدم المشترك والدردشة تلقائياً.",
              "Your pairing request is live. As soon as another verified member joins, your shared progress & chat room will open automatically."
            )}
          </p>
        </div>

        <div className="inline-block bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-700 dark:text-slate-200 max-w-md">
          <span className="font-semibold text-teal-700 dark:text-teal-400 block mb-0.5">
            {t("الهدف المشترك:", "Shared Goal:")}
          </span>
          {searchingPair.sharedGoal}
        </div>

        <div>
          <button
            type="button"
            disabled={isBusy}
            onClick={() => void onCancelSearch(searchingPair.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 border border-rose-200 dark:border-rose-800 rounded-lg disabled:opacity-60 transition-colors cursor-pointer"
          >
            <XCircle className="w-4 h-4" />
            {t("إلغاء البحث", "Cancel Search")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
            <Handshake className="w-4 h-4" />
            <span>{t("نظام الرفيق الثنائي (1-on-1)", "1-on-1 Accountability Buddy")}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {t("لا تمشِ وحدك — التزم مع رفيق يشاركك الهدف", "Stay Accountable With a Real Buddy")}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t(
              "نربطك مع عضو حقيقي آخر لتتابعا التقدم نحو الهدف معاً وتشجعا بعضكما عبر دردشة خاصة آمنة ومجانية 100%.",
              "Match with a fellow member to track earnings progress side-by-side and encourage each other in a private, 100% free chat."
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono-num bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 shrink-0">
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {t("رصيدك الحالي", "Your Logged")}
            </div>
            <div className="font-bold text-emerald-700 dark:text-emerald-400">${currentAmount.toFixed(0)}</div>
          </div>
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {t("مهامك المنجزة", "Tasks Done")}
            </div>
            <div className="font-bold text-slate-900 dark:text-white">{completedTasks}</div>
          </div>
        </div>
      </div>

      {!user ? (
        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="w-4 h-4 text-teal-700 dark:text-teal-400" />
              <span>{t("سجّل دخولك للربط الفوري مع رفيق", "Sign in to Match With a Buddy")}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {t(
                "الدردشة الخاصة وحفظ التقدم المشترك يتطلبان حساب Google موثق لحماية خصوصية الطرفين.",
                "Private buddy chat and shared progress sync require a verified Google account to protect both members."
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onSignIn}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-colors shrink-0 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {t("تسجيل الدخول بـ Google", "Sign in with Google")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              {t("اختر هدفاً جاهزاً أو اكتب هدفك المشترك:", "Choose a preset or write your shared goal:")}
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_GOALS.map((preset) => (
                <button
                  key={preset.ar}
                  type="button"
                  onClick={() => {
                    setSharedGoal(t(preset.ar, preset.en));
                    setTargetAmount(preset.target);
                  }}
                  className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer ${
                    sharedGoal === t(preset.ar, preset.en)
                      ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 text-teal-800 dark:text-teal-300 font-semibold"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500"
                  }`}
                >
                  {t(preset.ar, preset.en)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
            <label className="sm:col-span-9 space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                {t("نص الهدف المشترك", "Shared Goal")}
              </span>
              <input
                type="text"
                maxLength={200}
                value={sharedGoal}
                onChange={(e) => setSharedGoal(e.target.value)}
                placeholder={t(
                  "مثلاً: تحقيق أول 50$ من العمل الحر خلال 30 يوماً",
                  "e.g. Earn my first $50 from freelancing in 30 days"
                )}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>

            <label className="sm:col-span-3 space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                {t("الهدف المالي ($)", "Goal Amount ($)")}
              </span>
              <input
                type="number"
                min={5}
                max={5000}
                value={targetAmount}
                onChange={(e) => setTargetAmount(Math.min(5000, Math.max(5, Number(e.target.value) || 50)))}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-mono-num text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>
          </div>

          {validationError && (
            <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
              {validationError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {t(
                "بدون مشاركة بريدك الإلكتروني أو رقم هاتفك — يظهر اسمك الأول وتقدمك فقط.",
                "No email or phone number is shared — only your display name and progress."
              )}
            </span>

            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isBusy ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              {t("ابحث عن رفيق في رحلتك", "Find a Buddy for Your Journey")}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
