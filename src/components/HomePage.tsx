import React from "react";
import {
  Bot,
  CalendarCheck,
  Compass,
  FolderKanban,
  Globe,
  GraduationCap,
  LayoutDashboard,
  PlusCircle,
  Smartphone,
  Users,
  Wallet,
  Youtube,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { SiteTab } from "./SiteAssistantWidget";
import type { StudioId } from "./StudiosHub";

interface HomePageProps {
  onNavigateTab: (tab: SiteTab) => void;
  onOpenStudio?: (studioId: StudioId) => void;
}

interface SiteSectionItem {
  id: Exclude<SiteTab, "home">;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SITE_SECTIONS: SiteSectionItem[] = [
  {
    id: "dashboard",
    titleAr: "لوحة التحكم",
    titleEn: "Dashboard",
    descAr: "ملخص التقدّم والإحصاءات والإنجازات والتصدير.",
    descEn: "Progress summary, stats, achievements, and exports.",
    icon: LayoutDashboard,
  },
  {
    id: "new",
    titleAr: "حاسبة الهدف",
    titleEn: "Goal Planner",
    descAr: "بناء خطة عملية لمدة 3 أيام برأس مال 0–5$.",
    descEn: "Build a 3-day action plan with $0–$5 capital.",
    icon: PlusCircle,
  },
  {
    id: "plan",
    titleAr: "خطتي اليومية",
    titleEn: "Daily Plan",
    descAr: "متابعة المهام اليومية والمرشد خطوة بخطوة.",
    descEn: "Follow daily tasks and step-by-step guidance.",
    icon: CalendarCheck,
  },
  {
    id: "directory",
    titleAr: "دليل المواقع",
    titleEn: "Platforms Directory",
    descAr: "منصات موثوقة مجانية البدء مع تفاصيل السحب.",
    descEn: "Verified free-to-start platforms and payout terms.",
    icon: Globe,
  },
  {
    id: "skills",
    titleAr: "مسار المهارات",
    titleEn: "Skills Path",
    descAr: "تحويل مهاراتك وبنك الأفكار والشهادات المجانية العشر.",
    descEn: "Skills roadmap, idea bank, and top 10 free certificates.",
    icon: Compass,
  },
  {
    id: "training",
    titleAr: "منطقة التدريب",
    titleEn: "Training Zone",
    descAr: "محاكي المشاريع، محلل الرفض، أدوات الصفر دولار، ومعرض الأعمال.",
    descEn: "Micro-project simulator, rejection analyzer, $0 toolkit & mock portfolio.",
    icon: GraduationCap,
  },
  {
    id: "studios",
    titleAr: "الاستوديوهات",
    titleEn: "Work Studios",
    descAr: "24 استوديو تفاعلياً (اليوتيوب + AI، الدومينات، التطبيقات، ومحلل الملف).",
    descEn: "24 interactive studios (YouTube + AI, Domains, Apps, & Profile Analyzer).",
    icon: FolderKanban,
  },
  {
    id: "community",
    titleAr: "الفرص والمجتمع",
    titleEn: "Opportunities & Buddy",
    descAr: "لوحة فرص الأسبوع ونظام الرفيق والمنتورز مجاناً 100%.",
    descEn: "Weekly opportunities board and 100%-free buddy & mentors.",
    icon: Users,
  },
  {
    id: "ledger",
    titleAr: "سجل الأرباح",
    titleEn: "Earnings Ledger",
    descAr: "تسجيل الأرباح وحساب القيمة الحقيقية للساعة.",
    descEn: "Track earnings, capital costs, and real hourly rate.",
    icon: Wallet,
  },
  {
    id: "assistant",
    titleAr: "المساعد الذكي",
    titleEn: "Smart Assistant",
    descAr: "مرشد سياقي ذكي يكتشف فجوة المهارة ويرشح شهادات مجانية.",
    descEn: "Contextual AI coach recommending free certificates & paths.",
    icon: Bot,
  },
];

interface FeaturedStudioItem {
  id: StudioId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  ctaAr: string;
  ctaEn: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FEATURED_STUDIOS: FeaturedStudioItem[] = [
  {
    id: "youtubeAi",
    titleAr: "استوديو قنوات اليوتيوب + AI Agent والسلع الرقمية",
    titleEn: "YouTube Channels + AI Agent & Digital Products Studio",
    descAr:
      "خطة متكاملة لأنواع القنوات (أطفال، تعليمي، تكنولوجي، بث مباشر، متاجر)، ربط n8n/Make للنشر والمتابعة، ومولد البرومبت.",
    descEn:
      "Full channel blueprints (Kids, Education, Tech, Live, Stores), n8n/Make AI publishing & tracking, and prompt generator.",
    ctaAr: "افتح استوديو اليوتيوب",
    ctaEn: "Open YouTube Studio",
    icon: Youtube,
  },
  {
    id: "domains",
    titleAr: "استوديو شراء وتسعير وبيع الدومينات (Sedo و Flippa)",
    titleEn: "Domain Flipping, Pricing & Escrow Studio (Sedo & Flippa)",
    descAr:
      "فاحص جودة الدومين، حاسبة صافي الربح، خطوات الإدراج في Sedo و Afternic و Flippa، ونقل الملكية الآمن عبر Escrow.",
    descEn:
      "Domain quality analyzer, net profit calculator, Sedo/Afternic/Flippa listing steps, and safe Escrow transfer.",
    ctaAr: "افتح استوديو الدومينات",
    ctaEn: "Open Domains Studio",
    icon: Globe,
  },
  {
    id: "googlePlayConsole",
    titleAr: "استوديو Google Play Console وتصميم التطبيقات",
    titleEn: "Google Play Console & App Monetization Studio",
    descAr:
      "التربح من AdMob والاشتراكات أو مسار $0 للعملاء، متطلب الـ 14 يوماً والـ $25، وحاسبة الدخل ومولد وصف ASO.",
    descEn:
      "AdMob & IAP monetization, $0 client app model, $25 fee & 14-day test guide, plus revenue & ASO generator.",
    ctaAr: "افتح استوديو التطبيقات",
    ctaEn: "Open Play Console Studio",
    icon: Smartphone,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigateTab, onOpenStudio }) => {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto py-8 md:py-14 space-y-12 animate-fade-in">
      {/* اسم الموقع وشعاره وشرح موجز له */}
      <section className="text-center space-y-4 max-w-2xl mx-auto animate-slide-up">
        <div className="mx-auto w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-xs flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/watermarked_img_15903319297956985804_1f3ddf8a.webp"
            alt={t("شعار ساعدني — خطة العمل السريع", "Help me — Quick Action Plan logo")}
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          {t("ساعدني — خطة العمل السريع", "Help me — Quick Action Plan")}
        </h1>
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {t(
            "منصة مجانية 100% لبناء خطة كسب أونلاين خلال 3 أيام برأس مال من 0 إلى 5 دولارات، مع منصات موثوقة ومسارات شهادات مجانية.",
            "A 100% free platform to plan 3-day online earning with $0–$5 capital, verified platforms, and free certificate tracks."
          )}
        </p>
      </section>

      {/* أقسام الموقع */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 text-center">
          {t("أقسام الموقع", "Sections")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SITE_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigateTab(sec.id)}
                className="card p-5 text-start space-y-2 cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {t(sec.titleAr, sec.titleEn)}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(sec.descAr, sec.descEn)}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* وصول مباشر لأبرز الاستوديوهات التفاعلية */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 text-center">
          {t("استوديوهات تفاعلية مميزة (تشغيل مباشر)", "Featured Interactive Studios (Direct Launch)")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURED_STUDIOS.map((st) => {
            const Icon = st.icon;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() =>
                  onOpenStudio ? onOpenStudio(st.id) : onNavigateTab("studios")
                }
                className="card p-5 text-start flex flex-col justify-between gap-3 cursor-pointer hover:border-teal-600/60 dark:hover:border-teal-500/60 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                    <h3 className="text-sm md:text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {t(st.titleAr, st.titleEn)}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(st.descAr, st.descEn)}
                  </p>
                </div>
                <div className="text-xs font-semibold text-teal-700 dark:text-teal-400 pt-1">
                  {t(st.ctaAr, st.ctaEn)}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
