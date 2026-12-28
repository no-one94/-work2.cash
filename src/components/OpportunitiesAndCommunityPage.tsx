import React, { useCallback, useEffect, useMemo, useState } from "react";
import type { User } from "firebase/auth";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  ExternalLink,
  Handshake,
  Loader2,
  LogIn,
  MessageSquareHeart,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { CURATED_OPPORTUNITIES } from "../data/curatedOpportunities";
import { useLanguage } from "../i18n/LanguageContext";
import {
  createCommunityCheckin,
  deleteCommunityCheckin,
  loadCommunityCheckins,
  loadLocalBuddyCheckins,
  removeLocalBuddyCheckin,
  saveLocalBuddyCheckin,
  updateCommunityCheckinGoal,
  type BuddyCheckin,
  type BuddyPostType,
} from "../services/communityService";
import type { SiteTab } from "./SiteAssistantWidget";
import { BuddyDashboard } from "./buddy/BuddyDashboard";

interface OpportunitiesAndCommunityPageProps {
  user: User | null;
  onSignIn: () => void;
  userSkills: string[];
  earnedAmount: number;
  completedStepsCount: number;
  onNavigateTab: (tab: SiteTab) => void;
}

const QUICK_SKILL_FILTERS = [
  "الكل",
  "مبتدئ",
  "تصميم",
  "Excel",
  "كتابة",
  "تسويق",
  "لغة عربية",
  "برمجة",
];

export const OpportunitiesAndCommunityPage: React.FC<OpportunitiesAndCommunityPageProps> = ({
  user,
  onSignIn,
  userSkills,
  earnedAmount,
  completedStepsCount,
  onNavigateTab,
}) => {
  const { t } = useLanguage();
  const [subTab, setSubTab] = useState<"opportunities" | "community">("opportunities");
  const [skillFilter, setSkillFilter] = useState<string>("الكل");

  // Community / Buddy state
  const [checkins, setCheckins] = useState<BuddyCheckin[]>([]);
  const [localCheckins, setLocalCheckins] = useState<BuddyCheckin[]>(() =>
    loadLocalBuddyCheckins()
  );
  const [loadingBoard, setLoadingBoard] = useState(false);
  const [boardError, setBoardError] = useState<string | null>(null);
  const [postTypeFilter, setPostTypeFilter] = useState<"all" | BuddyPostType>("all");

  // New pledge / review / mentor post form
  const [postType, setPostType] = useState<BuddyPostType>("buddy_goal");
  const [displayName, setDisplayName] = useState<string>(user?.displayName || "");
  const [skillFocus, setSkillFocus] = useState<string>(userSkills[0] || "تصميم / محتوى / Excel");
  const [goalText, setGoalText] = useState<string>("");
  const [commitmentDays, setCommitmentDays] = useState<number>(3);
  const [certificateBadge, setCertificateBadge] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const isCertifiedMentorEligible = earnedAmount >= 50 || completedStepsCount >= 6;

  useEffect(() => {
    if (user?.displayName && !displayName) {
      setDisplayName(user.displayName);
    }
  }, [user?.displayName, displayName]);

  const fetchBoard = useCallback(async () => {
    if (!user) {
      setCheckins([]);
      return;
    }
    setLoadingBoard(true);
    setBoardError(null);
    try {
      const list = await loadCommunityCheckins();
      setCheckins(list);
    } catch (err) {
      console.error("Failed to load buddy checkins:", err);
      setBoardError(
        t(
          "تعذر تحميل لوحة المجتمع السحابية حالياً. يمكنك متابعة حفظ تعهداتك محلياً.",
          "Could not load cloud community board right now. You can still save your pledges locally."
        )
      );
    } finally {
      setLoadingBoard(false);
    }
  }, [user, t]);

  useEffect(() => {
    if (subTab === "community") {
      void fetchBoard();
    }
  }, [subTab, fetchBoard]);

  const rankedOpportunities = useMemo(() => {
    const normalizedUserSkills = userSkills.map((s) => s.toLowerCase());
    return CURATED_OPPORTUNITIES.map((opp) => {
      const matchCount = opp.skillTags.filter((tag) =>
        normalizedUserSkills.some(
          (us) => us.includes(tag.toLowerCase()) || tag.toLowerCase().includes(us)
        )
      ).length;
      return { opp, matchCount };
    })
      .filter(({ opp }) => {
        if (skillFilter === "الكل") return true;
        return opp.skillTags.some((tag) =>
          tag.toLowerCase().includes(skillFilter.toLowerCase())
        );
      })
      .sort((a, b) => b.matchCount - a.matchCount);
  }, [userSkills, skillFilter]);

  const handleSubmitCheckin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    setBoardError(null);
    if (goalText.trim().length < 5) {
      setFormFeedback(
        t("يرجى كتابة هدفك أو طلب المراجعة (5 أحرف على الأقل).", "Please enter at least 5 characters.")
      );
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = {
        displayName: displayName.trim() || user?.displayName || t("عضو ساعدني", "Help me Member"),
        postType,
        skillFocus: skillFocus.trim() || t("تطوير مهارات", "Skill Building"),
        goalText: goalText.trim(),
        commitmentDays,
        certificateBadge: certificateBadge.trim(),
      };

      if (user) {
        const created = await createCommunityCheckin(user.uid, payload);
        setCheckins((prev) => [created, ...prev]);
        setFormFeedback(
          t("تم نشر مشاركتك في مجتمع الرفيق والمنتورز بنجاح.", "Posted to the community board.")
        );
      } else {
        const createdLocal = saveLocalBuddyCheckin(payload);
        setLocalCheckins((prev) => [createdLocal, ...prev]);
        setFormFeedback(
          t(
            "تم حفظ تعهدك محلياً على جهازك. سجّل دخولك بـ Google إذا رغبت بمشاركته في لوحة المجتمع.",
            "Saved locally on your device. Sign in with Google to publish to the community board."
          )
        );
      }
      setGoalText("");
    } catch (err) {
      setFormFeedback(
        err instanceof Error ? err.message : t("حدث خطأ أثناء الحفظ.", "Failed to save.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleArchiveCloudItem = async (item: BuddyCheckin) => {
    try {
      await updateCommunityCheckinGoal(item.id, {
        goalText: item.goalText,
        certificateBadge: item.certificateBadge,
        isActive: false,
      });
      setCheckins((prev) => prev.filter((c) => c.id !== item.id));
    } catch (err) {
      setBoardError(err instanceof Error ? err.message : "تعذر التحديث.");
    }
  };

  const handleDeleteItem = async (item: BuddyCheckin) => {
    if (item.isLocalOnly || item.ownerId === "local") {
      setLocalCheckins(removeLocalBuddyCheckin(item.id));
      return;
    }
    try {
      await deleteCommunityCheckin(item.id);
      setCheckins((prev) => prev.filter((c) => c.id !== item.id));
    } catch (err) {
      setBoardError(err instanceof Error ? err.message : "تعذر الحذف.");
    }
  };

  const displayedBoardItems = useMemo(() => {
    const combined = user ? [...checkins, ...localCheckins] : localCheckins;
    if (postTypeFilter === "all") return combined;
    return combined.filter((item) => item.postType === postTypeFilter);
  }, [user, checkins, localCheckins, postTypeFilter]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
              <Compass className="w-4 h-4" />
              <span>{t("صفحة مستقلة · مجاني 100%", "Standalone Hub · 100% Free")}</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              {t(
                "كاشف الفرص الأسبوعية ومجتمع الرفيق والمنتورز",
                "Weekly Opportunity Matcher & Accountability Community"
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                "فرص حقيقية مجانية البدء مطابقة لمهاراتك، مع لوحة التزام متبادل وإرشاد تطوعي مجاني بالكامل دون إعلانات أو اشتراكات.",
                "Curated free-to-start earning tracks matched to your skills, plus a 100%-free accountability buddy and mentor board."
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setSubTab("opportunities")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                subTab === "opportunities"
                  ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              {t("لوحة فرص الأسبوع", "Weekly Opportunities")}
            </button>
            <button
              type="button"
              onClick={() => setSubTab("community")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                subTab === "community"
                  ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Users className="w-4 h-4" />
              {t("الرفيق والمنتورز", "Buddy & Mentors")}
            </button>
          </div>
        </div>
      </div>

      {/* SUB-TAB 1: Curated Opportunity Matcher */}
      {subTab === "opportunities" && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Sparkles className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                <span>
                  {userSkills.length > 0
                    ? t(
                        `مرتّبة ذكياً حسب خطتك ومهاراتك المسجّلة: ${userSkills.slice(0, 4).join("، ")}`,
                        `Smart-sorted by your active skills: ${userSkills.slice(0, 4).join(", ")}`
                      )
                    : t(
                        "مرتّبة لبدء سريع برأس مال $0 — أنشئ خطة في حاسبة الهدف لتخصيص الترتيب تلقائياً.",
                        "Zero-capital starter tracks — create a goal plan to auto-prioritize matching tracks."
                      )}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigateTab("skills")}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
              >
                {t("تصفح الشهادات المجانية العشر ←", "Browse Top 10 Free Certificates →")}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              {QUICK_SKILL_FILTERS.map((sk) => (
                <button
                  key={sk}
                  type="button"
                  onClick={() => setSkillFilter(sk)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    skillFilter === sk
                      ? "bg-slate-900 dark:bg-teal-700 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {sk === "الكل" ? t("كل الفرص الموثوقة", "All Verified Tracks") : sk}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rankedOpportunities.map(({ opp, matchCount }) => (
              <div
                key={opp.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-teal-700 dark:text-teal-400">
                      {opp.channelName} · {t(opp.categoryAr, opp.categoryEn)}
                    </span>
                    <span className="font-mono-num font-bold text-emerald-700 dark:text-emerald-400">
                      {t(opp.expectedPayAr, opp.expectedPayEn)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {t(opp.titleAr, opp.titleEn)}
                    </h3>
                    {matchCount > 0 && (
                      <span className="text-[11px] font-bold text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0">
                        {t("مطابق لملفك", "Skill Match")}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(opp.actionSummaryAr, opp.actionSummaryEn)}
                  </p>

                  <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <div>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {t("رأس المال:", "Capital:")}{" "}
                      </span>
                      <span className="font-mono-num">${opp.capitalUsd}</span> ·{" "}
                      <span>{t(opp.payoutWindowAr, opp.payoutWindowEn)}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  {opp.recommendedCertName && opp.recommendedCertUrl ? (
                    <a
                      href={opp.recommendedCertUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      <span>{opp.recommendedCertName}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                      {t("مجاني 100% — لا رسوم تفعيل", "100% Free — No activation fee")}
                    </span>
                  )}

                  <a
                    href={opp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg transition-colors shrink-0"
                  >
                    {t("فتح المنصة", "Open Platform")}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Accountability Buddy & Certified Mentors */}
      {subTab === "community" && (
        <div className="space-y-6">
          <BuddyDashboard
            user={user}
            onSignIn={onSignIn}
            earnedAmount={earnedAmount}
            completedStepsCount={completedStepsCount}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form + Mentor Badge Status */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Award className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{t("نظام شارة «مرشد معتمد» (تطوع مجاني)", "Certified Free Mentor Badge")}</span>
                </div>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    isCertifiedMentorEligible
                      ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {isCertifiedMentorEligible
                    ? t("مؤهّل للشارة", "Eligible")
                    : t("قيد التقدم", "In Progress")}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {t(
                  "كل من يحقق $50+ من أرباحه الفعلية أو يكمل 6 خطوات تنفيذية يصبح مؤهلاً لنشر عروض «مرشد معتمد» ومساعدة المبتدئين مجاناً في مراجعة ملفاتهم وعروضهم.",
                  "Members who reach $50+ in logged earnings or complete 6 plan steps unlock Certified Mentor status to offer free profile/proposal reviews."
                )}
              </p>
              <div className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                {t("رصيدك المسجل:", "Your logged earnings:")} ${earnedAmount.toFixed(0)} / $50 ·{" "}
                {t("الخطوات المكتملة:", "Steps completed:")} {completedStepsCount} / 6
              </div>
            </div>

            <form
              onSubmit={handleSubmitCheckin}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Handshake className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                <span>{t("سجّل تعهد الرفيق أو اطلب مراجعة", "Post Buddy Pledge or Review Request")}</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                {[
                  { id: "buddy_goal" as BuddyPostType, ar: "تعهّد التزام", en: "Buddy Goal" },
                  { id: "review_request" as BuddyPostType, ar: "طلب مراجعة", en: "Review Ask" },
                  { id: "mentor_offer" as BuddyPostType, ar: "عرض مرشد", en: "Mentor Offer" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPostType(opt.id)}
                    className={`py-2 px-2 rounded-lg font-semibold border transition-colors cursor-pointer ${
                      postType === opt.id
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {t(opt.ar, opt.en)}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                    {t("الاسم الظاهر (بدون بيانات شخصية)", "Display Name (no PII)")}
                  </span>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    maxLength={80}
                    placeholder={t("مثلاً: سارة — مصممة Canva", "e.g. Sara — Canva Designer")}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                    {t("المهارة / المسار", "Skill Focus")}
                  </span>
                  <input
                    type="text"
                    value={skillFocus}
                    onChange={(e) => setSkillFocus(e.target.value)}
                    maxLength={100}
                    placeholder={t("مثلاً: Excel / تسويق رقمي", "e.g. Excel / Marketing")}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                    {t("مدة الالتزام (بالأيام)", "Commitment Days")}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={commitmentDays}
                    onChange={(e) => setCommitmentDays(Number(e.target.value) || 3)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg font-mono-num focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                    {t("شهادة مجانية منجزة (اختياري)", "Free Certificate (optional)")}
                  </span>
                  <input
                    type="text"
                    value={certificateBadge}
                    onChange={(e) => setCertificateBadge(e.target.value)}
                    maxLength={120}
                    placeholder="Google GA4 / HubSpot / Edraak"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </label>
              </div>

              <label className="space-y-1 text-xs block">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                  {postType === "mentor_offer"
                    ? t("كيف يمكنك مساعدة الآخرين مجاناً؟", "How can you mentor others for free?")
                    : postType === "review_request"
                    ? t("ما الذي تريد مراجعته في ملفك أو عرضك؟", "What profile/proposal feedback do you need?")
                    : t("هدفك الواضح للأيام القادمة:", "Your concrete goal for the coming days:")}
                </span>
                <textarea
                  rows={3}
                  value={goalText}
                  onChange={(e) => setGoalText(e.target.value)}
                  maxLength={500}
                  placeholder={t(
                    "مثلاً: ألتزم بإكمال شهادة HubSpot وإرسال 3 عروض مدروسة على مستقل خلال 72 ساعة.",
                    "e.g. I commit to finishing HubSpot Inbound cert and sending 3 tailored proposals within 72h."
                  )}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </label>

              {formFeedback && (
                <div className="p-2.5 rounded-lg bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-xs text-teal-900 dark:text-teal-200">
                  {formFeedback}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {user
                  ? t("نشر في لوحة المجتمع", "Publish to Community Board")
                  : t("حفظ تعهدي محلياً", "Save Pledge Locally")}
              </button>

              {!user && (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  {t("سجّل دخول Google للتفاعل مع لوحة المجتمع", "Sign in with Google for Cloud Community")}
                </button>
              )}
            </form>
          </div>

          {/* Community Board List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {[
                  { id: "all" as const, ar: "الكل", en: "All" },
                  { id: "buddy_goal" as const, ar: "تعهدات الالتزام", en: "Buddy Goals" },
                  { id: "review_request" as const, ar: "طلبات مراجعة", en: "Review Asks" },
                  { id: "mentor_offer" as const, ar: "عروض المرشدين", en: "Mentors" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPostTypeFilter(f.id)}
                    className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                      postTypeFilter === f.id
                        ? "bg-slate-900 dark:bg-teal-700 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {t(f.ar, f.en)}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigateTab("studios")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
              >
                <MessageSquareHeart className="w-3.5 h-3.5" />
                {t("محلل الملف والعروض (AI)", "Profile & Proposal Analyzer")}
              </button>
            </div>

            {boardError && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-900 dark:text-amber-200">
                {boardError}
              </div>
            )}

            {loadingBoard ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 flex items-center justify-center gap-2 text-xs text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                <span>{t("جارٍ تحميل لوحة الرفيق والمنتورز...", "Loading community board...")}</span>
              </div>
            ) : displayedBoardItems.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-2">
                <Users className="w-8 h-8 text-slate-400 mx-auto" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t("لا توجد مشاركات معروضة حالياً", "No active posts yet")}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  {user
                    ? t(
                        "كن أول من يكتب تعهد الـ 3 أيام أو عرض إرشاد مجاني في اللوحة المجاورة.",
                        "Be the first to share a 3-day commitment pledge or a free mentor offer."
                      )
                    : t(
                        "أضف تعهدك الشخصي في النموذج المجاور (يُحفظ في جهازك)، أو سجّل الدخول بـ Google لمشاهدة ومشاركة لوحة المجتمع.",
                        "Save your personal pledge locally using the form, or sign in with Google to join the shared community board."
                      )}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {displayedBoardItems.map((item) => {
                  const isOwn =
                    item.isLocalOnly || item.ownerId === "local" || (user && item.ownerId === user.uid);
                  const typeLabel =
                    item.postType === "mentor_offer"
                      ? t("مرشد معتمد مجاني", "Free Mentor Offer")
                      : item.postType === "review_request"
                      ? t("طلب مراجعة", "Review Request")
                      : t("تعهّد رفيق", "Buddy Goal");
                  return (
                    <div
                      key={item.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {item.displayName}
                          </span>
                          <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-2 py-0.5 rounded-md">
                            {typeLabel}
                          </span>
                          {item.isLocalOnly && (
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              ({t("محلي", "Local")})
                            </span>
                          )}
                        </div>
                        <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                          {item.commitmentDays} {t("أيام", "days")} · {item.skillFocus}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {item.goalText}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                        {item.certificateBadge ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                            <Award className="w-3.5 h-3.5" />
                            {item.certificateBadge}
                          </span>
                        ) : (
                          <span />
                        )}

                        {isOwn && (
                          <div className="flex items-center gap-2">
                            {!item.isLocalOnly && user && item.ownerId === user.uid && (
                              <button
                                type="button"
                                onClick={() => void handleArchiveCloudItem(item)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {t("تم الإنجاز", "Mark Done")}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => void handleDeleteItem(item)}
                              aria-label={t("حذف المشاركة", "Delete post")}
                              className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        </div>
      )}
    </div>
  );
};
