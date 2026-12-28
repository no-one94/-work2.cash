export interface GoogleEcosystemCert {
  id: string;
  title: string;
  titleEn: string;
  provider: string;
  skillLearned: string;
  learningLink: string;
  certificateAvailable: boolean;
  duration: string;
  howToMonetize: string;
  estimatedPrice: string;
  platformsToSell: string[];
}

export interface ServiceArbitrageIdea {
  id: string;
  title: string;
  category: string;
  freeToolsNeeded: string[];
  skillToLearn: string;
  learningLink?: string;
  serviceToSell: string;
  estimatedPrice: string;
  valueAdded: string;
  whereToSell: string[];
}

export const GOOGLE_ECOSYSTEM_CERTS: GoogleEcosystemCert[] = [
  {
    id: "google_cert_001",
    title: "أساسيات التسويق الرقمي (Google Digital Garage)",
    titleEn: "Fundamentals of Digital Marketing",
    provider: "Google Digital Garage",
    skillLearned: "تحسين محركات البحث (SEO)، إدارة الحملات الإعلانية، تحليلات الويب",
    learningLink: "https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing",
    certificateAvailable: true,
    duration: "40 ساعة",
    howToMonetize:
      "بيع خدمات تحسين ظهور المواقع (SEO) أو إعداد وإدارة إعلانات Google Ads وتقارير الزوار للشركات الصغيرة.",
    estimatedPrice: "$50 – $200 لكل مشروع",
    platformsToSell: ["مستقل", "خمسات", "Upwork", "LinkedIn"],
  },
  {
    id: "google_cert_002",
    title: "تحليلات جوجل المعتمدة (Google Analytics GA4)",
    titleEn: "Google Analytics Certification",
    provider: "Google Analytics Academy / Skillshop",
    skillLearned: "تتبع الزوار، تحليل سلوك المستخدمين، إعداد Tag Manager وتقارير التحويل CRO",
    learningLink: "https://analytics.google.com/analytics/academy/",
    certificateAvailable: true,
    duration: "6–8 ساعات",
    howToMonetize:
      "إعداد لوحات معلومات (Dashboards) شهرية لأصحاب المتاجر الإلكترونية وتحليل سبب خروج العملاء قبل الشراء.",
    estimatedPrice: "$30 – $100 للتقرير أو الإعداد",
    platformsToSell: ["Upwork", "مستقل", "التواصل المباشر مع المتاجر"],
  },
  {
    id: "google_cert_003",
    title: "جداول بيانات جوجل + أتمتة Google Apps Script",
    titleEn: "Google Sheets & Data Analytics",
    provider: "Google Workspace Learning & Coursera (دعم مالي $0)",
    skillLearned: "الدوال المتقدمة، الجداول المحورية (Pivot Tables)، لوحات المتابعة، وGoogle Apps Script",
    learningLink: "https://workspace.google.com/learning/",
    certificateAvailable: true,
    duration: "10–15 ساعة",
    howToMonetize:
      "بناء أنظمة متابعة مبيعات، قوائم جرد، ولوحات تحكم تلقائية للشركات الصغيرة دون الحاجة لبرامج محاسبة مكلفة.",
    estimatedPrice: "$40 – $150 للنظام",
    platformsToSell: ["Fiverr", "خمسات", "مجموعات رواد الأعمال"],
  },
  {
    id: "google_cert_004",
    title: "خرائط جوجل وتحسين محركات البحث المحلي (Local SEO)",
    titleEn: "Google Business Profile Management",
    provider: "Google Business Profile Official",
    skillLearned: "توثيق ملفات النشاط التجاري على الخرائط، ضبط الكلمات المحلية، وتنظيم المراجعات بأسلوب أخلاقي",
    learningLink: "https://support.google.com/business",
    certificateAvailable: false,
    duration: "5 ساعات",
    howToMonetize:
      "تسجيل وتحسين ظهور المحلات المحلية (مطاعم، عيادات، ورش، مكاتب) على خرائط جوجل وربطها بموقع تعريفي بسيط.",
    estimatedPrice: "$30 – $80 لكل نشاط تجاري",
    platformsToSell: ["التواصل المباشر مع المحلات المحلية", "مستقل", "خمسات"],
  },
  {
    id: "google_cert_005",
    title: "أكاديمية صناع المحتوى وبرنامج شركاء يوتيوب (YPP)",
    titleEn: "YouTube Creator Academy",
    provider: "YouTube / Google",
    skillLearned: "تحسين عناوين الفيديوهات والصور المصغرة، فهم الخوارزميات، والربح من الإعلانات والمتاجر",
    learningLink: "https://creatoracademy.youtube.com/",
    certificateAvailable: true,
    duration: "مرن حسب المسار",
    howToMonetize:
      "إدارة قنوات يوتيوب للآخرين (SEO الفيديوهات والوصف والجدولة) أو بناء قناتك الخاصة للربح من AdSense والرعايات.",
    estimatedPrice: "$100 – $500 شهرياً لإدارة القنوات",
    platformsToSell: ["Upwork", "Fiverr", "LinkedIn", "أصحاب القنوات"],
  },
  {
    id: "google_cert_006",
    title: "الربح من المدونات والمحتوى عبر Google AdSense",
    titleEn: "Google AdSense Monetization",
    provider: "Google AdSense Help & Learning",
    skillLearned: "بناء مواقع متخصصة (Niche Sites)، جودة المحتوى الأصلي، وشروط القبول في AdSense",
    learningLink: "https://support.google.com/adsense",
    certificateAvailable: false,
    duration: "6 ساعات",
    howToMonetize:
      "إنشاء مدونة متخصصة بمحتوى مفيد أو تقديم خدمة تجهيز مدونات العملاء لتوافق شروط القبول في AdSense.",
    estimatedPrice: "دخل مستمر من الإعلانات أو $40–$120 لتجهيز المواقع",
    platformsToSell: ["مدونتك الخاصة", "مستقل", "خمسات"],
  },
  {
    id: "google_cert_007",
    title: "تطوير التطبيقات والنشر عبر Google Play Console",
    titleEn: "Android Basics & Google Play Console",
    provider: "Google / Udacity Android Basics",
    skillLearned: "أساسيات تطوير Android، تجهيز سياسات المتجر، تحسين وصف التطبيق ASO، وإعلانات AdMob",
    learningLink: "https://www.udacity.com/course/android-basics-kotlin--ud9012",
    certificateAvailable: false,
    duration: "20–30 ساعة",
    howToMonetize:
      "تصميم تطبيقات إنتاجية بسيطة أو تجهيز ملفات المتجر والصور والوصف (ASO) لأصحاب التطبيقات على خمسات ومستقل.",
    estimatedPrice: "$35 – $250 للتطبيق أو خدمة الرفع والـ ASO",
    platformsToSell: ["Google Play", "مستقل", "Upwork"],
  },
  {
    id: "google_cert_008",
    title: "بناء نماذج الأعمال وحجوزات Google Forms + الأتمتة",
    titleEn: "Google Forms & Workflow Automation",
    provider: "Google Workspace Learning Center",
    skillLearned: "تصميم استبيانات بحثية ونماذج طلبات وحجز مواعيد مع إشعارات تلقائية عبر Apps Script",
    learningLink: "https://workspace.google.com/learning/",
    certificateAvailable: false,
    duration: "4–6 ساعات",
    howToMonetize:
      "بناء نماذج استقبال طلبات للعيادات والمتاجر والباحثين مرتبطة بجدول بيانات وتنبيهات بريدية تلقائية.",
    estimatedPrice: "$15 – $50 لكل نموذج مؤتمت",
    platformsToSell: ["خمسات", "كفيل", "المكاتب والشركات المحلية"],
  },
];

export const SERVICE_ARBITRAGE_IDEAS: ServiceArbitrageIdea[] = [
  {
    id: "resell_001",
    title: "بيع حزم تصميم السوشيال ميديا الجاهزة",
    category: "تحكيم التصميم (Design)",
    freeToolsNeeded: ["Canva (مجاني)", "Unsplash / Pexels (صور مجانية)"],
    skillToLearn: "أساسيات التصميم وتناسق الألوان ومقاسات المنصات",
    learningLink: "https://www.canva.com/designschool/",
    serviceToSell: "تصميم 10 منشورات جاهزة للنشر على إنستغرام مع نصوص وهاشتاجات لمتجر صغير",
    estimatedPrice: "$20 – $50",
    valueAdded: "توفير 5 ساعات من وقت العميل، وتقديم حزمة متكاملة جاهزة للنشر فوراً دون الحاجة لتعلم التصميم.",
    whereToSell: ["خمسات", "مستقل", "مجموعات أصحاب المتاجر"],
  },
  {
    id: "resell_002",
    title: "كتابة وتدقيق المقالات المعززة بالذكاء الاصطناعي",
    category: "تحكيم المحتوى (AI-Assisted Writing)",
    freeToolsNeeded: ["Google Gemini", "QuillBot", "Google Docs"],
    skillToLearn: "هندسة الأوامر (Prompt Engineering) والتدقيق اللغوي وإضافة النبرة البشرية",
    learningLink: "https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing",
    serviceToSell: "كتابة 4 مقالات متوافقة مع SEO ومدققة حقائق ولغةً لمدونة أو متجر",
    estimatedPrice: "$30 – $80",
    valueAdded: "سرعة الإنتاج بالمسودة الأولى مع ضمان المراجعة البشرية، تنسيق العناوين، وتجنّب الحشو الآلي.",
    whereToSell: ["Upwork", "Fiverr", "مستقل", "LinkedIn"],
  },
  {
    id: "resell_003",
    title: "إنشاء مواقع تعريفية من صفحة واحدة للأفراد والمحلات",
    category: "تحكيم الويب (No-Code Web Setup)",
    freeToolsNeeded: ["Google Sites", "Carrd.co", "Canva Websites"],
    skillToLearn: "تنسيق واجهات الصفحة الواحدة، أزرار واتساب وخرائط جوجل",
    learningLink: "https://sites.google.com/intl/ar/about/",
    serviceToSell: "تصميم وإطلاق موقع تعريفي احترافي من صفحة واحدة للحرفيين، العيادات، والمدربين",
    estimatedPrice: "$40 – $100",
    valueAdded: "العميل يحصل على حضور رقمي فوري دون تعلّم البرمجة أو دفع فواتير استضافة باهظة.",
    whereToSell: ["مستقل", "التواصل المباشر مع المحلات المحلية"],
  },
  {
    id: "resell_004",
    title: "تجهيز وتنظيف صور المنتجات للمتاجر الإلكترونية",
    category: "تحكيم الصور (E-commerce Media)",
    freeToolsNeeded: ["Remove.bg", "Photopea", "Upscale.media"],
    skillToLearn: "توحيد الأبعاد والإضاءة ومعايير صور المتاجر الإلكترونية",
    serviceToSell: "إزالة خلفيات 20 صورة منتج، توحيد المقاسات، ورفع الدقة لتبدو كتصوير استوديو",
    estimatedPrice: "$15 – $40",
    valueAdded: "تحويل صور الهاتف العادية إلى كتالوج متناسق يرفع معدل الثقة والشراء في المتجر.",
    whereToSell: ["خمسات", "Fiverr", "أصحاب متاجر سلة وشوبيفاي"],
  },
  {
    id: "arbitrage_001",
    title: "تجهيز وتدقيق السير الذاتية المتوافقة مع ATS",
    category: "خدمات مهنية (Career Services)",
    freeToolsNeeded: ["Canva", "Grammarly", "Google Docs"],
    skillToLearn: "معايير السير الذاتية المتوافقة مع أنظمة الفرز الآلي ATS",
    serviceToSell: "إعادة هيكلة وصياغة السيرة الذاتية لتمر بسلاسة عبر أنظمة الفرز الآلي للشركات",
    estimatedPrice: "$15 – $40",
    valueAdded: "اختصار بحث الباحث عن عمل وتحسين فرص اجتياز الفرز المبدئي بمخرجات مصممة باحترافية.",
    whereToSell: ["خمسات", "Fiverr", "LinkedIn"],
  },
  {
    id: "arbitrage_002",
    title: "تصميم وبيع قوالب Notion التنظيمية الجاهزة",
    category: "منتجات رقمية (Productivity)",
    freeToolsNeeded: ["Notion (مجاني)", "Canva (للأغلفة)"],
    skillToLearn: "ربط قواعد البيانات والمرشحات والمعادلات البسيطة داخل Notion",
    serviceToSell: "تصميم قوالب مخصصة (متابعة عادات، إدارة مشاريع، ميزانية، خطة دراسة) للبيع المكرر",
    estimatedPrice: "$10 – $50 للقالب",
    valueAdded: "يشتري العميل نظاماً جاهزاً للتشغيل في دقيقة واحدة بدل إضاعة أيام في تعلّم Notion.",
    whereToSell: ["Payhip", "Gumroad", "Etsy", "مستقل"],
  },
  {
    id: "arbitrage_003",
    title: "تحويل مقاطع الفيديو الطويلة إلى Shorts وReels",
    category: "تحكيم الفيديو (Video Clipping)",
    freeToolsNeeded: ["CapCut (مجاني)", "YouTube"],
    skillToLearn: "اختيار الخطاف (Hook)، المونتاج السريع، وإضافة الترجمة والنصوص البارزة",
    serviceToSell: "استخراج 5 مقاطع عمودية قصيرة وجذابة من حلقة بودكاست أو فيديو يوتيوب طويل",
    estimatedPrice: "$20 – $60 للباقة",
    valueAdded: "توفير ساعات المونتاج على صانع المحتوى ومضاعفة وصول قناته عبر المنصات القصيرة.",
    whereToSell: ["Fiverr", "Upwork", "التواصل المباشر مع اليوتيوبرز"],
  },
  {
    id: "arbitrage_004",
    title: "إعداد قوالب نشرات البريد الإلكتروني للشركات",
    category: "تسويق رقمي (Email Marketing)",
    freeToolsNeeded: ["Mailchimp (خطة مجانية)", "Canva"],
    skillToLearn: "تصميم النشرات الترويجية المتجاوبة وصياغة سطور العناوين القابلة للفتح",
    serviceToSell: "إعداد 3 قوالب بريد إلكتروني متناسقة مع شعار الشركة وجاهزة للإرسال الدوري",
    estimatedPrice: "$30 – $80",
    valueAdded: "تمكين المتاجر والشركات الصغيرة من إرسال نشرات احترافية دون توظيف مصمم ومبرمج HTML.",
    whereToSell: ["مستقل", "Upwork", "LinkedIn"],
  },
  {
    id: "arbitrage_005",
    title: "تنسيق الكتب الإلكترونية والورقية لـ Amazon KDP",
    category: "نشر ذاتي (Self-Publishing)",
    freeToolsNeeded: ["Reedsy Book Editor (مجاني)", "Canva (للأغلفة)"],
    skillToLearn: "ضبط هوامش الصفحات وفهارس المحتوى وصيغ EPUB/PDF المطبعي",
    serviceToSell: "تحويل مسودة Word إلى كتاب جاهز للرفع على Amazon KDP مع غلاف متناسق الأبعاد",
    estimatedPrice: "$40 – $100",
    valueAdded: "تلافي أخطاء الرفض التقني في أمازون وتسليم منتج رقمي جاهز للبيع فوراً.",
    whereToSell: ["Fiverr", "Upwork", "مجموعات المؤلفين"],
  },
  {
    id: "arbitrage_006",
    title: "ترجمة وتدقيق ملفات الترجمة لفيديوهات يوتيوب (Subtitles)",
    category: "لغات وترجمة (Subtitling)",
    freeToolsNeeded: ["YouTube Studio", "DeepL", "Google Docs"],
    skillToLearn: "ضبط التزامن الزمني (SRT) والتدقيق اللغوي البشري للمصطلحات",
    serviceToSell: "إعداد وتدقيق ملفات ترجمة بشرية احترافية لزيادة جمهور القنوات بلغات جديدة",
    estimatedPrice: "$1 – $3 لكل دقيقة فيديو",
    valueAdded: "الترجمة الآلية مليئة بالأخطاء السياقية؛ مراجعتك البشرية تحفظ سمعة القناة وتزيد المشاهدات.",
    whereToSell: ["Fiverr", "Upwork", "التواصل المباشر مع القنوات"],
  },
  {
    id: "arbitrage_007",
    title: "بناء قوائم العملاء المحتملين للشركات (B2B Lead Gen)",
    category: "بيانات وبحث (Lead Generation)",
    freeToolsNeeded: ["Google Sheets", "LinkedIn (بحث مجاني)"],
    skillToLearn: "البحث المتقدم والتحقق من صحة المعلومات وتنظيم الجداول",
    serviceToSell: "إعداد جدول بـ 50–100 عميل محتمل في قطاع محدد (الاسم، الدور، الشركة، البريد المعلن)",
    estimatedPrice: "$20 – $50 للقائمة",
    valueAdded: "توفير ساعات البحث اليدوي على فرق المبيعات وتقديم بيانات منظمة قابلة للاستخدام فوراً.",
    whereToSell: ["Upwork", "Fiverr", "LinkedIn"],
  },
  {
    id: "arbitrage_008",
    title: "تصميم هوية بصرية مصغّرة للمشاريع الناشئة (Mini Brand Kit)",
    category: "تحكيم التصميم (Design)",
    freeToolsNeeded: ["Canva / Inkscape", "Coolors.co"],
    skillToLearn: "تناسق الألوان، اقتران الخطوط، وتوحيد قوالب الظهور",
    serviceToSell: "حزمة تضم شعاراً بسيطاً + لوحة ألوان بأكواد HEX + خطوط موحدة + 3 أغطية سوشيال ميديا",
    estimatedPrice: "$25 – $70",
    valueAdded: "منح المشاريع الناشئة مظهراً متسقاً ومقنعاً بأقل تكلفة ممكنة.",
    whereToSell: ["خمسات", "Fiverr", "مجموعات رواد الأعمال"],
  },
  {
    id: "arbitrage_009",
    title: "مساعد افتراضي لتنظيم البريد الإلكتروني والردود الجاهزة",
    category: "إدارة وتنظيم (Virtual Assistant)",
    freeToolsNeeded: ["Gmail (الفلاتر والتصنيفات)", "Google Docs (قوالب الردود)"],
    skillToLearn: "إنشاء قواعد الفرز التلقائي وصياغة ردود خدمة عملاء سريعة ومهذبة",
    serviceToSell: "فرز البريد المتراكم وإعداد نظام تصنيفات وقوالب ردود جاهزة لرواد الأعمال",
    estimatedPrice: "$100 – $300 شهرياً أو $30 للإعداد الأولي",
    valueAdded: "تحرير وقت صاحب العمل من الفوضى اليومية لضمان عدم ضياع رسائل العملاء المهمين.",
    whereToSell: ["Upwork", "Fiverr", "LinkedIn"],
  },
  {
    id: "arbitrage_010",
    title: "تدقيق وتحسين الملفات الشخصية على LinkedIn",
    category: "خدمات مهنية (Career Services)",
    freeToolsNeeded: ["LinkedIn", "Grammarly", "Canva (للغلاف)"],
    skillToLearn: "كتابة العنوان المهني الجذاب (Headline) وكلمات البحث التوظيفية",
    serviceToSell: "إعادة كتابة النبذة التعريفية، تحسين الكلمات المفتاحية، وتصميم صورة غلاف متناسقة",
    estimatedPrice: "$20 – $50",
    valueAdded: "زيادة ظهور الباحث عن عمل أو المستقل أمام مسؤولي التوظيف والعملاء المحتملين.",
    whereToSell: ["LinkedIn", "Fiverr", "Upwork", "خمسات"],
  },
];
