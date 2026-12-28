export interface CuratedOpportunity {
  id: string;
  titleAr: string;
  titleEn: string;
  channelName: string;
  url: string;
  categoryAr: string;
  categoryEn: string;
  skillTags: string[];
  capitalUsd: number;
  expectedPayAr: string;
  expectedPayEn: string;
  payoutWindowAr: string;
  payoutWindowEn: string;
  actionSummaryAr: string;
  actionSummaryEn: string;
  recommendedCertName?: string;
  recommendedCertUrl?: string;
  freeOnly: true;
}

export const CURATED_OPPORTUNITIES: CuratedOpportunity[] = [
  {
    id: "opp_khamsat_canva",
    titleAr: "حزم منشورات إنستغرام وهوية سريعة للمتاجر",
    titleEn: "Instagram Post Packs for Local Shops (Canva)",
    channelName: "خمسات + مستقل",
    url: "https://khamsat.com",
    categoryAr: "تصميم ومحتوى",
    categoryEn: "Design & Content",
    skillTags: ["تصميم", "Canva", "Photopea", "مبتدئ", "سوشيال ميديا"],
    capitalUsd: 0,
    expectedPayAr: "$5 – $25 لكل حزمة",
    expectedPayEn: "$5 – $25 per pack",
    payoutWindowAr: "سحب بعد 14 يوماً من التسليم (PayPal)",
    payoutWindowEn: "Withdraw after 14-day clearance (PayPal)",
    actionSummaryAr:
      "أنشئ 3 نماذج منشورات بـ Canva لمطاعم أو عيادات محلية واعرض الخدمة بوضوح 5 منشورات بـ $10.",
    actionSummaryEn:
      "Create 3 sample Instagram posts in Canva for local shops and list a 5-post starter package for $10.",
    recommendedCertName: "Canva Design Basics (مجانية)",
    recommendedCertUrl: "https://www.canva.com/designschool/",
    freeOnly: true,
  },
  {
    id: "opp_usertesting",
    titleAr: "اختبار مواقع وتطبيقات بالصوت والشاشة",
    titleEn: "Website & App Usability Testing",
    channelName: "UserTesting",
    url: "https://www.usertesting.com/get-paid-to-test",
    categoryAr: "تجربة المستخدم UX",
    categoryEn: "UX Testing",
    skillTags: ["اختبار المواقع", "مبتدئ", "لغة إنجليزية", "UX"],
    capitalUsd: 0,
    expectedPayAr: "$10 لكل اختبار (15–20 دقيقة)",
    expectedPayEn: "$10 per 15–20 min test",
    payoutWindowAr: "دفع تلقائي بعد 14 يوماً عبر PayPal",
    payoutWindowEn: "Auto-payout after 14 days via PayPal",
    actionSummaryAr:
      "سجّل بحساب مجاني، اجتز اختبار الميكروفون التدريبي بهدوء، وتحدّث بأفكارك بصوت واضح أثناء تصفح الموقع.",
    actionSummaryEn:
      "Complete the free qualification test in a quiet room and speak your thoughts aloud clearly while browsing.",
    freeOnly: true,
  },
  {
    id: "opp_prolific",
    titleAr: "دراسات أكاديمية واستبيانات بحثية موثوقة",
    titleEn: "Verified Academic Research Studies",
    channelName: "Prolific",
    url: "https://www.prolific.com/participants",
    categoryAr: "أبحاث ودراسات",
    categoryEn: "Research Studies",
    skillTags: ["مبتدئ", "أبحاث", "لغة عربية", "لغة إنجليزية"],
    capitalUsd: 0,
    expectedPayAr: "$6 – $15 / ساعة فعلية",
    expectedPayEn: "$6 – $15 / active hour",
    payoutWindowAr: "سحب فوري عند بلوغ £6/$6 عبر PayPal",
    payoutWindowEn: "Instant cashout at £6/$6 via PayPal",
    actionSummaryAr:
      "أكمل ملفك بصدق تام 100% لأن الدراسات تُطابَق آلياً مع إجاباتك، ولا تستخدم VPN إطلاقاً.",
    actionSummaryEn:
      "Fill your About You profile 100% honestly without VPN; studies auto-match your real demographics.",
    freeOnly: true,
  },
  {
    id: "opp_gbp_local",
    titleAr: "تحسين خرائط جوجل وصفحة هبوط للأنشطة المحلية",
    titleEn: "Google Business Profile + Landing Page Outreach",
    channelName: "خرائط جوجل المحلية + Cloudflare Pages",
    url: "https://business.google.com",
    categoryAr: "تسويق ومواقع محلية",
    categoryEn: "Local Marketing & Web",
    skillTags: ["تسويق", "برمجة", "HTML/CSS", "خرائط جوجل", "SEO"],
    capitalUsd: 0,
    expectedPayAr: "$30 – $150 لكل نشاط محلي",
    expectedPayEn: "$30 – $150 per local business",
    payoutWindowAr: "تحصيل مباشر (تحويل بنكي / محلي / PayPal)",
    payoutWindowEn: "Direct client payment (Bank / Local / PayPal)",
    actionSummaryAr:
      "ابحث عن عيادة أو متجر على خرائط جوجل بلا موقع إلكتروني، صمّم له معاينة مجانية على Cloudflare Pages، واعرضها عليه.",
    actionSummaryEn:
      "Find local clinics/shops on Google Maps without a website, build a free preview on Cloudflare Pages, and pitch directly.",
    recommendedCertName: "Google Digital Garage (مجانية ومعتمدة)",
    recommendedCertUrl: "https://learndigital.withgoogle.com/digitalgarage",
    freeOnly: true,
  },
  {
    id: "opp_excel_edraak",
    titleAr: "تنظيف جداول Excel وإدخال البيانات للشركات",
    titleEn: "Excel Data Cleaning & Spreadsheet Formatting",
    channelName: "مستقل + Upwork + خمسات",
    url: "https://mostaql.com",
    categoryAr: "بيانات وإداري",
    categoryEn: "Data & Admin",
    skillTags: ["Excel", "إدخال بيانات", "تحليل بيانات", "إداري"],
    capitalUsd: 0,
    expectedPayAr: "$10 – $40 لكل ملف",
    expectedPayEn: "$10 – $40 per project",
    payoutWindowAr: "حسب منصة العمل الحر (7–14 يوماً)",
    payoutWindowEn: "Platform escrow (7–14 days)",
    actionSummaryAr:
      "أضف نموذج جدول منسق وشهادة Excel المجانية من إدراك أو Microsoft Learn في عرضك لرفع عامل الثقة.",
    actionSummaryEn:
      "Attach a cleaned spreadsheet sample and your free Microsoft Learn or Edraak badge to boost client trust.",
    recommendedCertName: "Microsoft Learn Excel / إدراك",
    recommendedCertUrl: "https://learn.microsoft.com/",
    freeOnly: true,
  },
  {
    id: "opp_preply_arabic",
    titleAr: "تدريس العربية أو تخصصك الجامعي أونلاين",
    titleEn: "Online Arabic or Subject Tutoring",
    channelName: "Preply",
    url: "https://preply.com/en/teach",
    categoryAr: "تدريس ولغات",
    categoryEn: "Tutoring & Languages",
    skillTags: ["لغة عربية", "تدريس", "لغة إنجليزية", "ترجمة"],
    capitalUsd: 0,
    expectedPayAr: "$8 – $20 / ساعة بعد التقييمات الأولى",
    expectedPayEn: "$8 – $20 / hour after initial reviews",
    payoutWindowAr: "سحب مرن عبر Payoneer أو PayPal أو Wise",
    payoutWindowEn: "Flexible withdrawal via Payoneer, PayPal, or Wise",
    actionSummaryAr:
      "صوّر فيديو تعريفي قصير (60–90 ثانية) بإضاءة واضحة وابدأ بسعر تنافسي لبناء أول 5 مراجعات.",
    actionSummaryEn:
      "Record a crisp 60–90s intro video and start with an accessible hourly rate to earn your first 5 reviews.",
    freeOnly: true,
  },
  {
    id: "opp_outlier_ai",
    titleAr: "تدقيق ومراجعة إجابات الذكاء الاصطناعي (عربي/إنجليزي)",
    titleEn: "AI Response Evaluation & Arabic Language Auditing",
    channelName: "Outlier AI",
    url: "https://outlier.ai",
    categoryAr: "تقييم AI وتقنية",
    categoryEn: "AI Training & Tech",
    skillTags: ["لغة عربية", "Python", "كتابة", "ترجمة", "تقني"],
    capitalUsd: 0,
    expectedPayAr: "$12 – $30 / ساعة حسب التخصص",
    expectedPayEn: "$12 – $30 / hr by domain",
    payoutWindowAr: "تحويل أسبوعي كل ثلاثاء عبر PayPal / AirTM",
    payoutWindowEn: "Weekly payout every Tuesday via PayPal / AirTM",
    actionSummaryAr:
      "تقدّم لمشاريع اللغة العربية أو البرمجة واقرأ قواعد التقييم بدقة قبل اجتياز اختبار التأهيل.",
    actionSummaryEn:
      "Apply for Arabic or coding evaluator tracks and study the rubric carefully before the onboarding assessment.",
    freeOnly: true,
  },
  {
    id: "opp_payhip_digital",
    titleAr: "بيع قوالب رقمية مجانية البدء (0$ اشتراك شهري)",
    titleEn: "Zero-Upfront Digital Templates Store",
    channelName: "Payhip + Canva",
    url: "https://payhip.com",
    categoryAr: "منتجات رقمية",
    categoryEn: "Digital Products",
    skillTags: ["تصميم", "Canva", "كتابة", "Excel", "محتوى"],
    capitalUsd: 0,
    expectedPayAr: "$5 – $19 لكل قالب رقمي",
    expectedPayEn: "$5 – $19 per digital pack",
    payoutWindowAr: "بدون حد أدنى ($0) فورياً إلى PayPal/Stripe",
    payoutWindowEn: "No minimum threshold ($0) direct to PayPal/Stripe",
    actionSummaryAr:
      "صمّم قالب ميزانية Excel أو مخطط دراسي بـ Canva وارفعه على Payhip بدون أي رسوم شهرية.",
    actionSummaryEn:
      "Build a budget spreadsheet or planner in Canva and upload to Payhip with zero monthly subscription fees.",
    freeOnly: true,
  },
  {
    id: "opp_domain_naming_flipping",
    titleAr: "خدمة اقتراح أسماء تجارية ودومينات متاحة (أو تجارة الدومينات)",
    titleEn: "Business Naming + Available Domain Research (or Flipping)",
    channelName: "خمسات / Fiverr / Sedo / Afternic",
    url: "https://sedo.com",
    categoryAr: "دومينات وأصول رقمية",
    categoryEn: "Domains & Digital Assets",
    skillTags: ["تسويق", "كتابة", "SEO", "مبتدئ", "دومينات"],
    capitalUsd: 0,
    expectedPayAr: "$15 – $50 لخدمة التسمية ($0) · $50 – $500 عند بيع دومين",
    expectedPayEn: "$15 – $50 for naming service ($0) · $50 – $500 per domain flip",
    payoutWindowAr: "عبر المنصة أو الضمان Escrow عند نقل الدومين",
    payoutWindowEn: "Platform escrow or Domain Escrow upon transfer",
    actionSummaryAr:
      "ابدأ ببيع قوائم من 10 أسماء متاجر مع دومينات .com متاحة وخالية من العلامات التجارية ($0)، ثم جرّب عرض دومين نظيف عبر Sedo وAfternic.",
    actionSummaryEn:
      "Start with $0 capital by selling curated lists of 10 available trademark-clean .com names, then test listing clean domains on Sedo & Afternic.",
    recommendedCertName: "Google Digital Garage (SEO والهوية الرقمية)",
    recommendedCertUrl: "https://learndigital.withgoogle.com/digitalgarage",
    freeOnly: true,
  },
  {
    id: "opp_social_brokering",
    titleAr: "الوساطة في بيع حسابات السوشيال وقنوات اليوتيوب عبر Escrow",
    titleEn: "Social Media & YouTube Channel Escrow Brokering",
    channelName: "SWAPD / Flippa / Escrow.com",
    url: "https://swapd.co",
    categoryAr: "وساطة وأصول رقمية",
    categoryEn: "Digital Asset Brokering",
    skillTags: ["تسويق", "وساطة", "يوتيوب", "تفاوض", "سوشيال ميديا"],
    capitalUsd: 0,
    expectedPayAr: "عمولة 10%–15% ($25 – $300+ لكل صفقة)",
    expectedPayEn: "10%–15% commission ($25 – $300+ per deal)",
    payoutWindowAr: "يُحرر المبلغ فور إتمام نقل الملكية (بعد 7 أيام لقنوات يوتيوب Brand)",
    payoutWindowEn: "Released upon verified transfer (7-day hold for YouTube Brand owners)",
    actionSummaryAr:
      "اعرض على أصحاب القنوات الراغبين بالبيع توثيق صفقتهم عبر وسيط Escrow معتمد (مثل SWAPD أو Flippa) واستلم عمولتك بأمان دون شراء الحساب.",
    actionSummaryEn:
      "Connect verified channel sellers and buyers through trusted Escrow marketplaces (SWAPD / Flippa) for a 10%–15% fee.",
    freeOnly: true,
  },
  {
    id: "opp_google_maps_websites",
    titleAr: "عمل خرائط جوجل للمواقع الإلكترونية والشركات + Schema المحلي",
    titleEn: "Interactive Google Maps + LocalBusiness Schema for Companies",
    channelName: "خرائط جوجل + Google My Maps + مواقع الشركات",
    url: "https://business.google.com",
    categoryAr: "خرائط ومواقع شركات",
    categoryEn: "Maps & Business Web",
    skillTags: ["خرائط جوجل", "HTML/CSS", "SEO", "برمجة", "تسويق"],
    capitalUsd: 0,
    expectedPayAr: "$30 – $120 لكل شركة (بطاقة خرائط + خريطة للموقع)",
    expectedPayEn: "$30 – $120 per company (GBP + website embed map)",
    payoutWindowAr: "دفع مباشر عند التركيب أو عبر خمسات ومستقل",
    payoutWindowEn: "Direct upon installation or via Khamsat/Mostaql",
    actionSummaryAr:
      "جهّز للشركة بطاقة Google Business Profile موثقة + خريطة تفاعلية للفروع مدمجة في موقعها الإلكتروني + كود Schema لرفع ظهورها المحلي.",
    actionSummaryEn:
      "Set up verified GBP, embed an interactive branch map on the company website, and add LocalBusiness JSON-LD Schema.",
    recommendedCertName: "HubSpot SEO Certification (مجانية)",
    recommendedCertUrl: "https://academy.hubspot.com/courses/seo-training",
    freeOnly: true,
  },
  {
    id: "opp_youtube_ai_agent",
    titleAr: "إنشاء قنوات يوتيوب وربطها مع AI Agent للنشر والمتابعة",
    titleEn: "YouTube Channels + AI Agent Automation Service",
    channelName: "YouTube Studio + n8n / Make + Gemini",
    url: "https://studio.youtube.com",
    categoryAr: "يوتيوب ووكلاء AI",
    categoryEn: "YouTube & AI Agents",
    skillTags: ["AI", "أتمتة", "يوتيوب", "محتوى", "Python", "تسويق"],
    capitalUsd: 0,
    expectedPayAr: "$50 – $150 خدمة بناء النظام للعملاء · أو عوائد قناة تراكمية",
    expectedPayEn: "$50 – $150 setup service for creators · or long-term channel RPM",
    payoutWindowAr: "عبر منصات العمل الحر لخدمة الإعداد، وشهرياً عبر AdSense بعد تأهل القناة",
    payoutWindowEn: "Per-project for setup services; monthly via AdSense once monetized",
    actionSummaryAr:
      "اربط YouTube Data API مع Gemini عبر n8n أو Make لجدولة المسودات وتوليد عناوين SEO واقتراح ردود التعليقات بمراجعة بشرية.",
    actionSummaryEn:
      "Connect YouTube Data API with Gemini via n8n/Make to draft scheduled uploads, SEO metadata, and comment reply suggestions.",
    freeOnly: true,
  },
  {
    id: "opp_telegram_bots_channels",
    titleAr: "إنشاء بوتات تيليجرام للعملاء + إدارة المجموعات والقنوات المدفوعة",
    titleEn: "Telegram Bots Building & Paid Group/Channel Monetization",
    channelName: "Telegram (@BotFather) + n8n / Python + Payhip",
    url: "https://core.telegram.org/bots",
    categoryAr: "تلجرام وبوتات",
    categoryEn: "Telegram & Bots",
    skillTags: ["تلجرام", "Python", "AI", "أتمتة", "برمجة", "تسويق"],
    capitalUsd: 0,
    expectedPayAr: "$35 – $200 لكل بوت · أو $5 – $20/شهر لاشتراكات مجموعات VIP",
    expectedPayEn: "$35 – $200 per custom bot · or $5 – $20/mo VIP group memberships",
    payoutWindowAr: "عبر منصات العمل الحر عند تسليم البوت، أو عبر Payhip / Telegram Stars",
    payoutWindowEn: "Freelance platform escrow per bot, or Payhip / Telegram Stars",
    actionSummaryAr:
      "أنشئ بوتاً عبر @BotFather واربطه مع Gemini أو كتالوج سلع عبر n8n أو Python، وبع الخدمة للمتاجر أو أنشئ قناة تخصصية تبيع ملفات Payhip واشتراكات VIP.",
    actionSummaryEn:
      "Create bots via @BotFather connected to Gemini or product catalogs via n8n/Python, or monetize a niche channel with Payhip & VIP memberships.",
    freeOnly: true,
  },
  {
    id: "opp_youtube_live_store",
    titleAr: "قنوات يوتيوب (شخصية/تجارية) + البث المباشر وربط متجر السلع",
    titleEn: "YouTube Personal/Brand Channels, Live Streaming & Store Linking",
    channelName: "YouTube Studio + OBS + Shopify / Payhip",
    url: "https://studio.youtube.com",
    categoryAr: "يوتيوب ومتاجر",
    categoryEn: "YouTube & E-Commerce",
    skillTags: ["يوتيوب", "بث مباشر", "تسويق", "متاجر", "محتوى"],
    capitalUsd: 0,
    expectedPayAr: "$35 – $120 لتأسيس قناة تجارية/بث للعملاء · أو مبيعات سلع وSuper Chat",
    expectedPayEn: "$35 – $120 client channel setup · or store sales & Super Chat",
    payoutWindowAr: "مبيعات مباشرة من اليوم الأول · وعوائد Super Chat عند 500 مشترك",
    payoutWindowEn: "Day-1 store sales · Super Chat & Live Shopping at 500 subs",
    actionSummaryAr:
      "أسس قناة تجارية (Brand Account) أو شخصية واربطها بمتجرك بوسوم UTM، أو قدّم بثاً مباشراً عبر OBS المجاني لتثبيت روابط السلع والخدمات.",
    actionSummaryEn:
      "Set up a Brand or Personal channel connected to a storefront with UTM links, or run free OBS live streams pinning store & service links.",
    recommendedCertName: "Google Digital Marketing Basics (مجانية)",
    recommendedCertUrl: "https://skillshop.exceedlms.com/student/catalog/list?category_ids=7879",
    freeOnly: true,
  },
  {
    id: "opp_google_play_apps",
    titleAr: "تصميم تطبيقات Android والنشر عبر Google Play Console وAdMob",
    titleEn: "Android App Building & Google Play Console Monetization",
    channelName: "Google Play Console + AdMob + خمسات / Upwork",
    url: "https://play.google.com/console/about/",
    categoryAr: "تطبيقات وبرمجة",
    categoryEn: "Mobile Apps & Console",
    skillTags: ["تطبيقات", "برمجة", "Flutter", "React", "تصميم", "أندرويد"],
    capitalUsd: 0,
    expectedPayAr: "$80 – $350 لتطبيق عميل (برأس مال $0) · أو عوائد AdMob/اشتراكات",
    expectedPayEn: "$80 – $350 per client app ($0 upfront) · or AdMob/IAP on own console",
    payoutWindowAr: "فوري عند تسليم تطبيق للعميل · وشهري عبر AdMob/Play Billing (حد أدنى $100 لـ AdMob)",
    payoutWindowEn: "Per client milestone · monthly via AdMob/Play Billing",
    actionSummaryAr:
      "ابدأ مجاناً ببناء تطبيقات Android بأدوات Flutter أو Capacitor للعملاء على حسابهم، ثم افتح حساب Play Console الخاص بك ($25 لمرة واحدة) والتزم باختبار 14 يوماً.",
    actionSummaryEn:
      "Start at $0 building client Android apps via Flutter or Capacitor deployed to their console, then fund your own $25 Play Console account.",
    recommendedCertName: "Android Basics by Google (مجانية)",
    recommendedCertUrl: "https://developer.android.com/courses",
    freeOnly: true,
  },
];


