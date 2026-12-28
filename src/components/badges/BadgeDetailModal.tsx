import React from "react";
import { CheckCircle2, GraduationCap, Lock, Users, X } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import type {
  BadgeDefinition,
  BadgeEvaluationMetrics,
  EarnedBadgeRecord,
} from "../../services/userBadgesService";
import { BADGE_ICON_MAP } from "./BadgeCard";

interface BadgeDetailModalProps {
  badge: BadgeDefinition;
  earnedRecord?: EarnedBadgeRecord;
  metrics: BadgeEvaluationMetrics;
  onClose: () => void;
  onRecordCertificate: () => void;
  onNavigateTab?: (tab: "skills" | "community") => void;
}

export const BadgeDetailModal: React.FC<BadgeDetailModalProps> = ({
  badge,
  earnedRecord,
  metrics,
  onClose,
  onRecordCertificate,
  onNavigateTab,
}) => {
  const { lang, t } = useLanguage();
  const Icon = BADGE_ICON_MAP[badge.icon];
  const isUnlocked = Boolean(earnedRecord);

  const rawValue = metrics[badge.metric] ?? 0;
  const clamped = Math.min(badge.threshold, Math.max(0, rawValue));
  const pct =
    badge.threshold > 0 ? Math.min(100, Math.round((clamped / badge.threshold) * 100)) : 0;

  const formattedDate = earnedRecord?.earnedAt
    ? new Date(earnedRecord.earnedAt).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                isUnlocked
                  ? "bg-gradient-to-br from-amber-600 to-orange-600 text-white shadow-md"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              }`}
            >
              <Icon className="w-7 h-7" />
            </div>
            <div>
              <h3
                id="badge-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-slate-100"
              >
                {t(badge.name, badge.nameEn)}
              </h3>
              <div className="text-xs font-mono-num font-bold text-amber-700 dark:text-amber-400">
                +{badge.points} {t("نقطة خبرة", "XP Points")}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("إغلاق", "Close")}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {t(badge.description, badge.descriptionEn)}
        </p>

        {isUnlocked ? (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div className="text-xs space-y-0.5">
              <div className="font-bold text-emerald-900 dark:text-emerald-200">
                {t("شارة محققة ومعتمدة في ملفك", "Badge Unlocked")}
              </div>
              {formattedDate && (
                <div className="text-emerald-700 dark:text-emerald-300">
                  {t("تاريخ الحصول:", "Earned on:")} {formattedDate}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                {t(`الهدف: ${badge.requirementHintAr}`, `Goal: ${badge.requirementHintEn}`)}
              </span>
              <span className="font-mono-num">
                {badge.metric === "earnings"
                  ? `$${Math.floor(clamped)} / $${badge.threshold}`
                  : `${Math.floor(clamped)} / ${badge.threshold}`}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}

        {/* Interactive Helpers for Certificate & Buddy Badges */}
        {badge.id === "badge_certificate" && (
          <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onRecordCertificate}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              {t(
                "أكملت شهادة مجانية بالفعل (تأكيد +1)",
                "I Completed a Free Certificate (+1)"
              )}
            </button>
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateTab("skills");
                }}
                className="w-full text-center text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline py-1 cursor-pointer"
              >
                {t("تصفح منصات الشهادات المجانية", "Browse free certificate platforms")}
              </button>
            )}
          </div>
        )}

        {badge.id === "badge_buddy" && !isUnlocked && onNavigateTab && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigateTab("community");
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            <Users className="w-4 h-4" />
            {t("الانتقال لنظام الرفيق والتحدي", "Go to Accountability Buddy")}
          </button>
        )}
      </div>
    </div>
  );
};
