import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  ExternalLink,
  Layers,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Workflow,
  Youtube,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const YT_CHECKS_KEY = "saedni_youtube_ai_checks_v1";
const YT_QUEUE_KEY = "saedni_yt_queue_v1";

interface QueueVideoItem {
  id: string;
  title: string;
  channelTypeId: string;
  funnelTarget: string;
  status: "draft" | "review" | "scheduled";
}

const DEFAULT_QUEUE_ITEMS: QueueVideoItem[] = [
  {
    id: "q_1",
    title: "شرح أهم 5 أدوات مجانية لإدارة وقت العمل الحر (+ قالب Notion مجاني)",
    channelTypeId: "digital",
    funnelTarget: "Payhip Template ($9)",
    status: "review",
  },
  {
    id: "q_2",
    title: "تجربة عملية: أتمتة تلخيص تعليقات العملاء عبر Gemini API + n8n",
    channelTypeId: "tech",
    funnelTarget: "SaaS Affiliate + Automation Kit",
    status: "scheduled",
  },
];

interface StageDef {
  id: number;
  shortAr: string;
  shortEn: string;
  titleAr: string;
  titleEn: string;
}

const STAGES: StageDef[] = [
  {
    id: 1,
    shortAr: "أنواع القنوات والكسب",
    shortEn: "Channel Types & Money",
    titleAr: "1. أنواع قنوات اليوتيوب وكيف تربح من كل نوع (بما فيها ربط المتاجر والسلع)",
    titleEn: "1. YouTube Channel Types & How Each One Monetizes",
  },
  {
    id: 2,
    shortAr: "تأسيس القناة والخدمات",
    shortEn: "Setup & Services",
    titleAr: "2. التأسيس الصحيح للقناة ومخطط ربطها بموقع السلع أو المنتجات الرقمية",
    titleEn: "2. Channel Foundation & Website/Store Conversion Funnel",
  },
  {
    id: 3,
    shortAr: "ربط AI Agent",
    shortEn: "AI Agent Link",
    titleAr: "3. كيف يرتبط AI Agent بالقناة للنشر والمتابعة (n8n / Make + YouTube API)",
    titleEn: "3. Connecting an AI Agent for Publishing & Monitoring",
  },
  {
    id: 4,
    shortAr: "مولد البرومبت",
    shortEn: "Prompt Builder",
    titleAr: "4. مولّد أمر التشغيل (System Prompt) حسب نوع قناتك",
    titleEn: "4. Custom AI Agent System Prompt by Channel Type",
  },
  {
    id: 5,
    shortAr: "حاسبة العائد",
    shortEn: "Earnings Planner",
    titleAr: "5. حاسبة الدخل المركّب (AdSense + مبيعات المتجر/السلع الرقمية + الأتمتة)",
    titleEn: "5. Multi-Stream Earnings Planner (Ads + Store/Digital + Setup)",
  },
  {
    id: 6,
    shortAr: "السياسات والأمان",
    shortEn: "YPP & COPPA Rules",
    titleAr: "6. شروط التربح (500 / 1,000 مشترك) وقواعد يوتيوب وCOPPA",
    titleEn: "6. YPP Thresholds, COPPA & AI Policy Checklist",
  },
];

interface ChannelTypeDetail {
  id: string;
  labelAr: string;
  labelEn: string;
  rpmRange: string;
  startBudgetAr: string;
  startBudgetEn: string;
  howItWorksAr: string;
  howItWorksEn: string;
  monetizationAr: string[];
  monetizationEn: string[];
  firstVideoIdeaAr: string;
  firstVideoIdeaEn: string;
  criticalRuleAr: string;
  criticalRuleEn: string;
}

const CHANNEL_TYPES: ChannelTypeDetail[] = [
  {
    id: "kids",
    labelAr: "قنوات الأطفال",
    labelEn: "Kids & Family",
    rpmRange: "$0.30 – $1.50 RPM",
    startBudgetAr: "$0 (رسوم مجانية / Canva / صوت واضح)",
    startBudgetEn: "$0 (Canva / clean narration)",
    howItWorksAr:
      "محتوى ترفيهي أو تعليمي مبسط للأطفال (تعليم الحروف والألوان، قصص مصورة قبل النوم، ألغاز بصرية، تجارب منزلية آمنة). يعتمد النجاح فيه على التكرار العالي للمشاهدة وبناء سلسلة شخصيات مألوفة.",
    howItWorksEn:
      "Simple visual stories, alphabet/color lessons, and safe family activities built on high repeat watch time.",
    monetizationAr: [
      "إعلانات يوتيوب (عائد الألف أقل بسبب قيود الأطفال، لكن حجم المشاهدات ضخم جداً عند التوسع).",
      "بيع منتجات رقمية للآباء والأمهات عبر رابط في قناة موازية أو متجر مخصص للآباء (دفاتر تلوين PDF، بطاقات تعليمية، قصص مطبوعة عبر Payhip أو الطباعة عند الطلب).",
      "تراخيص وتعاون مع دور نشر وتطبيقات تعليمية بعد نمو القناة.",
    ],
    monetizationEn: [
      "AdSense volume (lower RPM due to restricted targeted ads, offset by high repeat views).",
      "Parent-focused digital packs (printable coloring books, flashcards PDF on Payhip/Etsy).",
      "Educational app sponsorships targeted at parents.",
    ],
    firstVideoIdeaAr: "«رحلة تعلم الأرقام والألوان للأطفال — قصة قصيرة تفاعلية في 4 دقائق».",
    firstVideoIdeaEn: "Interactive 4-minute colors & numbers story for toddlers.",
    criticalRuleAr:
      "تنبيه قانون COPPA: يجب تحديد القناة/الفيديو كـ «مخصص للأطفال» إذا كان موجهاً لهم؛ يتم إيقاف التعليقات والإعلانات المخصصة تلقائياً لحماية الطفل، كما يُمنع وضع روابط شراء مباشرة للأطفال.",
    criticalRuleEn:
      "COPPA Law: You MUST mark kid-directed videos as 'Made for Kids'. Personalized ads & comments are disabled automatically; direct purchase links must target parents only.",
  },
  {
    id: "education",
    labelAr: "تعليمي وشروحات",
    labelEn: "Educational & Skills",
    rpmRange: "$1.50 – $5.00 RPM",
    startBudgetAr: "$0 (تسجيل شاشة OBS + شرائح Canva)",
    startBudgetEn: "$0 (OBS screen capture + Canva slides)",
    howItWorksAr:
      "شرح مهارات عملية أو مناهج دراسية أو برامج مطلوبة (Excel، اللغة الإنجليزية، التصميم، البرمجة، أو تلخيص مفاهيم معقدة في 6–10 دقائق واضحة).",
    howItWorksEn:
      "Clear 6–10 min tutorials teaching practical skills (Excel, languages, coding, study summaries).",
    monetizationAr: [
      "إعلانات AdSense بمعدل احتفاظ جيد لأن المشاهد يتابع الشرح للنهاية.",
      "الربح من اليوم الأول (0 مشترك) ببيع ملخصات PDF، جداول جاهزة، أو دورات مصغرة على Payhip.",
      "تسويق بالعمولة لمنصات تعليمية أو برامج + استقبال طلبات دروس خصوصية/استشارات.",
    ],
    monetizationEn: [
      "AdSense with high retention from search traffic.",
      "Day-1 revenue (0 subs) selling study PDFs, Notion/Excel templates on Payhip.",
      "Course platform affiliates + 1-on-1 tutoring bookings.",
    ],
    firstVideoIdeaAr: "«شرح أهم 10 دوال في Excel لتنظيم عملك في 8 دقائق (+ تحميل ملف التطبيق مجاناً/مدفوع)».",
    firstVideoIdeaEn: "Top 10 Excel functions in 8 minutes (+ downloadable practice workbook).",
    criticalRuleAr:
      "ركّز على عناوين البحث (How-to) لأنها تجلب مشاهدات مستمرة لسنوات دون الاعتماد على الترند المؤقت.",
    criticalRuleEn:
      "Focus on evergreen search queries ('How to...') so older videos generate views and sales for years.",
  },
  {
    id: "tech",
    labelAr: "تكنولوجي وذكاء اصطناعي",
    labelEn: "Tech, Apps & AI",
    rpmRange: "$3.00 – $12.00+ RPM",
    startBudgetAr: "$0 (أدوات مجانية + تسجيل شاشة)",
    startBudgetEn: "$0 (Free tools + screen demos)",
    howItWorksAr:
      "مراجعة برامج، مقارنة أدوات ذكاء اصطناعي، شروحات حلول تقنية، أو مراجعات هواتف وملحقات. يُعد من أعلى المجالات ربحية لأن المعلنين (شركات برمجيات وأجهزة) يدفعون مبالغ كبيرة للوصول لهذا الجمهور.",
    howItWorksEn:
      "Software/AI walkthroughs, SaaS comparisons, and hardware reviews—one of YouTube's highest-paying ad niches.",
    monetizationAr: [
      "أعلى عوائد AdSense مقارنةً بالترفيه والمحتوى العام.",
      "التسويق بالعمولة لبرامج SaaS (عمولات متكررة 20%–30% شهرياً عن كل مشترك عبر رابطك).",
      "رعايات مدفوعة من شركات التطبيقات + بيع حزم برومبتات وأدوات أتمتة جاهزة.",
    ],
    monetizationEn: [
      "Top-tier AdSense RPM driven by tech & software advertisers.",
      "Recurring SaaS affiliate commissions (20%–30% monthly per referral).",
      "Paid software sponsorships + selling automation kits/prompts.",
    ],
    firstVideoIdeaAr: "«أفضل 5 أدوات ذكاء اصطناعي مجانية تنجز عملك في نصف الوقت (تجربة عملية)».",
    firstVideoIdeaEn: "5 Free AI tools tested live: cut your weekly workload in half.",
    criticalRuleAr:
      "اذكر بوضوح أي رابط أفلييت (تنويه شفاف) ولا تروّج لأداة لم تجربها بنفسك حتى لا تفقد ثقة المتابعين.",
    criticalRuleEn:
      "Always disclose affiliate links transparently and demo every tool honestly on screen.",
  },
  {
    id: "ecommerce",
    labelAr: "ربط القناة بموقع بيع سلع",
    labelEn: "Channel + E-Commerce Store",
    rpmRange: "ربح المبيعات + AdSense",
    startBudgetAr: "$0 – $5 (أو متجر قائم / دروبشيبينغ / محلي)",
    startBudgetEn: "$0 – $5 (Existing shop / dropship / local store)",
    howItWorksAr:
      "تحويل القناة إلى «واجهة عرض حية» لمتجرك الإلكتروني (سلة، زد، Shopify، WooCommerce، أو موقع مخصص). كل فيديو يستعرض منتجاً يحل مشكلة، فتح صندوق، أو مقارنة بين خيارين ثم يحيل المشاهد مباشرة لصفحة الشراء.",
    howItWorksEn:
      "Turn the channel into a live storefront engine for Shopify, WooCommerce, Salla, or your custom product website.",
    monetizationAr: [
      "هامش ربح بيع السلعة مباشرة (مثلاً $10–$40 ربح صافي لكل طلب دون عمولة إعلانات ممولة).",
      "تفعيل ميزة YouTube Shopping (ربط المتجر ووسم المنتجات أسفل الفيديو) فور بلوغ 500 مشترك في الدول المدعومة.",
      "الربح من اليوم الأول بوضع رابط صفحة المنتج المختصر في السطر الأول من الوصف + أول تعليق مثبت + رمز خصم خاص بالمشاهدين.",
    ],
    monetizationEn: [
      "Direct product profit margin per sale without paying daily ad spend.",
      "YouTube Shopping product tagging on videos once eligible (500+ subs in supported regions).",
      "Day-1 sales via first-line description links, pinned comments, and video-exclusive coupon codes.",
    ],
    firstVideoIdeaAr: "«تجربة حقيقية: كيف تحل هذه الأداة مشكلة [كذا]؟ + رابط الطلب مع كود خصم القناة».",
    firstVideoIdeaEn: "Real test: solving [problem] in 3 minutes + direct store link & viewer code.",
    criticalRuleAr:
      "استخدم روابط تتبع UTM في كل فيديو (مثل ?utm_source=youtube&utm_campaign=vid1) لتعرف أي حلقة تجلب لك المبيعات الفعلية، ولا تستخدم روابط غير آمنة.",
    criticalRuleEn:
      "Add clean UTM tags (?utm_source=youtube) to measure which exact video converts buyers.",
  },
  {
    id: "digital",
    labelAr: "بيع السلع الرقمية",
    labelEn: "Digital Products Funnel",
    rpmRange: "هامش ربح ~90% + AdSense",
    startBudgetAr: "$0 (Payhip / Gumroad + Canva / Sheets)",
    startBudgetEn: "$0 (Payhip / Gumroad + Canva / Sheets)",
    howItWorksAr:
      "أذكى نموذج للمبتدئ برأس مال $0: تشرح في الفيديو 80% من الحل مجاناً، وتعرض في آخر دقيقتين «الأداة أو القالب الجاهز» الذي يوفر على المشاهد ساعات من العمل مقابل $5–$25.",
    howItWorksEn:
      "Zero-inventory model: teach 80% of the solution for free, then offer the ready-to-use template/kit for $5–$25.",
    monetizationAr: [
      "ربح فوري من أول فيديو حتى لو كان لديك 50 مشاهدة مستهدفة فقط (5 مبيعات × $12 = $60).",
      "لا مخزون ولا شحن ولا مرتجعات؛ المنصة (Payhip مثلاً) تسلم الملف تلقائياً للعميل وتدفع لـ PayPal.",
      "جمع إيميلات المشترين والمهتمين عبر هدية مجانية (Lead Magnet) لإطلاق منتجات لاحقة.",
    ],
    monetizationEn: [
      "Instant cashflow even with small targeted views (5 sales × $12 = $60).",
      "Zero inventory or shipping; Payhip delivers files automatically upon checkout.",
      "Build an email list with a free starter checklist for repeat product launches.",
    ],
    firstVideoIdeaAr: "«كيف تدير ميزانيتك ومهامك في ملف واحد؟ (الشرح الكامل + رابط القالب الجاهز في الوصف)».",
    firstVideoIdeaEn: "How to track budget & weekly tasks in one sheet (+ ready template link).",
    criticalRuleAr:
      "اجعل الفيديو مفيداً حتى لمن لا يشتري القالب؛ فالشعور بالمنفعة المجانية هو ما يدفع المشاهد للشراء ثقةً بك.",
    criticalRuleEn:
      "Give genuine standalone value first—viewers buy templates because your free explanation earned their trust.",
  },
  {
    id: "faceless",
    labelAr: "قصص ووثائقيات بدون ظهور",
    labelEn: "Faceless Storytelling",
    rpmRange: "$1.20 – $4.50 RPM",
    startBudgetAr: "$0 (ميكروفون الهاتف + Kdenlive / CapCut + Pexels)",
    startBudgetEn: "$0 (Phone mic + Kdenlive/CapCut + Pexels)",
    howItWorksAr:
      "قنوات سردية أو وثائقية (تاريخ، قصص شركات، اقتصاد مبسّط، أو غرائب علمية) بصوت بشري واضح أو صوت ذكي مدعوم بمونتاج بصري جذاب دون ظهور الوجه أمام الكاميرا.",
    howItWorksEn:
      "Narrated documentaries, business stories, or science explainers using stock footage & motion text without showing your face.",
    monetizationAr: [
      "عائد AdSense جيد لأن الفيديوهات التي تتجاوز 8 دقائق تسمح بوضع فواصل إعلانية متعددة.",
      "تفعيل عضويات القناة (Channel Memberships) وSuper Thanks للحلقات الحصرية.",
      "بناء جمهور كبير يمكن توجيهه لاحقاً لمتجر كتب/أدوات أو خدمات رعاية.",
    ],
    monetizationEn: [
      "Mid-roll AdSense revenue on 8–20 min deep-dive episodes.",
      "Channel Memberships & Super Thanks for bonus episodes.",
      "Sponsor integrations once episodes average 10K+ steady views.",
    ],
    firstVideoIdeaAr: "«القصة الكاملة لصعود وسقوط [شركة/حدث تاريخي] في 10 دقائق».",
    firstVideoIdeaEn: "The untold rise and fall of [company/event] in 10 minutes.",
    criticalRuleAr:
      "استخدم مقاطع فيديو وموسيقى مرخصة مجاناً (Pexels, Pixabay, مكتبة يوتيوب الصوتية) ولا تقتطع من أفلام أو قنوات أخرى بلا تعليق تحليلي أصلي.",
    criticalRuleEn:
      "Use copyright-safe footage (Pexels, YouTube Audio Library) to prevent Content ID claims.",
  },
  {
    id: "livestream",
    labelAr: "البث المباشر على يوتيوب",
    labelEn: "YouTube Live Streaming",
    rpmRange: "Super Chat + مبيعات حية + AdSense",
    startBudgetAr: "$0 (OBS Studio مجاني + إنترنت مستقر)",
    startBudgetEn: "$0 (Free OBS Studio + stable internet)",
    howItWorksAr:
      "تقديم بثوث مباشرة تفاعلية: جلسات أسئلة وأجوبة، شرح عملي مباشر، تغطية عروض متجر تجاري (Live Shopping)، مراجعة أعمال المتابعين، أو بث تعليمي أسبوعي يبني ولاءً فورياً أسرع من الفيديوهات المسجلة.",
    howItWorksEn:
      "Interactive live sessions: Q&A coaching, live tutorials, store product demos (Live Shopping), or community streams that build high real-time buyer trust.",
    monetizationAr: [
      "الربح من 0 مشترك: تثبيت رابط متجر السلع أو منتج رقمي أو رابط دفع Payhip/حجز استشارة في أول تعليق مثبت أثناء البث (مع كود خصم ينتهي بنهاية البث!).",
      "عند 500 مشترك (YPP المرحلة 1): تفعيل Super Chat وSuper Stickers (رسائل مدفوعة مميزة يرسلها المشاهدون) + ميزة التسوق المباشر Live Shopping.",
      "عند 1,000 مشترك: عوائد إعلانات البث المباشر وإعلانات إعادة المشاهدة (VOD) بعد انتهاء البث.",
    ],
    monetizationEn: [
      "Day-1 (0 subs): Pin store/Payhip product links & limited-time live discount codes in live chat.",
      "At 500 subs (YPP Phase 1): Super Chat, Super Stickers, and pinned Live Shopping products.",
      "At 1,000 subs: Live pre-roll/mid-roll ads plus VOD AdSense replay earnings.",
    ],
    firstVideoIdeaAr: "«بث تفاعلي 30 دقيقة: أجب عن أسئلتكم + عرض عملي للأداة/المنتج مع خصم مباشر للمتابعين».",
    firstVideoIdeaEn: "30-min Live Q&A + live product/service demo with stream-only viewer offer.",
    criticalRuleAr:
      "متطلبات التفعيل الرسمية: توثيق القناة برقم هاتف + انتظار 24 ساعة عند أول تفعيل للبث، وعدم وجود مخالفات بث نشطة. البث من الكمبيوتر عبر OBS متاح من 0 مشترك، بينما البث من تطبيق الجوال يتطلب عادةً 50+ مشتركاً.",
    criticalRuleEn:
      "Official activation: verify phone number and wait 24h on first enable. Desktop OBS works from 0 subs, whereas mobile app live streaming typically requires 50+ subscribers.",
  },
  {
    id: "personal_vs_brand",
    labelAr: "قناة شخصية مقابل تجارية",
    labelEn: "Personal vs Commercial Channel",
    rpmRange: "رعايات + B2B + متجر + AdSense",
    startBudgetAr: "$0 (إنشاء Brand Account مجاني داخل Google)",
    startBudgetEn: "$0 (Free Google Brand Account)",
    howItWorksAr:
      "القناة الشخصية ترتبط باسمك الشخصي وتمنحك علاقة ثقة مباشرة مع الجمهور (مثالية للمدربين والمستقلين وصناع المحتوى). أما القناة التجارية (Brand Account) فتُدار كأصل تجاري رسمي لشركة أو متجر مع إمكانية إضافة مديرين ومحررين بصلاحيات محددة.",
    howItWorksEn:
      "Personal channels center on creator trust (ideal for freelancers & educators). Commercial/Brand Accounts operate under a company/store name with multi-manager permissions.",
    monetizationAr: [
      "القناة الشخصية: عقود رعاية شخصية، بيع استشارات ودورات مصغرة، وجلب عملاء للعمل الحر بسرعة بفضل الظهور البشري أو الصوت الشخصي.",
      "القناة التجارية (Brand Account): تحويل الزوار لموقع الشركة التجاري وبيع السلع المادية/الخدمات، وزيادة قيمة القناة عند الرغبة في بيعها كأصل تجاري لاحقاً عبر Escrow.",
      "إمكانية تقديم خدمة «تأسيس وترحيل قناة تجارية (Brand Account)» للشركات والمتاجر على خمسات ومستقل.",
    ],
    monetizationEn: [
      "Personal Channel: Creator sponsorships, paid coaching/courses, and inbound freelance clients.",
      "Commercial/Brand Channel: Storefront product sales, multi-team workflows without sharing main Google passwords, and higher asset resale value.",
      "Offer 'Brand Account setup & store linking' as a $35–$100 freelance service.",
    ],
    firstVideoIdeaAr: "«لماذا أسسنا [اسم المشروع/المتجر]؟ جولة في خدماتنا وكيف نساعدك في حل [مشكلة العميل]».",
    firstVideoIdeaEn: "Welcome to [Brand/Channel]: how our solutions solve [customer pain point].",
    criticalRuleAr:
      "إذا كنت تبني قناة لمتجر أو مشروع مستقبلي، أنشئها دائماً بصيغة Brand Account (وليس كحساب شخصي مرتبط ببريدك الأساسي فقط) لتسهيل إضافة محررين أو ربطها بموقع تجاري أو نقل ملكيتها بأمان مستقبلاً.",
    criticalRuleEn:
      "Always create store/company channels as a Google Brand Account so you can assign team roles safely without sharing your primary login credentials.",
  },
];

const YPP_CHECKLIST = [
  {
    id: "yt_draft_mode",
    textAr: "الـ AI Agent يرفع الفيديو بصيغة Private / Draft أولاً ولا ينشره علنياً قبل مراجعتك البشرية للصوت والحقائق.",
    textEn: "AI Agent uploads as Private/Draft first so a human reviews audio & accuracy before public release.",
  },
  {
    id: "yt_disclosure",
    textAr: "تفعيل خيار «محتوى معدّل أو مولّد» في YouTube Studio عند استخدام أصوات أو مشاهد واقعية بالذكاء الاصطناعي.",
    textEn: "Enabled YouTube Studio 'Altered or synthetic content' disclosure when applicable.",
  },
  {
    id: "yt_coppa_check",
    textAr: "ضبط إعداد الجمهور بدقة (مخصص للأطفال أم لا) التزاماً بقانون COPPA وعدم استهداف الأطفال بروابط شراء مباشرة.",
    textEn: "Configured Audience ('Made for Kids' vs General) accurately per COPPA rules.",
  },
  {
    id: "yt_original",
    textAr: "كل فيديو يضيف قيمة تحريرية وسرداً فريداً (غير منسوخ حرفياً من قناة أخرى أو شرائح مكررة مملة).",
    textEn: "Each video offers original commentary, structure, and clean pacing (no mass-produced spam).",
  },
  {
    id: "yt_store_disclosure",
    textAr: "وضع تنويه شفاف عند وجود روابط تسويق بالعمولة أو متجرك، مع إضافة وسوم UTM لتتبع مبيعات كل فيديو.",
    textEn: "Disclosed affiliate/store links transparently and tagged URLs with UTM parameters.",
  },
];

export const YouTubeAiAgentStudio: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  const [activeStage, setActiveStage] = useState(1);
  const [selectedTypeId, setSelectedTypeId] = useState<string>("digital");
  const [nicheName, setNicheName] = useState("شروحات أدوات العمل الحر + بيع قوالب رقمية");
  const [audienceLang, setAudienceLang] = useState("العربية");
  const [monthlyViewsK, setMonthlyViewsK] = useState(40);
  const [rpmUsd, setRpmUsd] = useState(2.2);
  const [productSalesCount, setProductSalesCount] = useState(8);
  const [productProfitUsd, setProductProfitUsd] = useState(12);
  const [setupServiceDeals, setSetupServiceDeals] = useState(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [automationEngine, setAutomationEngine] = useState<"n8n" | "make" | "api_script">("n8n");
  const [publishMode, setPublishMode] = useState<"private_qc" | "scheduled">("private_qc");
  const [newVideoTitle, setNewVideoTitle] = useState("");
  const [newFunnelTarget, setNewFunnelTarget] = useState("Payhip Digital Pack ($12)");

  const [queueItems, setQueueItems] = useState<QueueVideoItem[]>(() => {
    try {
      const raw = localStorage.getItem(YT_QUEUE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as QueueVideoItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return DEFAULT_QUEUE_ITEMS;
    } catch {
      return DEFAULT_QUEUE_ITEMS;
    }
  });

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(YT_CHECKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(YT_QUEUE_KEY, JSON.stringify(queueItems));
    } catch {
      // ignore
    }
  }, [queueItems]);

  useEffect(() => {
    try {
      localStorage.setItem(YT_CHECKS_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAddQueueItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newVideoTitle.trim();
    if (!trimmed) return;
    const item: QueueVideoItem = {
      id: `q_${Date.now()}`,
      title: trimmed,
      channelTypeId: selectedTypeId,
      funnelTarget: newFunnelTarget.trim() || "AdSense + Store Link",
      status: publishMode === "private_qc" ? "draft" : "scheduled",
    };
    setQueueItems((prev) => [item, ...prev]);
    setNewVideoTitle("");
  };

  const handleCycleQueueStatus = (id: string) => {
    setQueueItems((prev) =>
      prev.map((q) => {
        if (q.id !== id) return q;
        const nextStatus: QueueVideoItem["status"] =
          q.status === "draft" ? "review" : q.status === "review" ? "scheduled" : "draft";
        return { ...q, status: nextStatus };
      })
    );
  };

  const handleDeleteQueueItem = (id: string) => {
    setQueueItems((prev) => prev.filter((q) => q.id !== id));
  };

  const selectedType =
    CHANNEL_TYPES.find((c) => c.id === selectedTypeId) ?? CHANNEL_TYPES[0];

  const agentPromptText = useMemo(() => {
    const typeLabel = isEn ? selectedType.labelEn : selectedType.labelAr;
    if (isEn) {
      return `Role: You are an automated YouTube Channel Producer & Conversion Agent.
Channel Type: ${typeLabel}
Niche: "${nicheName}" (Language: ${audienceLang})

Tasks per Video:
1. Research 1 high-intent, copyright-safe topic tailored to "${typeLabel}".
2. Output JSON with:
   - "title": Curiosity + clear benefit (<60 chars)
   - "hook_15s": Strong opening statement for the first 15 seconds
   - "script": Structured narration (5–8 mins, factual, non-repetitive, includes natural CTA if linking a store or digital product)
   - "description": 1st-line store/product CTA link with UTM tag + SEO summary + timestamps + transparent affiliate/AI disclaimer
   - "tags": 10 relevant search keywords
   - "pinned_comment": Engaging question + clean link to the featured resource
3. Upload via YouTube Data API v3 strictly with privacyStatus="private" for human QC review.
4. Weekly Follow-up: Fetch CTR & Average View Duration from YouTube Analytics API, identify drop-off points, and draft polite, varied replies for viewer comments.`;
    }
    return `الدور: أنت وكيل ذكاء اصطناعي متخصص في إدارة ونشر ومتابعة قناة يوتيوب.
نوع القناة: ${typeLabel}
التخصص: "${nicheName}" (بلغة: ${audienceLang})

المهام التسلسلية لكل حلقة:
1. اقتراح موضوع أسبوعي عالي البحث خالٍ من حقوق الطبع ويناسب جمهور (${typeLabel}).
2. إخراج ملف JSON منظم يتضمن:
   - "title": عنوان واضح وجذاب أقل من 60 حرفاً
   - "hook_15s": جملة خطاف قوية لأول 15 ثانية
   - "script": سكريبت سردي منظم (5–8 دقائق، موثوق، غير مكرر، يدمج عرض السلعة أو المنتج الرقمي بشكل طبيعي ومفيد)
   - "description": السطر الأول لرابط المتجر/المنتج مع وسم UTM + ملخص SEO + فصول الفيديو (Timestamps) + تنويه شفاف
   - "tags": 10 كلمات بحث دقيقة
   - "pinned_comment": سؤال تفاعلي + الرابط المختصر في أول تعليق مثبت
3. عند الربط عبر YouTube Data API v3: ارفع المسودة دائماً بحالة privacyStatus="private" للمراجعة البشرية قبل النشر العام.
4. المتابعة الأسبوعية: قراءة نسبة النقر (CTR) ومتوسط مدة المشاهدة وتجهيز ردود ذكية متنوعة على تعليقات المشاهدين.`;
  }, [nicheName, audienceLang, selectedType, isEn]);

  const pipelineJsonConfig = useMemo(() => {
    const payload = {
      automationEngine,
      channelType: selectedTypeId,
      niche: nicheName,
      language: audienceLang,
      youtubeDataApiV3: {
        privacyStatus: publishMode === "private_qc" ? "private" : "private_scheduled",
        notifySubscribers: true,
        madeForKids: selectedTypeId === "kids",
      },
      utmTracking: `?utm_source=youtube&utm_medium=ai_agent&utm_campaign=${selectedTypeId}`,
      queuedEpisodes: queueItems.slice(0, 5).map((q) => ({
        title: q.title,
        funnelTarget: q.funnelTarget,
        status: q.status,
      })),
    };
    return JSON.stringify(payload, null, 2);
  }, [automationEngine, selectedTypeId, nicheName, audienceLang, publishMode, queueItems]);

  const monthlyAdSense = Math.round(monthlyViewsK * rpmUsd * 100) / 100;
  const productSalesIncome = Math.round(productSalesCount * productProfitUsd * 100) / 100;
  const setupServiceIncome = setupServiceDeals * 75;
  const totalMonthlyPotential =
    Math.round((monthlyAdSense + productSalesIncome + setupServiceIncome) * 100) / 100;

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const currentStage = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <section className="card p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
              <Youtube className="w-4 h-4" />
              <span>
                {t(
                  "دليل قنوات اليوتيوب بأنواعها + ربط المتاجر والسلع + AI Agent",
                  "YouTube Channel Types + Store/Digital Linking + AI Agent"
                )}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t(
                "إنشاء قنوات يوتيوب بأنواعها وكيفية الكسب منها وربطها مع AI Agent",
                "YouTube Channel Blueprints, Monetization Models & AI Agent Automation"
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {t(
                "شرح مفصل لكل نوع قناة (أطفال، تعليمي، تكنولوجي، قصص، ربط بموقع سلع، أو بيع سلع رقمية) وطرق الكسب من 0 مشترك حتى تفعيل الأرباح، مع أتمتة النشر والمتابعة عبر وكيل AI.",
                "Detailed breakdown of every channel type (Kids, Education, Tech, Store Showcase, Digital Products, Faceless), Day-1 monetization before AdSense, and AI Agent publishing."
              )}
            </p>
          </div>
          <div className="shrink-0 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-center">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {t("توافق سياسات يوتيوب", "Policy Readiness")}
            </div>
            <div className="text-lg font-extrabold font-mono-num text-teal-700 dark:text-teal-400">
              {checkedIds.length} / {YPP_CHECKLIST.length}
            </div>
          </div>
        </div>

        {/* 6 Sequential Stage Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {STAGES.map((st) => {
            const active = activeStage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStage(st.id)}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-start cursor-pointer border ${
                  active
                    ? "bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600 shadow-sm"
                    : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <span className="block opacity-75 text-[10px]">
                  {t(`المرحلة ${st.id}`, `Stage ${st.id}`)}
                </span>
                <span className="block truncate">{t(st.shortAr, st.shortEn)}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="card p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t(currentStage.titleAr, currentStage.titleEn)}
          </h3>
          <span className="text-xs font-semibold font-mono-num text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            {activeStage} / 6
          </span>
        </div>

        {/* STAGE 1: Interactive 6 Channel Types Explorer */}
        {activeStage === 1 && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {CHANNEL_TYPES.map((typeItem) => {
                const selected = typeItem.id === selectedType.id;
                return (
                  <button
                    key={typeItem.id}
                    type="button"
                    onClick={() => setSelectedTypeId(typeItem.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                      selected
                        ? "bg-teal-700 text-white border-teal-700 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    {t(typeItem.labelAr, typeItem.labelEn)}
                  </button>
                );
              })}
            </div>

            {/* Active Channel Type Detail Card */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                <h4 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {t(selectedType.labelAr, selectedType.labelEn)}
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-mono font-mono-num font-bold text-teal-700 dark:text-teal-400">
                    {selectedType.rpmRange}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t(selectedType.startBudgetAr, selectedType.startBudgetEn)}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs md:text-sm">
                <div className="space-y-3">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                      {t("آلية عمل هذا النوع:", "How This Channel Type Works:")}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {t(selectedType.howItWorksAr, selectedType.howItWorksEn)}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="text-xs font-bold text-teal-700 dark:text-teal-400">
                      {t("مثال لأول فيديو تبدأ به:", "First Video Example:")}
                    </div>
                    <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                      {t(selectedType.firstVideoIdeaAr, selectedType.firstVideoIdeaEn)}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      {t("كيف يتم الكسب المالي من هذا النوع؟", "Exact Monetization Streams:")}
                    </div>
                    <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                      {(isEn ? selectedType.monetizationEn : selectedType.monetizationAr).map(
                        (point, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {point}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                    <strong className="block mb-0.5">
                      {t("قاعدة أو تنبيه حاسم:", "Critical Rule:")}
                    </strong>
                    {t(selectedType.criticalRuleAr, selectedType.criticalRuleEn)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: Foundation + Store / Digital Product Funnel */}
        {activeStage === 2 && (
          <div className="space-y-5 text-xs md:text-sm">
            {/* Funnel: Channel -> Store / Digital Product */}
            <div className="p-5 rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/20 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-sm md:text-base">
                <ShoppingBag className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <span>
                  {t(
                    "آلية ربط قناة اليوتيوب بموقع يعرض سلعاً أو ببيع السلع الرقمية (الربح من 0 مشترك)",
                    "How to Connect Any YouTube Channel to a Store or Digital Products (Earn from 0 Subs)"
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {[
                  {
                    step: "1",
                    titleAr: "الخطاف والمشكلة",
                    titleEn: "1. Hook & Pain Point",
                    bodyAr: "اجعل عنوان الفيديو والمقدمة يعالجان مشكلة حقيقية يبحث عنها المشتري (وليس استعراضاً مملاً للمنتج فقط).",
                    bodyEn: "Frame the video around solving the buyer's exact pain point, not a dry product ad.",
                  },
                  {
                    step: "2",
                    titleAr: "عرض السلعة كحل",
                    titleEn: "2. Natural Demo (20%)",
                    bodyAr: "اعرض السلعة المادية (فتح/تجربة) أو القالب الرقمي أثناء الشرح كأداة توفّر الوقت، واذكر أن الرابط بالوصف.",
                    bodyEn: "Demo the physical product or digital template naturally mid-video as the time-saving shortcut.",
                  },
                  {
                    step: "3",
                    titleAr: "جسر التحويل للرابط",
                    titleEn: "3. Conversion Bridge",
                    bodyAr: "ضع رابط المتجر أو Payhip في السطر الأول من الوصف + أول تعليق مثبت + شاشة النهاية + YouTube Shopping عند 500 مشترك.",
                    bodyEn: "Place store/Payhip URL in description line 1, pinned comment, end screen, and YouTube Shopping.",
                  },
                  {
                    step: "4",
                    titleAr: "القياس والتكرار",
                    titleEn: "4. Track with UTM",
                    bodyAr: "أضف وسم UTM للرابط لتعرف أي فيديو حقق أعلى مبيعات فتنتج 5 حلقات مشابهة له.",
                    bodyEn: "Use UTM parameters to see which episodes actually sell and double down on winning topics.",
                  },
                ].map((box) => (
                  <div
                    key={box.step}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"
                  >
                    <div className="font-bold text-teal-700 dark:text-teal-400">
                      {t(box.titleAr, box.titleEn)}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t(box.bodyAr, box.bodyEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-2">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("خيارات ربط القناة بموقع بيع سلع", "Storefront & Digital Platform Options")}
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "سلع رقمية ($0 شهرياً): Payhip أو Gumroad أو Lemon Squeezy (تسليم تلقائي للملفات فور الدفع).",
                      "Digital goods ($0/mo): Payhip, Gumroad, or Lemon Squeezy for instant file delivery."
                    )}
                  </li>
                  <li>
                    {t(
                      "سلع مادية ومتاجر: Shopify أو WooCommerce أو سلة/زد — وتُربط رسمياً بـ YouTube Shopping لعرض السعر تحت الفيديو.",
                      "Physical stores: Shopify, WooCommerce, or local stores—connectable to YouTube Shopping."
                    )}
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 space-y-2">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("بيع خدمة «تأسيس وأتمتة القناة» للغير ($50–$150)", "Sell Channel & AI Agent Setup ($50–$150)")}
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "أصحاب المتاجر والشركات يريدون قناة تعرض منتجاتهم مع نظام AI يجهز الوصف والجدولة والردود دون توظيف فريق كامل.",
                      "Store owners pay $50–$150 to connect their product videos with an AI Agent SEO & scheduling pipeline."
                    )}
                  </li>
                  <li>
                    {t(
                      "يمكنك عرض هذه الخدمة على مستقل وخمسات وUpwork برأس مال $0.",
                      "Offer this directly on Mostaql, Khamsat, or Upwork with zero upfront cost."
                    )}
                  </li>
                </ul>
              </div>
            </div>

            {/* Personal Channel vs Commercial Brand Channel + Live Shopping */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("الفرق العملي: قناة شخصية vs قناة تجارية (Brand Account)", "Personal Channel vs Commercial Brand Account")}
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "القناة الشخصية: مثالية للعمل الحر وبناء اسم شخصي (Personal Brand) وجلب عملاء استشارات وخدمات بسرعة.",
                      "Personal Channel: Best for freelancers and solo experts building personal trust and inbound leads."
                    )}
                  </li>
                  <li>
                    {t(
                      "القناة التجارية (Brand Account): ترتبط بهوية الشركة أو المتجر وتسمح بإضافة مديرين ومحرّرين عبر أذونات آمنة دون كشف كلمة مرور Gmail الأساسي.",
                      "Commercial Brand Account: Built for stores/companies; supports multiple managers with separate roles and safer store/asset continuity."
                    )}
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("الكسب من البث المباشر (YouTube Live + Live Shopping)", "Live Streaming Revenue (Super Chat & Live Shopping)")}
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "بث مجاني من 0 مشترك عبر الكمبيوتر (OBS Studio) بعد توثيق الهاتف والانتظار 24 ساعة للتفعيل الأول.",
                      "Free desktop OBS streaming from 0 subs after phone verification and initial 24h activation wait."
                    )}
                  </li>
                  <li>
                    {t(
                      "ربط البث بالمتجر: ثبّت رابط المنتج وكود خصم خاص بالبث في الدردشة الحية، وفعل Super Chat وLive Shopping عند 500 مشترك.",
                      "Pin store links & live-only coupon codes in chat from Day 1; unlock Super Chat & Live Shopping at 500 subs."
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: AI Agent Architecture */}
        {activeStage === 3 && (
          <div className="space-y-4 text-xs md:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {[
                {
                  step: "1",
                  titleAr: "المُشغّل (Trigger)",
                  titleEn: "1. Trigger (Drive / Sheet)",
                  descAr: "تضع فكرة أو فيديو خام في Google Sheets أو مجلد Google Drive فيلتقطه n8n أو Make.com تلقائياً.",
                  descEn: "Drop a topic row in Google Sheets or raw clip in Drive; n8n/Make detects it automatically.",
                },
                {
                  step: "2",
                  titleAr: "عقل الـ Agent (Gemini)",
                  titleEn: "2. AI Brain (Gemini API)",
                  descAr: "يحلل الموضوع ويكتب السكريبت + عنوان SEO + الوصف مع رابط متجرك + التوقيت الزمني + 10 وسوم.",
                  descEn: "Generates structured script, SEO title, description with UTM store link, timestamps & tags.",
                },
                {
                  step: "3",
                  titleAr: "النشر الآمن (YouTube API)",
                  titleEn: "3. Safe Draft Upload",
                  descAr: "عبر YouTube Data API v3 المجاني، يرفع الفيديو والوصف كـ Private أو مجدولاً لتراجعه وتضغط نشر.",
                  descEn: "Uploads video + metadata via free YouTube Data API v3 strictly as Private/Scheduled for QC.",
                },
                {
                  step: "4",
                  titleAr: "المتابعة (Follow-up)",
                  titleEn: "4. Monitoring & Replies",
                  descAr: "يقرأ يومياً التعليقات الجديدة وأرقام المشاهدات ويكتب ردوداً مقترحة وتقريراً أسبوعياً في تلجرام/إيميل.",
                  descEn: "Monitors new comments + weekly Analytics CTR/retention and sends summary + reply drafts.",
                },
              ].map((node) => (
                <div
                  key={node.step}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-2"
                >
                  <div className="flex items-center gap-2 font-bold text-teal-700 dark:text-teal-400">
                    <Workflow className="w-4 h-4" />
                    <span>{t(node.titleAr, node.titleEn)}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(node.descAr, node.descEn)}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Channel Auto-Publishing Queue & Pipeline Configurator */}
            <div className="p-5 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                  <Calendar className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  <span>
                    {t(
                      "مُدير جدول النشر التلقائي وربط أداة الذكاء الاصطناعي",
                      "Interactive AI Auto-Publishing Queue & Pipeline Config"
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("yt_pipeline_json", pipelineJsonConfig)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                >
                  {copiedKey === "yt_pipeline_json" ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedKey === "yt_pipeline_json"
                      ? t("تم نسخ JSON", "JSON Copied")
                      : t("نسخ إعداد n8n / Make JSON", "Copy n8n / Make JSON")}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("أداة الربط والأتمتة", "Automation Engine")}
                  </span>
                  <select
                    value={automationEngine}
                    onChange={(e) =>
                      setAutomationEngine(e.target.value as "n8n" | "make" | "api_script")
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  >
                    <option value="n8n">n8n Workflow + Gemini + YouTube API v3</option>
                    <option value="make">Make.com Scenario (1,000 free ops/mo)</option>
                    <option value="api_script">Python / Apps Script + YouTube Data API</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("سياسة الرفع التلقائي", "Upload Safety Mode")}
                  </span>
                  <select
                    value={publishMode}
                    onChange={(e) =>
                      setPublishMode(e.target.value as "private_qc" | "scheduled")
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  >
                    <option value="private_qc">
                      {t("رفع كمسودة خاصة Private للمراجعة (موصى به)", "Upload Private for Human Review (Recommended)")}
                    </option>
                    <option value="scheduled">
                      {t("جدولة تلقائية للنشر بعد المراجعة", "Auto-Schedule Publish Date")}
                    </option>
                  </select>
                </label>
              </div>

              <form onSubmit={handleAddQueueItem} className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
                <input
                  type="text"
                  value={newVideoTitle}
                  onChange={(e) => setNewVideoTitle(e.target.value)}
                  placeholder={t("أضف عنوان حلقة جديدة لجدول الـ AI Agent...", "Add a new episode idea to AI queue...")}
                  className="sm:col-span-6 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
                <input
                  type="text"
                  value={newFunnelTarget}
                  onChange={(e) => setNewFunnelTarget(e.target.value)}
                  placeholder={t("رابط البيع / المنتج الرقمي", "Store / Digital Product CTA")}
                  className="sm:col-span-4 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t("إضافة", "Add")}</span>
                </button>
              </form>

              <div className="space-y-2">
                {queueItems.map((item) => {
                  const typeLabel = CHANNEL_TYPES.find((c) => c.id === item.channelTypeId);
                  return (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="font-bold text-slate-900 dark:text-slate-100 truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {typeLabel ? t(typeLabel.labelAr, typeLabel.labelEn) : item.channelTypeId} ·{" "}
                          {item.funnelTarget}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCycleQueueStatus(item.id)}
                          className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                            item.status === "scheduled"
                              ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                              : item.status === "review"
                                ? "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {item.status === "scheduled"
                            ? t("مجدول للنشر", "Scheduled")
                            : item.status === "review"
                              ? t("جاهز للمراجعة", "Human Review")
                              : t("مسودة AI", "AI Draft")}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteQueueItem(item.id)}
                          aria-label={t("حذف الحلقة", "Remove item")}
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2">
              <div className="font-bold text-slate-900 dark:text-slate-100">
                {t(
                  "حلقة المتابعة والتسويق الرقمي التلقائية (AI Follow-up + Digital Funnel)",
                  "Automated Follow-up & Digital Product Tracking Loop"
                )}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  "يربط الوكيل كل فيديو جديد برابط Payhip أو متجر السلع مع وسم UTM تلقائي، ويسجّل يومياً في Google Sheets نسبة النقر (CTR) والأسئلة المتكررة في التعليقات ليقترح لك عنوان الحلقة القادمة والمنتج الرقمي الأكثر طلباً.",
                  "The AI Agent tags every uploaded episode with a UTM Payhip/store link, logs daily CTR and buyer questions from comments into Google Sheets, and recommends your next high-converting video & digital product."
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://n8n.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <span>n8n.io (مفتوح المصدر)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.make.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <span>Make.com (1,000 عملية مجانية/شهر)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://console.cloud.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <span>Google Cloud (تفعيل YouTube API مجاناً)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* STAGE 4: Custom AI Prompt Generator */}
        {activeStage === 4 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("نوع القناة", "Channel Type")}
                </span>
                <select
                  value={selectedTypeId}
                  onChange={(e) => setSelectedTypeId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  {CHANNEL_TYPES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {t(c.labelAr, c.labelEn)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("تخصص القناة الدقيق", "Specific Niche")}
                </span>
                <input
                  type="text"
                  value={nicheName}
                  onChange={(e) => setNicheName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("لغة القناة", "Channel Language")}
                </span>
                <input
                  type="text"
                  value={audienceLang}
                  onChange={(e) => setAudienceLang(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </label>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5 bg-slate-50/70 dark:bg-slate-800/50">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                  <Bot className="w-4 h-4 text-teal-600" />
                  <span>{t("أمر التشغيل للوكيل (System Prompt لـ n8n / Make)", "Ready System Prompt for Your YouTube AI Agent")}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("yt_prompt", agentPromptText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                >
                  {copiedKey === "yt_prompt" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === "yt_prompt" ? t("تم النسخ", "Copied") : t("نسخ البرومبت", "Copy Prompt")}</span>
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed">
                {agentPromptText}
              </pre>
            </div>
          </div>
        )}

        {/* STAGE 5: Multi-Stream Earnings & Cost Planner */}
        {activeStage === 5 && (
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <Calculator className="w-5 h-5 text-teal-600" />
                <span>
                  {t(
                    "حاسبة الدخل المركّب (AdSense + مبيعات السلع/المنتجات الرقمية + الأتمتة)",
                    "Multi-Stream Earnings Planner (Ads + Products + Setup Service)"
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("مشاهدات طويلة/شهر (ألف)", "Monthly Views (K)")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={5}
                    value={monthlyViewsK}
                    onChange={(e) => setMonthlyViewsK(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("عائد 1000 مشاهدة ($)", "RPM ($)")}
                  </span>
                  <input
                    type="number"
                    min={0.2}
                    step={0.2}
                    value={rpmUsd}
                    onChange={(e) => setRpmUsd(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("مبيعات سلع/رقمية بالشهر", "Product Sales / mo")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={productSalesCount}
                    onChange={(e) => setProductSalesCount(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("صافي ربح القطعة ($)", "Net Profit / Sale ($)")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={productProfitUsd}
                    onChange={(e) => setProductProfitUsd(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("عقود إعداد AI ($75)", "AI Setup Deals ($75)")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={setupServiceDeals}
                    onChange={(e) => setSetupServiceDeals(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("عائد الإعلانات AdSense", "AdSense Ads")}</div>
                  <div className="text-base font-bold font-mono-num text-slate-900 dark:text-slate-100">${monthlyAdSense}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("أرباح السلع / الرقمية", "Store / Digital Sales")}</div>
                  <div className="text-base font-bold font-mono-num text-teal-700 dark:text-teal-400">${productSalesIncome}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("خدمة الأتمتة للغير", "Setup Deals")}</div>
                  <div className="text-base font-bold font-mono-num text-slate-800 dark:text-slate-200">${setupServiceIncome}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("الإجمالي المتوقع", "Combined Monthly")}</div>
                  <div className="text-base font-extrabold font-mono-num text-emerald-700 dark:text-emerald-400">${totalMonthlyPotential}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 6: YPP Thresholds + COPPA + Checklist */}
        {activeStage === 6 && (
          <div className="space-y-5">
            {/* YPP 3 Milestones */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <span>{t("من 0 مشترك (اليوم الأول)", "0 Subscribers (Day 1)")}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(
                    "تربح فوراً عبر وضع روابط سلع متجرك، قوالبك الرقمية (Payhip)، روابط الأفلييت، أو عرض خدماتك المستقلة في الوصف وأول تعليق.",
                    "Earn immediately via your store links, digital products (Payhip), affiliates, or freelance service links."
                  )}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-teal-600" />
                  <span>{t("500 مشترك + 3,000 ساعة (YPP المرحلة 1)", "500 Subs + 3,000 Watch Hrs")}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(
                    "يُفتح لك دعم المعجبين (العضويات وSuper Thanks) والأهم: ميزة ربط متجر المنتجات YouTube Shopping مباشرة تحت الفيديوهات.",
                    "Unlocks Fan Funding (Memberships, Super Thanks) and official YouTube Shopping product tagging."
                  )}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Youtube className="w-4 h-4 text-teal-600" />
                  <span>{t("1,000 مشترك + 4,000 ساعة (YPP الكامل)", "1,000 Subs + 4,000 Watch Hrs")}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(
                    "يُفعّل تقاسم عوائد إعلانات الفيديوهات الطويلة والقصيرة (10M Shorts خلال 90 يوماً بديل للـ 4,000 ساعة) عبر Google AdSense.",
                    "Unlocks full AdSense revenue sharing on long-form videos and Shorts (or 10M Shorts views in 90 days)."
                  )}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm text-amber-900 dark:text-amber-200 space-y-1">
                <p className="font-bold">
                  {t("تجنب أسباب رفض الأرباح (AI + COPPA):", "Avoid Monetization Rejection (AI + COPPA):")}
                </p>
                <p>
                  {t(
                    "لا تنشر فيديوهات آلية مكررة بلا مراجعة، التزم بالإفصاح عن المحتوى الاصطناعي الواقعي، واضبط خيار «مخصص للأطفال» بدقة وفق قانون COPPA.",
                    "Never auto-publish repetitive template spam, disclose realistic synthetic media, and follow COPPA audience classification."
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {YPP_CHECKLIST.map((item) => {
                const done = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-start p-3 rounded-xl border flex items-center gap-3 text-xs md:text-sm transition-colors cursor-pointer ${
                      done
                        ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-slate-900 dark:text-slate-100"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className={done ? "line-through opacity-80" : ""}>
                      {t(item.textAr, item.textEn)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            disabled={activeStage <= 1}
            onClick={() => setActiveStage((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
            <span>{t("المرحلة السابقة", "Previous Stage")}</span>
          </button>

          <button
            type="button"
            disabled={activeStage >= 6}
            onClick={() => setActiveStage((s) => Math.min(6, s + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-teal-600 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{t("المرحلة التالية", "Next Stage")}</span>
            <ArrowLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
          </button>
        </div>
      </section>
    </div>
  );
};
