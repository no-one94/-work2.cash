import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import {
  Archive,
  ArrowLeftRight,
  CalendarClock,
  Code2,
  Compass,
  FileSearch,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  Handshake,
  Layers,
  LayoutTemplate,
  MapPin,
  MessageSquareText,
  Rocket,
  Search,
  SearchCheck,
  Send,
  Smartphone,
  TableProperties,
  Target,
  TrendingUp,
  Users,
  Wrench,
  X,
  Youtube,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useDebounce } from "../hooks/useDebounce";
import { SkeletonLoader } from "./common/SkeletonLoader";

const WeeklyHundredTracksStudio = lazy(() =>
  import("./WeeklyHundredTracksStudio").then((m) => ({ default: m.WeeklyHundredTracksStudio }))
);
const StudentDailyPlanStudio = lazy(() =>
  import("./StudentDailyPlanStudio").then((m) => ({ default: m.StudentDailyPlanStudio }))
);
const OfferAndAuditStudio = lazy(() =>
  import("./OfferAndAuditStudio").then((m) => ({ default: m.OfferAndAuditStudio }))
);
const SpecializationsAndToolkitsStudio = lazy(() =>
  import("./SpecializationsAndToolkitsStudio").then((m) => ({
    default: m.SpecializationsAndToolkitsStudio,
  }))
);
const SkillsVsMeansStudio = lazy(() =>
  import("./SkillsVsMeansStudio").then((m) => ({ default: m.SkillsVsMeansStudio }))
);
const ClientsAndDeliveryStudio = lazy(() =>
  import("./ClientsAndDeliveryStudio").then((m) => ({ default: m.ClientsAndDeliveryStudio }))
);
const RetentionAndReferralsStudio = lazy(() =>
  import("./RetentionAndScalingStudio").then((m) => ({ default: m.RetentionAndReferralsStudio }))
);
const ScalingAndAutomationStudio = lazy(() =>
  import("./RetentionAndScalingStudio").then((m) => ({ default: m.ScalingAndAutomationStudio }))
);
const DigitalProductLaunchStudio = lazy(() =>
  import("./DigitalProductLaunchStudio").then((m) => ({ default: m.DigitalProductLaunchStudio }))
);
const OfferFlowBuilderStudio = lazy(() =>
  import("./OfferFlowAndObjectionsStudio").then((m) => ({ default: m.OfferFlowBuilderStudio }))
);
const ObjectionsAndConversionStudio = lazy(() =>
  import("./OfferFlowAndObjectionsStudio").then((m) => ({
    default: m.ObjectionsAndConversionStudio,
  }))
);
const PositioningAndIdentityStudio = lazy(() =>
  import("./PositioningAndDiagnosticStudio").then((m) => ({
    default: m.PositioningAndIdentityStudio,
  }))
);
const DiagnosticAndRecoveryStudio = lazy(() =>
  import("./PositioningAndDiagnosticStudio").then((m) => ({
    default: m.DiagnosticAndRecoveryStudio,
  }))
);
const UnifiedTrackingWorkbookStudio = lazy(() =>
  import("./UnifiedTrackingWorkbookStudio").then((m) => ({
    default: m.UnifiedTrackingWorkbookStudio,
  }))
);
const WeeklyProductionStudio = lazy(() =>
  import("./WeeklyAndVaultStudio").then((m) => ({ default: m.WeeklyProductionStudio }))
);
const KnowledgeVaultStudio = lazy(() =>
  import("./WeeklyAndVaultStudio").then((m) => ({ default: m.KnowledgeVaultStudio }))
);
const ProfileAndProposalStudio = lazy(() =>
  import("./ProfileAndProposalStudio").then((m) => ({ default: m.ProfileAndProposalStudio }))
);
const ProfileAnalyzerPage = lazy(() =>
  import("./profile-analyzer/ProfileAnalyzerPage").then((m) => ({
    default: m.ProfileAnalyzerPage,
  }))
);
const DomainFlippingStudio = lazy(() =>
  import("./DomainFlippingStudio").then((m) => ({ default: m.DomainFlippingStudio }))
);
const SocialMediaBrokeringStudio = lazy(() =>
  import("./SocialMediaBrokeringStudio").then((m) => ({
    default: m.SocialMediaBrokeringStudio,
  }))
);
const GoogleMapsWebAndBusinessStudio = lazy(() =>
  import("./GoogleMapsWebAndBusinessStudio").then((m) => ({
    default: m.GoogleMapsWebAndBusinessStudio,
  }))
);
const YouTubeAiAgentStudio = lazy(() =>
  import("./YouTubeAiAgentStudio").then((m) => ({ default: m.YouTubeAiAgentStudio }))
);
const TelegramEarningStudio = lazy(() =>
  import("./TelegramEarningStudio").then((m) => ({ default: m.TelegramEarningStudio }))
);
const GooglePlayConsoleStudio = lazy(() =>
  import("./GooglePlayConsoleStudio").then((m) => ({ default: m.GooglePlayConsoleStudio }))
);

type StudioGroupId = "all" | "quick" | "specialization" | "clients" | "products" | "management";

export type StudioId =
  | "weekly100"
  | "student510"
  | "offer"
  | "audit"
  | "specializations"
  | "skillsVsMeans"
  | "profileAnalyzer"
  | "clients"
  | "retention"
  | "scaling"
  | "product"
  | "domains"
  | "socialBrokering"
  | "googleMapsWeb"
  | "youtubeAi"
  | "telegram"
  | "googlePlayConsole"
  | "offerflow"
  | "objections"
  | "positioning"
  | "diagnostic"
  | "workbook"
  | "weekly"
  | "vault";

interface StudioEntry {
  id: StudioId;
  group: Exclude<StudioGroupId, "all">;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STUDIO_GROUPS: Array<{
  id: StudioGroupId;
  labelAr: string;
  labelEn: string;
}> = [
  { id: "all", labelAr: "الكل (24 أداة)", labelEn: "All (24)" },
  { id: "quick", labelAr: "الربح السريع", labelEn: "Quick Earning" },
  { id: "specialization", labelAr: "التخصص والأدوات", labelEn: "Specializations" },
  { id: "clients", labelAr: "العملاء والتوسع", labelEn: "Clients & Growth" },
  { id: "products", labelAr: "المنتجات والعروض", labelEn: "Products & Offers" },
  { id: "management", labelAr: "الإدارة والمتابعة", labelEn: "Management" },
];

const STUDIOS_LIST: StudioEntry[] = [
  {
    id: "weekly100",
    group: "quick",
    titleAr: "مسارات الـ 100$ الأسبوعية",
    titleEn: "$100/Week Quick Tracks",
    descAr: "3 مسارات عملية بأقل من $5 (HTML، بايثون، Photopea)",
    descEn: "3 practical tracks under $5 capital",
    icon: Target,
  },
  {
    id: "student510",
    group: "quick",
    titleAr: "خطة الطالب ($5–$10 يومياً)",
    titleEn: "Student Daily Plan ($5–$10)",
    descAr: "5 مسارات مرنة بين المحاضرات + حاسبة المصاريف",
    descEn: "5 flexible campus tracks + budget calculator",
    icon: GraduationCap,
  },
  {
    id: "offer",
    group: "quick",
    titleAr: "بناء عرض خدمة جاهز للبيع",
    titleEn: "Sellable Offer Builder",
    descAr: "تجهيز إعلان منظم ونطاق السعر وشروط الدفع",
    descEn: "Structured ad copy, scope, and payment terms",
    icon: FileText,
  },
  {
    id: "audit",
    group: "quick",
    titleAr: "تدقيق المشروع وقياس 7 أيام",
    titleEn: "Project Audit & 7-Day Metrics",
    descAr: "فحص 5 نقاط وتسجيل الملاحظات ونتائج التحويل",
    descEn: "5-point UX audit and before/after tracker",
    icon: SearchCheck,
  },
  {
    id: "skillsVsMeans",
    group: "specialization",
    titleAr: "المهارات مقابل وسائل الكسب + خرائط جوجل",
    titleEn: "Skills vs Channels + GBP + CLAUDE.md",
    descAr: "التمييز التفاعلي، دليل خرائط جوجل، CLAUDE.md، والتعلم $0",
    descEn: "Interactive mapper, GBP guide, CLAUDE.md & $0 learning",
    icon: ArrowLeftRight,
  },
  {
    id: "specializations",
    group: "specialization",
    titleAr: "التخصصات وأدوات الأتمتة و48 ساعة",
    titleEn: "Specializations & 48h Automation",
    descAr: "علم النفس، العربية، الهندسة، الجرافيك، البرمجة والأكواد الجاهزة",
    descEn: "5 fields + ready Apps Script & Python kits",
    icon: Code2,
  },
  {
    id: "profileAnalyzer",
    group: "clients",
    titleAr: "محلل الملف وعامل الثقة ومولد العروض",
    titleEn: "Profile Analyzer & Proposal Generator",
    descAr: "فحص نبذتك، حساب عامل الثقة، وترشيح شهادات مجانية + صياغة عروض",
    descEn: "Trust Factor audit, free cert suggestions & tailored proposals",
    icon: FileSearch,
  },
  {
    id: "clients",
    group: "clients",
    titleAr: "إدارة العملاء والتسعير والتسليم",
    titleEn: "Clients, Pricing & Delivery",
    descAr: "استلام متطلبات العميل، تقسيم الدفعات، ونماذج الرد",
    descEn: "Client brief, milestones & delivery templates",
    icon: Handshake,
  },
  {
    id: "retention",
    group: "clients",
    titleAr: "الاحتفاظ والتوصيات وبنك الإثباتات",
    titleEn: "Retention, Referrals & Proof Bank",
    descAr: "تحويل العميل لطلبات متكررة وتوثيق النتائج",
    descEn: "Repeat orders and proof library",
    icon: Gift,
  },
  {
    id: "scaling",
    group: "clients",
    titleAr: "التوسع والأتمتة ورفع الأسعار",
    titleEn: "Scaling, Automation & Pricing",
    descAr: "بناء الأصول القابلة لإعادة البيع وتدرج التسعير",
    descEn: "Reusable templates & pricing tiers",
    icon: TrendingUp,
  },
  {
    id: "product",
    group: "products",
    titleAr: "إطلاق منتج رقمي متكامل",
    titleEn: "Digital Product Launch",
    descAr: "تجهيز ملفات القالب، README، وتسعير Payhip/Gumroad",
    descEn: "Package template, README & Payhip pricing",
    icon: Rocket,
  },
  {
    id: "domains",
    group: "products",
    titleAr: "تجارة وبيع الدومينات (Sedo و Flippa)",
    titleEn: "Domain Flipping (Sedo, Flippa & Afternic)",
    descAr: "دليل 6 مراحل: الاختيار، الفحص، الشراء، التسعير، العرض على Sedo و Flippa والتسليم عبر Escrow",
    descEn: "6-stage playbook: selection, buying, pricing, Sedo/Flippa/Afternic listing & Escrow",
    icon: Globe,
  },
  {
    id: "socialBrokering",
    group: "products",
    titleAr: "الوسيط لبيع الحسابات وقنوات اليوتيوب",
    titleEn: "Social & YouTube Escrow Brokering",
    descAr: "دليل الوساطة ($0 رأس مال، عمولة 10%–15%)، SWAPD/Flippa، وقاعدة 7 أيام",
    descEn: "5-stage $0 Escrow brokering guide, SWAPD/Flippa & 7-day transfer rule",
    icon: Users,
  },
  {
    id: "googleMapsWeb",
    group: "quick",
    titleAr: "خرائط جوجل للمواقع والشركات",
    titleEn: "Google Maps for Businesses & Sites",
    descAr: "توثيق GBP + تضمين الخرائط التفاعلية ومولد كود Schema وiframe للمواقع",
    descEn: "GBP setup + live website map embed & LocalBusiness Schema generator",
    icon: MapPin,
  },
  {
    id: "youtubeAi",
    group: "products",
    titleAr: "قنوات يوتيوب بأنواعها + البث المباشر + AI Agent",
    titleEn: "YouTube Channels, Live + Store & AI Agent",
    descAr: "شخصية، تجارية، بث مباشر، أطفال، تعليمي، ربط بموقع سلع، سلع رقمية + n8n/Make",
    descEn: "Personal, Brand, Live Streaming, Store & Digital Funnels + AI Agent",
    icon: Youtube,
  },
  {
    id: "telegram",
    group: "products",
    titleAr: "الكسب من التلجرام والبوتات خطوة بخطوة",
    titleEn: "Telegram Channels, Groups & Bots Studio",
    descAr: "قنوات 50%، مجموعات VIP، إدارة مجتمعات، وبوتات @BotFather مع كود Python جاهز",
    descEn: "50% ad share, VIP groups, community admin & @BotFather + Python bot generator",
    icon: Send,
  },
  {
    id: "googlePlayConsole",
    group: "products",
    titleAr: "حساب Google Play Console وتصميم التطبيقات",
    titleEn: "Google Play Console & App Design",
    descAr: "AdMob والاشتراكات + مسار $0 للعملاء، رسوم $25، اختبار 14 يوماً، وحاسبة ASO",
    descEn: "AdMob, IAP, $0 client apps path, $25 fee & 14-day test guide + ASO generator",
    icon: Smartphone,
  },
  {
    id: "offerflow",
    group: "products",
    titleAr: "مسار العرض وتحويل الزائر",
    titleEn: "Offer Flow & Page Conversion",
    descAr: "ترتيب صفحة العرض بهدف واحد واضح",
    descEn: "Single-goal landing flow builder",
    icon: LayoutTemplate,
  },
  {
    id: "objections",
    group: "products",
    titleAr: "معالجة الاعتراضات والتحويل",
    titleEn: "Objections & Conversion",
    descAr: "ردود جاهزة على اعتراض السعر والتردد",
    descEn: "Calm replies for price & scope objections",
    icon: MessageSquareText,
  },
  {
    id: "positioning",
    group: "management",
    titleAr: "التموضع والهوية التنافسية",
    titleEn: "Positioning & Identity",
    descAr: "تحديد الفئة المستهدفة وميزة العرض في جملة",
    descEn: "Define niche audience & value proposition",
    icon: Compass,
  },
  {
    id: "diagnostic",
    group: "management",
    titleAr: "التشخيص وحل الأعطال",
    titleEn: "Diagnostic & Recovery",
    descAr: "فحص أسباب بطء المبيعات وإصلاح الاختناقات",
    descEn: "Troubleshoot low conversion bottlenecks",
    icon: Wrench,
  },
  {
    id: "workbook",
    group: "management",
    titleAr: "دفتر المتابعة الموحد (4 ألسنة)",
    titleEn: "Unified Tracking Workbook",
    descAr: "مهام أسبوعية، سجل مالي، عملاء، وأرشفة + تصدير CSV",
    descEn: "Weekly tasks, finance, clients, vault + CSV",
    icon: TableProperties,
  },
  {
    id: "weekly",
    group: "management",
    titleAr: "نظام الإنتاج الأسبوعي",
    titleEn: "Weekly Production System",
    descAr: "تجهيز دفعة المحتوى الأسبوعية ومراجعة الأداء",
    descEn: "Batch weekly content & review",
    icon: CalendarClock,
  },
  {
    id: "vault",
    group: "management",
    titleAr: "الأرشفة والنسخ الاحتياطي",
    titleEn: "Knowledge Vault & Backups",
    descAr: "حفظ الأكواد والأصول الرقمية بأمان",
    descEn: "Organize assets & backup logs",
    icon: Archive,
  },
];

export interface StudioNavigationSignal {
  id: StudioId;
  seq: number;
}

interface StudiosHubProps {
  initialStudioSignal?: StudioNavigationSignal | null;
}

export const StudiosHub: React.FC<StudiosHubProps> = ({ initialStudioSignal = null }) => {
  const { t } = useLanguage();
  const [activeGroup, setActiveGroup] = useState<StudioGroupId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery.trim().toLowerCase(), 200);
  const [activeStudioId, setActiveStudioId] = useState<StudioId>(
    initialStudioSignal?.id ?? "weekly100"
  );
  const [profileStudioMode, setProfileStudioMode] = useState<"analyzer" | "proposal">("analyzer");
  const [catalogExpanded, setCatalogExpanded] = useState<boolean>(!initialStudioSignal);
  const studioWorkspaceRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!initialStudioSignal) return;
    const exists = STUDIOS_LIST.some((s) => s.id === initialStudioSignal.id);
    if (!exists) return;
    setActiveGroup("all");
    setSearchQuery("");
    setActiveStudioId(initialStudioSignal.id);
    setCatalogExpanded(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [initialStudioSignal]);

  const filteredStudios = STUDIOS_LIST.filter((s) => {
    const groupMatch = activeGroup === "all" || s.group === groupIdMatch(activeGroup);
    if (!groupMatch) return false;
    if (!debouncedSearch) return true;
    return (
      s.titleAr.toLowerCase().includes(debouncedSearch) ||
      s.titleEn.toLowerCase().includes(debouncedSearch) ||
      s.descAr.toLowerCase().includes(debouncedSearch) ||
      s.descEn.toLowerCase().includes(debouncedSearch)
    );
  });

  function groupIdMatch(grp: StudioGroupId) {
    return grp;
  }

  const currentStudio =
    STUDIOS_LIST.find((s) => s.id === activeStudioId) ?? filteredStudios[0] ?? STUDIOS_LIST[0];
  const CurrentStudioIcon = currentStudio.icon;

  const handleSelectGroup = (groupId: StudioGroupId) => {
    setActiveGroup(groupId);
    if (groupId !== "all") {
      const firstInGroup = STUDIOS_LIST.find((s) => s.group === groupId);
      if (firstInGroup) {
        setActiveStudioId(firstInGroup.id);
      }
    }
  };

  const handleSelectStudioCard = (id: StudioId) => {
    setActiveStudioId(id);
    window.setTimeout(() => {
      studioWorkspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Compact Active Studio Header when Catalog is Collapsed, or Full 24-Studio Catalog */}
      {!catalogExpanded ? (
        <section className="card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 shrink-0">
              <CurrentStudioIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                {t("الاستوديو النشط الآن", "Active Studio")}
              </div>
              <h1 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
                {t(currentStudio.titleAr, currentStudio.titleEn)}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCatalogExpanded(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>{t("عرض وتبديل جميع الاستوديوهات (24)", "Browse All 24 Studios")}</span>
          </button>
        </section>
      ) : (
        <section className="card p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
                <Layers className="w-4 h-4" />
                <span>
                  {t(
                    "منصة الاستوديوهات الموحدة · تحميل ذكي عند الطلب",
                    "Unified Studios Hub · On-Demand Lazy Loading"
                  )}
                </span>
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {t("الاستوديوهات العملية الـ 24 (في مكان واحد منظم)", "All 24 Practical Studios in One Hub")}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t(
                  "ابحث بالاسم أو اختر الفئة لفتح الاستوديو المناسب لمرحلتك.",
                  "Search by name or filter by category to launch the studio you need."
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              {/* Search Input */}
              <div className="relative flex-1 lg:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("ابحث باسم الاستوديو...", "Search studio by name...")}
                  aria-label={t("بحث عن استوديو", "Search studio")}
                  className="w-full ps-9 pe-8 py-2.5 min-h-[42px] text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={t("مسح البحث", "Clear search")}
                    className="absolute top-1/2 -translate-y-1/2 end-2.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setCatalogExpanded(false)}
                className="px-3.5 py-2.5 min-h-[42px] text-xs font-bold rounded-xl bg-slate-900 dark:bg-teal-700 text-white hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t("تركيز على الاستوديو", "Focus Active Studio")}
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            {STUDIO_GROUPS.map((grp) => {
              const active = activeGroup === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => handleSelectGroup(grp.id)}
                  className={`px-4 py-2 min-h-[40px] text-xs md:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-slate-900 dark:bg-teal-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {t(grp.labelAr, grp.labelEn)}
                </button>
              );
            })}
          </div>

          {/* 3-Column Desktop / 1-Column Mobile Card Grid */}
          {filteredStudios.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
              {t("لم يُعثر على استوديو مطابق لبحثك.", "No studio matched your search.")}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
              {filteredStudios.map((st) => {
                const Icon = st.icon;
                const selected = currentStudio.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSelectStudioCard(st.id)}
                    className={`text-start p-4 rounded-xl border transition-all cursor-pointer space-y-1.5 min-h-[92px] ${
                      selected
                        ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 dark:border-teal-500 shadow-sm"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          selected ? "text-teal-700 dark:text-teal-400" : "text-slate-500 dark:text-slate-400"
                        }`}
                      />
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                        {t(st.titleAr, st.titleEn)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t(st.descAr, st.descEn)}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Lazy-Loaded Active Studio */}
      <div ref={studioWorkspaceRef} className="scroll-mt-20">
        <Suspense fallback={<SkeletonLoader label={t("جارٍ تجهيز الاستوديو...", "Loading studio...")} />}>
        {currentStudio.id === "weekly100" && <WeeklyHundredTracksStudio />}
        {currentStudio.id === "student510" && <StudentDailyPlanStudio />}
        {currentStudio.id === "offer" && <OfferAndAuditStudio initialMode="offer" hideInternalNav />}
        {currentStudio.id === "audit" && <OfferAndAuditStudio initialMode="audit" hideInternalNav />}
        {currentStudio.id === "skillsVsMeans" && <SkillsVsMeansStudio />}
        {currentStudio.id === "specializations" && <SpecializationsAndToolkitsStudio />}
        {currentStudio.id === "profileAnalyzer" && (
          <div className="space-y-4">
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setProfileStudioMode("analyzer")}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  profileStudioMode === "analyzer"
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                {t("محلل الملف الشخصي (AI)", "AI Profile Analyzer")}
              </button>
              <button
                type="button"
                onClick={() => setProfileStudioMode("proposal")}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  profileStudioMode === "proposal"
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                {t("مولد العروض وعامل الثقة", "Proposal Generator & Trust Factor")}
              </button>
            </div>

            {profileStudioMode === "analyzer" ? (
              <ProfileAnalyzerPage />
            ) : (
              <ProfileAndProposalStudio />
            )}
          </div>
        )}
        {currentStudio.id === "clients" && <ClientsAndDeliveryStudio />}
        {currentStudio.id === "retention" && <RetentionAndReferralsStudio />}
        {currentStudio.id === "scaling" && <ScalingAndAutomationStudio />}
        {currentStudio.id === "product" && <DigitalProductLaunchStudio />}
        {currentStudio.id === "domains" && <DomainFlippingStudio />}
        {currentStudio.id === "socialBrokering" && <SocialMediaBrokeringStudio />}
        {currentStudio.id === "googleMapsWeb" && <GoogleMapsWebAndBusinessStudio />}
        {currentStudio.id === "youtubeAi" && <YouTubeAiAgentStudio />}
        {currentStudio.id === "telegram" && <TelegramEarningStudio />}
        {currentStudio.id === "googlePlayConsole" && <GooglePlayConsoleStudio />}
        {currentStudio.id === "offerflow" && <OfferFlowBuilderStudio />}
        {currentStudio.id === "objections" && <ObjectionsAndConversionStudio />}
        {currentStudio.id === "positioning" && <PositioningAndIdentityStudio />}
        {currentStudio.id === "diagnostic" && <DiagnosticAndRecoveryStudio />}
        {currentStudio.id === "workbook" && <UnifiedTrackingWorkbookStudio />}
        {currentStudio.id === "weekly" && <WeeklyProductionStudio />}
        {currentStudio.id === "vault" && <KnowledgeVaultStudio />}
        </Suspense>
      </div>
    </div>
  );
};
