export interface TrainingSimulation {
  id: string;
  title: string;
  titleEn: string;
  skill: string;
  difficulty: "سهل" | "متوسط" | "متقدم";
  inputType: "textarea" | "file_upload_description";
  brief: string;
  practiceNote?: string;
  sampleDraft: string;
  evaluationCriteria: string[];
}

export interface ToolkitTool {
  id: string;
  name: string;
  category: "التصميم" | "الفيديو" | "الكتابة" | "الإنتاجية";
  description: string;
  url: string;
  bestFor: string[];
  isFree: true;
  isFullyFree: boolean;
  freeTier: string;
}

export interface MockPortfolioProject {
  id: string;
  skill: string;
  title: string;
  brief: string;
  deliverable: string;
  suggestedTool: string;
}

export const TRAINING_SIMULATIONS: TrainingSimulation[] = [
  {
    id: "sim_001",
    title: "كتابة وصف منتج",
    titleEn: "Product Description Writing",
    skill: "كتابة محتوى",
    difficulty: "سهل",
    inputType: "textarea",
    brief:
      "أنت كاتب محتوى. العميل يطلب: «اكتب وصفاً جذاباً لسماعة رأس بلوتوث بسعر 50$، 150 كلمة كحد أقصى، مع ذكر 3 ميزات رئيسية واستخدام كلمتين مفتاحيتين: لاسلكي، جودة صوت».",
    sampleDraft:
      "استمتع بتجربة استماع نقية بلا قيود مع سماعة الرأس اللاسلكية الجديدة بسعر 50$ فقط!\n\nمميزات رئيسية تهمك:\n• جودة صوت عالية الدقة (HD) تمنحك نقاءً مدهشاً في المكالمات والموسيقى.\n• اتصال لاسلكي مستقر عبر Bluetooth 5.3 بمدى يصل إلى 10 أمتار.\n• بطارية تدوم حتى 24 ساعة من التشغيل المتواصل مع شحن سريع.\n\nاطلبها الآن وارتقِ بتجربتك الصوتية اليومية بأفضل قيمة مقابل السعر.",
    evaluationCriteria: [
      "وضوح اللغة والأسلوب التسويقي",
      "ذكر 3 ميزات رئيسية بوضوح",
      "تضمين الكلمتين المفتاحيتين (لاسلكي، جودة صوت)",
      "الالتزام بالحد الأقصى للكلمات (150 كلمة) والسعر ($50)",
    ],
  },
  {
    id: "sim_002",
    title: "تصميم منشور إنستغرام",
    titleEn: "Instagram Post Design",
    skill: "تصميم",
    difficulty: "سهل",
    inputType: "file_upload_description",
    brief:
      "العميل يطلب: «صمم منشوراً لإنستغرام لمقهى جديد، يعرض عرض افتتاحي: قهوة مجانية مع أي قطعة حلوى. استخدم ألواناً دافئة، وأضف نص: افتتاحنا قريب - خصم 50%».",
    practiceNote:
      "اكتب هنا وصفاً تفصيلياً لتخطيط التصميم الذي نفّذته في Canva أو Photopea (الألوان، الخطوط، موضع الصورة، والنصوص الظاهرة).",
    sampleDraft:
      "فكرة التصميم (مقاس 1080×1080): خلفية دافئة بدرجة كريمي مائل للبيج (#FAF3E8) مع إطار بني محمص (#4A2C1D) ولمسة ذهبية.\nفي المنتصف صورة عالية التباين لكوب لاتيه مع قطعة كروسان/حلوى.\nالعنوان الرئيسي بأعلى التصميم بخط عربي حديث عريض: «افتتاحنا قريب - خصم 50%».\nشريط بارز أسفل الصورة بلون برتقالي دافئ يحتوي: «عرض الافتتاح: قهوة مجانية مع أي قطعة حلوى»، وأسفله عنوان المقهى وساعات العمل.",
    evaluationCriteria: [
      "وضوح التسلسل البصري للنصوص",
      "تناسق لوحة الألوان الدافئة مع هوية المقهى",
      "إبراز العرض والنص المطلوب حرفياً",
      "ملاءمة المقاس وتفادي الازدحام على شاشة الجوال",
    ],
  },
  {
    id: "sim_003",
    title: "تفريغ مقطع صوتي قصير",
    titleEn: "Short Audio Transcription",
    skill: "تفريغ صوتي",
    difficulty: "متوسط",
    inputType: "textarea",
    brief:
      "العميل يطلب: «فرّغ النص التالي المستخرج من تسجيل صوتي مدته 30 ثانية بدقة 100% مع ضبط الهمزات وعلامات الترقيم وتنسيق الفقرات».\n\nالنص المسموع الخام (مُسرود بدون ترقيم): مرحبا بكم في حلقه اليوم من بودكاست العمل الحر يسال الكثير من المبتدئين كيف احصل على اول عميل لي على الانترنت والاجابه البسيطه هي ان تبدا بمعرض اعمال ولو من 3 نماذج تدريبيه منظمه قبل ان تقدم اي عرض ثم تكتب عرضا مخصصا يركز على حل مشكله العميل لا على نسخ الرسائل الجاهزه",
    sampleDraft:
      "مرحباً بكم في حلقة اليوم من بودكاست «العمل الحر».\n\nيسأل الكثير من المبتدئين: كيف أحصل على أول عميل لي على الإنترنت؟\n\nوالإجابة البسيطة هي أن تبدأ بمعرض أعمال — ولو من 3 نماذج تدريبية منظمة — قبل أن تقدّم أي عرض، ثم تكتب عرضاً مخصصاً يركّز على حل مشكلة العميل، لا على نسخ الرسائل الجاهزة.",
    evaluationCriteria: [
      "الدقة الإملائية (التاء المربوطة والهمزات)",
      "استخدام علامات الترقيم الصحيحة (النقطتين، علامة الاستفهام، الفاصلة، النقطة)",
      "تقسيم الفقرات لسهولة القراءة",
      "الحفاظ على المعنى الكامل دون حذف",
    ],
  },
  {
    id: "sim_004",
    title: "تصميم عرض خدمة تحليل وتنظيم بيانات (Google Sheets)",
    titleEn: "Data Cleaning & Google Sheets Dashboard Pitch",
    skill: "بيانات وجداول",
    difficulty: "متوسط",
    inputType: "textarea",
    brief:
      "عميل متجر إلكتروني يشتكي من فوضى طلبات العملاء في 3 ملفات Excel متفرقة ويريد توحيدها في جدول Google Sheets يحسب المبيعات اليومية والطلبات الملغاة تلقائياً. اكتب خطة التسليم المختصرة التي تصف عملك خطوة بخطوة.",
    sampleDraft:
      "خطة تنفيذ لوحة الطلبات عبر Google Sheets:\n1. استيراد الملفات الثلاثة وتوحيد الأعمدة (التاريخ، اسم العميل، الهاتف بصيغة موحدة، المنتج، السعر، الحالة) وحذف التكرارات عبر Remove Duplicates.\n2. بناء تبويب «ملخص يومي» باستخدام دوال SUMIFS وCOUNTIFS لحساب صافي المبيعات، عدد الطلبات المكتملة، ونسبة الإلغاء تلقائياً.\n3. إضافة تنسيق شرطي (Conditional Formatting) لتمييز الطلبات المعلّقة، مع فيديو Loom مدته دقيقتان يشرح استخدام اللوحة.",
    evaluationCriteria: [
      "تحديد خطوات تنظيف البيانات (التكرار وتوحيد التنسيق)",
      "ذكر دوال عملية حقيقية (SUMIFS / COUNTIFS / QUERY)",
      "توضيح المخرج النهائي للعميل وسهولة استخدامه",
      "الاحترافية والوضوح في خطة التسليم",
    ],
  },
];

export const REJECTION_ANALYZER_SAMPLE = {
  jobDescription:
    "مطلوب مصمم لتصميم 5 منشورات إنستغرام متناسقة لمتجر عطور عربي، مع مراعاة الهوية البصرية الفاخرة وإضافة نصوص تسويقية قصيرة على كل تصميم. الميزانية 25$ والتسليم خلال 3 أيام.",
  proposalSent:
    "السلام عليكم أنا مصمم محترف ولدي خبرة كبيرة في الفوتوشوب وأستطيع تنفيذ طلبك بسرعة وبأعلى جودة. تواصل معي للاتفاق.",
  rejectionType: "no_response" as const,
};

export const ZERO_CAPITAL_TOOLKIT: ToolkitTool[] = [
  {
    id: "tool_canva",
    name: "Canva (الخطة المجانية)",
    category: "التصميم",
    description: "بديل عملي وسريع لبرامج التصميم لتنفيذ منشورات السوشيال ميديا والسير الذاتية والعروض.",
    url: "https://www.canva.com/",
    bestFor: ["منشورات سوشيال ميديا", "شعارات أولية", "عروض تقديمية", "قوالب PDF"],
    isFree: true,
    isFullyFree: false,
    freeTier: "نسخة مجانية قوية جداً (تجنّب العناصر المدفوعة Pro)",
  },
  {
    id: "tool_photopea",
    name: "Photopea",
    category: "التصميم",
    description: "بديل Photoshop مجاني يعمل مباشرة داخل المتصفح ويدعم ملفات PSD وAI وPDF.",
    url: "https://www.photopea.com/",
    bestFor: ["تعديل الصور الاحترافي", "فتح ملفات PSD للعملاء", "تصميم أغلفة"],
    isFree: true,
    isFullyFree: true,
    freeTier: "مجاني بالكامل 100%",
  },
  {
    id: "tool_inkscape",
    name: "Inkscape",
    category: "التصميم",
    description: "محرر رسومات متجهة (Vector/SVG) مفتوح المصدر بديل Adobe Illustrator بلا اشتراك.",
    url: "https://inkscape.org/",
    bestFor: ["شعارات قابلة للتكبير SVG", "أيقونات", "هويات بصرية"],
    isFree: true,
    isFullyFree: true,
    freeTier: "مفتوح المصدر ومجاني 100%",
  },
  {
    id: "tool_capcut",
    name: "CapCut (نسخة الويب والهاتف)",
    category: "الفيديو",
    description: "محرر فيديو سريع ومرن لإنتاج المقاطع القصيرة وإضافة الترجمة والنصوص.",
    url: "https://www.capcut.com/",
    bestFor: ["TikTok", "Instagram Reels", "YouTube Shorts", "ترجمة تلقائية"],
    isFree: true,
    isFullyFree: false,
    freeTier: "نسخة مجانية ممتازة (انتبه لميزات Pro عند التصدير)",
  },
  {
    id: "tool_davinci",
    name: "DaVinci Resolve",
    category: "الفيديو",
    description: "برنامج مونتاج وتصحيح ألوان احترافي معتمد عالمياً بديل Premiere Pro.",
    url: "https://www.blackmagicdesign.com/products/davinciresolve",
    bestFor: ["مونتاج يوتيوب طويل", "تصحيح الألوان", "هندسة الصوت"],
    isFree: true,
    isFullyFree: true,
    freeTier: "نسخة مجانية احترافية بدون علامة مائية",
  },
  {
    id: "tool_kdenlive",
    name: "Kdenlive",
    category: "الفيديو",
    description: "محرر فيديو خفيف ومفتوح المصدر ويعمل بسلاسة على الأجهزة المتوسطة بلا علامة مائية.",
    url: "https://kdenlive.org/",
    bestFor: ["مونتاج سريع", "شروحات تعليمية", "قص وتجميع المقاطع"],
    isFree: true,
    isFullyFree: true,
    freeTier: "مفتوح المصدر ومجاني 100%",
  },
  {
    id: "tool_grammarly",
    name: "Grammarly (الخطة المجانية)",
    category: "الكتابة",
    description: "مدقق إملائي ونحوي للإنجليزية يساعد في تحسين العروض والمقالات المرسلة للعملاء الأجانب.",
    url: "https://www.grammarly.com/",
    bestFor: ["كتابة محتوى إنجليزي", "مراجعة العروض (Proposals)", "التدقيق الأساسي"],
    isFree: true,
    isFullyFree: false,
    freeTier: "تدقيق إملائي ونحوي مجاني (محدودية في إعادة الصياغة)",
  },
  {
    id: "tool_hemingway",
    name: "Hemingway Editor",
    category: "الكتابة",
    description: "أداة ويب مجانية لتحسين وضوح الجمل الإنجليزية وتقليل التعقيد ورفع قابلية القراءة.",
    url: "https://hemingwayapp.com/",
    bestFor: ["كتابة المقالات", "تحرير النصوص التسويقية", "تبسيط الأسلوب"],
    isFree: true,
    isFullyFree: true,
    freeTier: "مجاني 100% عبر المتصفح",
  },
  {
    id: "tool_notion",
    name: "Notion (الخطة المجانية)",
    category: "الإنتاجية",
    description: "مساحة عمل متكاملة لبناء قواعد بيانات وقوالب رقمية أو تنظيم مشاريع العملاء.",
    url: "https://www.notion.so/",
    bestFor: ["بناء قوالب Notion للبيع", "إدارة المهام", "معرض أعمال ويب مجاني"],
    isFree: true,
    isFullyFree: true,
    freeTier: "مجاني بالكامل للاستخدام الشخصي والنشر العام",
  },
  {
    id: "tool_workspace",
    name: "Google Workspace (Docs & Sheets)",
    category: "الإنتاجية",
    description: "مستندات وجداول وعروض سحابية مجانية لتسليم خدمات إدخال البيانات وكتابة المحتوى.",
    url: "https://docs.google.com/",
    bestFor: ["جداول البيانات ولوحات المتابعة", "كتابة المقالات", "تسليم المشاريع بروابط مباشرة"],
    isFree: true,
    isFullyFree: true,
    freeTier: "مجاني 100% بحساب جوجل",
  },
];

export const MOCK_PORTFOLIO_PROJECTS: MockPortfolioProject[] = [
  {
    id: "mock_001",
    skill: "تصميم",
    title: "تصميم بوست لمطعم برجر",
    brief: "صمم منشوراً لإنستغرام لمطعم برجر يعرض عرض: «اشترِ 2 واحصل على الثالث مجاناً» باستخدام ألوان حمراء وصفراء دافئة.",
    deliverable: "صورة واحدة بصيغة PNG/JPG (1080×1080)",
    suggestedTool: "Canva أو Photopea",
  },
  {
    id: "mock_002",
    skill: "تصميم",
    title: "شعار وهوية مصغّرة لمتجر إلكتروني",
    brief: "صمم شعاراً بسيطاً لمتجر إلكتروني اسمه «ShopEase» يعكس البساطة وسرعة التوصيل مع اختيار 3 ألوان متناسقة.",
    deliverable: "شعار PNG بخلفية شفافة + بطاقة ألوان",
    suggestedTool: "Inkscape أو Canva",
  },
  {
    id: "mock_003",
    skill: "تصميم",
    title: "عرض تقديمي لشركة ناشئة (5 شرائح)",
    brief: "صمم 5 شرائح عرض تقديمي لشركة تقنية ناشئة (المشكلة، الحل، السوق، الخطة، التواصل) بألوان عصرية.",
    deliverable: "ملف PDF أو رابط عرض Canva",
    suggestedTool: "Canva أو Google Slides",
  },
  {
    id: "mock_004",
    skill: "كتابة محتوى",
    title: "مقال مدونة عن التسويق الرقمي",
    brief: "اكتب مقالاً منظماً من 600–800 كلمة عن «5 اتجاهات في التسويق الرقمي للمشاريع الصغيرة» بعناوين فرعية H2/H3.",
    deliverable: "رابط Google Docs أو ملف PDF",
    suggestedTool: "Google Docs",
  },
  {
    id: "mock_005",
    skill: "كتابة محتوى",
    title: "أوصاف 5 منتجات لمتجر إلكتروني",
    brief: "اكتب أوصافاً تسويقية لـ 5 منتجات (سماعة بلوتوث، ساعة ذكية، حقيبة ظهر، كوب حراري، لوحة مفاتيح) بنحو 100 كلمة لكل منتج.",
    deliverable: "مستند منسق جاهز للاستيراد",
    suggestedTool: "Google Docs",
  },
  {
    id: "mock_006",
    skill: "بيانات وجداول",
    title: "جدول متابعة مصاريف ومبيعات متجر مصغر",
    brief: "أنشئ جدول Google Sheets بـ 3 تبويبات (المبيعات، المصاريف، ملخص شهري تلقائي بدالة SUMIFS) مع رسم بياني مبسط.",
    deliverable: "رابط Google Sheets للقراءة فقط",
    suggestedTool: "Google Sheets",
  },
  {
    id: "mock_007",
    skill: "مونتاج وفيديو",
    title: "تحويل مقطع طويل إلى 3 مقاطع Reels/Shorts",
    brief: "اختر مقطعاً تعليمياً إبداعياً من رخصة Creative Commons واقطعه إلى 3 فيديوهات عمودية (9:16) مع نصوص وعناوين جذابة.",
    deliverable: "3 مقاطع MP4 (مدة 30–45 ثانية)",
    suggestedTool: "CapCut أو DaVinci Resolve",
  },
];
