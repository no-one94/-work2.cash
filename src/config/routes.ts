export const SITE_ORIGIN = "https://work2.cash";

export type AppRouteTab =
  | "home"
  | "dashboard"
  | "plan"
  | "directory"
  | "skills"
  | "training"
  | "ledger"
  | "new"
  | "studios"
  | "community"
  | "assistant";

export interface SiteRouteConfig {
  id: AppRouteTab;
  slug: string;
  path: string;
  labelAr: string;
  labelEn: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: string;
}

export const SITE_ROUTES: SiteRouteConfig[] = [
  {
    id: "home",
    slug: "",
    path: "/",
    labelAr: "الرئيسية",
    labelEn: "Home",
    titleAr: "ساعدني — خطة العمل السريع والكسب أونلاين برأس مال $0–$5",
    titleEn: "Help me — Fast 3-Day Online Earning Plan ($0–$5 Capital)",
    descriptionAr:
      "منصة عربية عملية لبناء خطة كسب خلال 3 أيام برأس مال من 0 إلى 5 دولارات عبر أكثر من 135 منصة موثوقة و24 استوديو تفاعلي مجاني.",
    descriptionEn:
      "Build a practical 3-day online earning roadmap with $0–$5 capital across 135+ verified platforms and 24 interactive free studios.",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    id: "directory",
    slug: "directory",
    path: "/directory/",
    labelAr: "دليل المواقع",
    labelEn: "Platforms",
    titleAr: "دليل 135+ منصة موثوقة للعمل الحر والسحب المحلي — ساعدني",
    titleEn: "135+ Trusted Freelance & Earning Platforms — Help me",
    descriptionAr:
      "تصفح أكثر من 135 منصة عمل حر ومهام مصغرة ومواقع تعليم هندسة وأدوات ذكاء اصطناعي موثوقة مع فلاتر المنطقة وطرق السحب والرادار الصريح للمخاطر.",
    descriptionEn:
      "Explore 135+ verified freelance, micro-task, engineering learning, and AI tool platforms with region filters, payout details, and scam radar.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    id: "skills",
    slug: "skills",
    path: "/skills/",
    labelAr: "مسار المهارات",
    labelEn: "Skills",
    titleAr: "مسار المهارات وبنك الأفكار والشهادات المجانية — ساعدني",
    titleEn: "Skills Roadmap, Idea Bank & Free Certificates — Help me",
    descriptionAr:
      "اكتشف أنسب طريق كسب لمهاراتك مع بنك الأفكار المربوط بالشهادات المجانية وخريطة الـ 4 أسابيع ومصنع الخدمات لبدء العمل بدون رأس مال.",
    descriptionEn:
      "Match your skills with profitable online paths, a free-certificate idea bank, a 4-week roadmap, and a service arbitrage factory.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    id: "studios",
    slug: "studios",
    path: "/studios/",
    labelAr: "الاستوديوهات",
    labelEn: "Studios",
    titleAr: "24 استوديو تفاعلي لإدارة المشاريع واليوتيوب والدومينات — ساعدني",
    titleEn: "24 Interactive Freelance, YouTube & Domain Studios — Help me",
    descriptionAr:
      "استخدم 24 استوديو عملياً مجانياً: استوديو الدومينات (Sedo/Flippa)، يوتيوب + AI، محلل الملف والعروض، خرائط جوجل، والتلجرام والبوتات.",
    descriptionEn:
      "Use 24 free interactive studios including Domain Flipping (Sedo/Flippa), YouTube + AI, Profile & Proposal Analyzer, Google Maps, and Telegram.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    id: "training",
    slug: "training",
    path: "/training/",
    labelAr: "منطقة التدريب",
    labelEn: "Training",
    titleAr: "منطقة التدريب: محاكي المشاريع ومحلل الرفض — ساعدني",
    titleEn: "Training Zone: Project Simulator & Rejection Analyzer — Help me",
    descriptionAr:
      "تدرّب مجاناً بلا مخاطر مالية عبر محاكي المشاريع المصغرة، محلل العروض المرفوضة، صندوق أدوات الصفر دولار، ومولد معرض الأعمال.",
    descriptionEn:
      "Practice risk-free with micro-project simulations, proposal rejection analysis, a $0 toolkit, and a quick portfolio generator.",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    id: "community",
    slug: "community",
    path: "/community/",
    labelAr: "الفرص والمجتمع",
    labelEn: "Community",
    titleAr: "لوحة فرص الأسبوع ونظام الرفيق والمنتورز — ساعدني",
    titleEn: "Weekly Opportunities & Accountability Buddy — Help me",
    descriptionAr:
      "تابع فرص الأسبوع المطابقة لمهاراتك وانضم لنظام الرفيق والمنتورز المجاني بالكامل للالتزام بتحقيق خطتك وزيادة فرص قبولك.",
    descriptionEn:
      "Track weekly skill-matched opportunities and join the free accountability buddy and mentor program to stay on track.",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    id: "new",
    slug: "planner",
    path: "/planner/",
    labelAr: "حاسبة الهدف",
    labelEn: "Planner",
    titleAr: "حاسبة الهدف: أنشئ خطة كسب 3 أيام برأس مال $0–$5 — ساعدني",
    titleEn: "Goal Planner: Build Your 3-Day $0–$5 Earning Plan — Help me",
    descriptionAr:
      "أدخل هدفك المالي العاجل ومهاراتك ووسيلة السحب المفضلة لتحصل على خطة تنفيذية مخصصة مقسمة على 3 أيام برأس مال لا يتجاوز 5 دولارات.",
    descriptionEn:
      "Enter your target amount, skills, and payout preference to generate a customized 3-day action plan with $0–$5 capital.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "assistant",
    slug: "assistant",
    path: "/assistant/",
    labelAr: "المساعد الذكي",
    labelEn: "Assistant",
    titleAr: "المساعد الذكي ومطابق المهارات ودرع الحماية — ساعدني",
    titleEn: "AI Coach, Skill Matcher & Scam Shield — Help me",
    descriptionAr:
      "استشر بوت ساعدني الذكي لتحليل مهاراتك واختيار أنسب المنصات المجانية والشهادات المعتمدة وفحص العروض المشبوهة بدرع الحماية.",
    descriptionEn:
      "Consult the contextual coach to match your skills, discover free certificates, and check suspicious offers with Scam Shield.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    id: "dashboard",
    slug: "dashboard",
    path: "/dashboard/",
    labelAr: "لوحة التحكم",
    labelEn: "Dashboard",
    titleAr: "لوحة التحكم وتتبع التقدم والشارات — ساعدني",
    titleEn: "Dashboard, Progress Ring & Achievements — Help me",
    descriptionAr:
      "راقب إجمالي أرباحك وصافي الدخل والخطوات المكتملة ونظام الشارات والمستويات مع إمكانية التصدير الكامل JSON وCSV وتقارير PDF.",
    descriptionEn:
      "Monitor total earnings, net profit, completed steps, badges, and levels with full JSON, CSV, and PDF report exports.",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "plan",
    slug: "plan",
    path: "/plan/",
    labelAr: "خطتي اليومية",
    labelEn: "Daily Plan",
    titleAr: "خطتي اليومية ومتابعة التنفيذ خطوة بخطوة — ساعدني",
    titleEn: "Daily Plan & Step-by-Step Execution Workspace — Help me",
    descriptionAr:
      "نفّذ خطة الـ 3 أيام خطوة بخطوة مع القوالب الجاهزة للنسخ ونصائح تجنب الرفض والمرشد الشخصي المدمج لكل خطوة.",
    descriptionEn:
      "Execute your 3-day roadmap step by step with copy-ready templates, verification tips, and an integrated step coach.",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    id: "ledger",
    slug: "ledger",
    path: "/ledger/",
    labelAr: "سجل الأرباح",
    labelEn: "Earnings",
    titleAr: "سجل الأرباح وحاسبة القيمة الحقيقية للساعة — ساعدني",
    titleEn: "Earnings Ledger & Real Hourly Worth Calculator — Help me",
    descriptionAr:
      "سجّل دخلك ورأس المال المستخدم يومياً واحسب القيمة الحقيقية لساعة عملك مع مقارنة صافي الربح وتصدير السجل بسهولة.",
    descriptionEn:
      "Log daily earnings and capital costs, compute your real hourly rate, and export your financial summary.",
    changefreq: "monthly",
    priority: "0.7",
  },
];

export function getRouteByTab(tab: AppRouteTab): SiteRouteConfig {
  return SITE_ROUTES.find((route) => route.id === tab) ?? SITE_ROUTES[0];
}

export function getTabPath(tab: AppRouteTab): string {
  return getRouteByTab(tab).path;
}

export function resolveTabFromPath(pathname: string): AppRouteTab {
  const cleaned = pathname.replace(/\/+$/, "").toLowerCase();
  if (!cleaned || cleaned === "/index.html") {
    return "home";
  }
  const match = SITE_ROUTES.find((route) => route.slug && cleaned === `/${route.slug}`);
  return match ? match.id : "home";
}
