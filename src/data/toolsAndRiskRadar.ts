export type ToolGroupType = "engineering-edu" | "ai-content-service";
export type CostTier = "مجاني" | "Freemium / جزئي" | "مدفوع / توكنز" | "غير محدد";

export interface CuratedResourceTool {
  id: string;
  name: string;
  url: string | null;
  group: ToolGroupType;
  subCategory: string;
  serviceSummary: string;
  costLabel: string;
  costTier: CostTier;
  earningMechanism: string;
  directEarning: boolean;
  privacyOrCautionNote?: string;
}

export interface PromptShortcutItem {
  command: string;
  title: string;
  usage: string;
}

export interface McpAddonItem {
  name: string;
  role: string;
}

export type RiskTier = "realistic" | "moderate-risk" | "avoid-hype";

export interface PlatformRiskAssessment {
  id: string;
  name: string;
  url: string | null;
  tier: RiskTier;
  tierLabel: string;
  service: string;
  verdict: string;
  riskOrRealityDetails: string;
}

export const ENGINEERING_SIMULATION_TOOLS: CuratedResourceTool[] = [
  {
    id: "how_its_wired",
    name: "How It's Wired",
    url: "https://how-its-wired.vercel.app",
    group: "engineering-edu",
    subCategory: "كهرباء وطاقة شمسية",
    serviceSummary:
      "محاكاة كهرباء منزلية، لمبة 230V وقواطع B16/B20/B32، نظام شمسي، لوحة قواطع، ومخططات Circuit Diagrams (عربي/إنجليزي).",
    costLabel: "مجاني",
    costTier: "مجاني",
    earningMechanism: "لا يوجد كسب مباشر — مفيد للتعلم العملي وشرح المخطط للزبون قبل التنفيذ.",
    directEarning: false,
  },
  {
    id: "blinkproof",
    name: "Blinkproof",
    url: "https://blinkproof.io",
    group: "engineering-edu",
    subCategory: "روبوتات و ESP32",
    serviceSummary:
      "تكتب فكرة الروبوت فيولد محاكاة 3D وتوصيلة Breadboard وكود ESP32 وملف PCB وCase وقائمة مشتريات.",
    costLabel: "أداة تصميم/محاكاة (القطع تُشترى فعلياً)",
    costTier: "Freemium / جزئي",
    earningMechanism: "لا يوجد كسب مباشر — يوفر وقت تصميم النموذج الأولي قبل شراء القطع وتركيبها.",
    directEarning: false,
    privacyOrCautionNote: "يُذكر أيضاً عبر blinkproof.ai؛ تحتاج لشراء القطع وتركيبها فعلياً.",
  },
  {
    id: "electude_simulator",
    name: "Electude Simulator",
    url: "https://simulator.electude.com",
    group: "engineering-edu",
    subCategory: "ميكانيك وكهرباء سيارات",
    serviceSummary:
      "محاكاة فك وتصليح محرك سيارة مع Multimeter وOscilloscope وأدوات التشخيص ومخطط الأسلاك.",
    costLabel: "نسخة تجريبية مجانية للتعليم",
    costTier: "Freemium / جزئي",
    earningMechanism: "لا يوجد كسب مباشر — للتدريب على تشخيص الأعطال قبل العمل الميداني.",
    directEarning: false,
  },
  {
    id: "mechdesignlab",
    name: "MechDesignLab",
    url: "https://mechdesignlab.de",
    group: "engineering-edu",
    subCategory: "قياس ميكانيكي",
    serviceSummary:
      "تدريب تفاعلي على قراءة Micrometer وVernier Caliper بدقة (يدعم العربية والإنجليزية والألمانية).",
    costLabel: "مجاني",
    costTier: "مجاني",
    earningMechanism: "تعليمي مجاني — لا كسب مباشر؛ يرفع دقة فحص القياسات الهندسية.",
    directEarning: false,
  },
  {
    id: "robot_build_lab",
    name: "Robot Build Lab",
    url: "https://robot-build-lab.space.fast",
    group: "engineering-edu",
    subCategory: "روبوتات و ROS2",
    serviceSummary:
      "استعراض 5 روبوتات 3D وتفكيكها مع دروس Inverse Kinematics وPID وROS2.",
    costLabel: "تعليمي مجاني الأساسيات",
    costTier: "مجاني",
    earningMechanism: "تعليمي — لا يوجد كسب مباشر؛ يؤهلك لفهم مشاريع الروبوتات.",
    directEarning: false,
  },
  {
    id: "tinkercad",
    name: "Tinkercad",
    url: "https://www.tinkercad.com",
    group: "engineering-edu",
    subCategory: "دوائر وتصميم 3D",
    serviceSummary: "بناء دوائر إلكترونية بالسحب والإفلات ومحاكاتها وتصميم نماذج 3D بسهولة.",
    costLabel: "مجاني للأساسيات",
    costTier: "مجاني",
    earningMechanism: "تعليمي مجاني — كسب غير مباشر عبر تصميم نماذج لطلاب أو مشاريع.",
    directEarning: false,
  },
  {
    id: "learn_esp32",
    name: "Learn ESP32",
    url: "https://learn-esp32.vercel.app",
    group: "engineering-edu",
    subCategory: "متحكمات ESP32",
    serviceSummary:
      "20 مشروع ESP32 مع Pinout وكود ومواصفات، مثل Solar Tracker وRadar وKeypad Lock.",
    costLabel: "مجاني",
    costTier: "مجاني",
    earningMechanism: "تعليمي — لا كسب مباشر؛ مرجع عملي لبناء مشاريع تخرج أو نماذج للعملاء.",
    directEarning: false,
  },
  {
    id: "benchtwin",
    name: "BenchTwin",
    url: "https://benchtwin.com",
    group: "engineering-edu",
    subCategory: "روبوتات وتكلفة القطع",
    serviceSummary:
      "بناء روبوت 3D قطعة بقطعة مع توصيل الأسلاك والكود وحساب سعر القطع ومحاكاته في ساحة.",
    costLabel: "مجاني (Beta حالياً)",
    costTier: "Freemium / جزئي",
    earningMechanism: "لا كسب مباشر — يفيدك في تسعير وتقدير تكلفة المشروع للعميل قبل الشراء.",
    directEarning: false,
    privacyOrCautionNote: "النسخة الكاملة المتوقعة وفق الملاحظات في 1/1/2027.",
  },
  {
    id: "things_workshop",
    name: "Things Workshop",
    url: "https://things-workshop.com",
    group: "engineering-edu",
    subCategory: "موسوعة ميكانيكا وفيزياء 3D",
    serviceSummary:
      "موسوعة تفاعلية ثلاثية الأبعاد تشرح آلية عمل اللوح الشمسي والثلاجة والمحرك والدفرنس والصاروخ.",
    costLabel: "مجاني",
    costTier: "مجاني",
    earningMechanism: "تعليمي مجاني — ممتاز للمعلمين وصناع المحتوى العلمي للشرح البصري.",
    directEarning: false,
  },
  {
    id: "robotics_lab_app",
    name: "Robotics Lab",
    url: "https://robotics-lab-app.vercel.app",
    group: "engineering-edu",
    subCategory: "متحكمات واختبارات",
    serviceSummary:
      "فك وتركيب 8 بوردات مثل Arduino Uno وESP32 وSTM32 مع Workbench وQuiz وCompare.",
    costLabel: "أول 5 دروس مجاناً ثم اشتراك",
    costTier: "Freemium / جزئي",
    earningMechanism: "تعليمي فقط — لا يوجد كسب للمستخدم.",
    directEarning: false,
  },
  {
    id: "wokwi",
    name: "Wokwi",
    url: "https://wokwi.com",
    group: "engineering-edu",
    subCategory: "محاكاة Arduino / ESP32",
    serviceSummary:
      "محاكاة Arduino وESP32 وRaspberry Pi Pico بكود حقيقي وتوصيل سلك بسلك مع مشاريع مجتمع.",
    costLabel: "مجاني للأساسيات + ميزات مدفوعة",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر: اختبار أكواد ومشاريع العملاء عن بُعد قبل التسليم.",
    directEarning: false,
  },
  {
    id: "designed_to_scale",
    name: "Designed to Scale",
    url: "https://designed-to-scale.vercel.app",
    group: "engineering-edu",
    subCategory: "هندسة البرمجيات",
    serviceSummary:
      "تعليم تصميم الأنظمة (System Design) عبر 40 درساً تفاعلياً ومقارنة Monolith مقابل Microservices.",
    costLabel: "مجاني",
    costTier: "مجاني",
    earningMechanism: "تعليمي مجاني — يرفع كفاءتك في مقابلات العمل الهندسية الحرّة والوظائف.",
    directEarning: false,
  },
  {
    id: "potting_bench",
    name: "Potting Bench",
    url: "https://potting-bench.vercel.app",
    group: "engineering-edu",
    subCategory: "زراعة منزلية 3D",
    serviceSummary: "تعليم خطوات الزراعة المنزلية بطريقة تفاعلية ثلاثية الأبعاد.",
    costLabel: "مجاني",
    costTier: "مجاني",
    earningMechanism: "تعليمي فقط — لا يوجد كسب مباشر.",
    directEarning: false,
  },
  {
    id: "toolfk_utils",
    name: "Toolfk",
    url: "https://www.toolfk.com",
    group: "engineering-edu",
    subCategory: "تحويل ملفات وأدوات ويب",
    serviceSummary: "مجموعة أدوات تحويل ملفات ومرافق نصية وتقنية عبر المتصفح.",
    costLabel: "مجاني",
    costTier: "مجاني",
    earningMechanism: "أداة مساعدة لتسريع معالجة الملفات — لا يوجد كسب مباشر.",
    directEarning: false,
  },
  {
    id: "nobook_chemistry",
    name: "Nobook Chemistry Lab",
    url: "https://chemistry-en.nobook.com",
    group: "engineering-edu",
    subCategory: "مختبر كيمياء افتراضي",
    serviceSummary: "مختبر كيمياء افتراضي لتجارب التفاعلات والأدوات المخبرية بأمان.",
    costLabel: "تجريبي / تعليمي",
    costTier: "Freemium / جزئي",
    earningMechanism: "تعليمي للمعلمين والطلاب — لا يوجد كسب مباشر.",
    directEarning: false,
  },
];

export const AI_CONTENT_DESIGN_TOOLS: CuratedResourceTool[] = [
  {
    id: "twentyfirst_dev_glass",
    name: "21st.dev (Glass Slab / Liquid Glass Logo)",
    url: "https://21st.dev",
    group: "ai-content-service",
    subCategory: "تصميم شعارات 3D و React",
    serviceSummary:
      "تحويل شعار SVG/PNG إلى شعار زجاجي 3D مع تصدير فيديو 1080p أو كود React جاهز (ابحث عن اسم القالب داخل الموقع).",
    costLabel: "Glass Slab مجاني $0 · Liquid Glass بـ $10",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر: بيع فيديو حركة الشعار أو مكون الهوية البصرية لعميل.",
    directEarning: false,
  },
  {
    id: "longcat_avatar",
    name: "LongCat Avatar",
    url: "https://longcatavatar.com",
    group: "ai-content-service",
    subCategory: "فيديو أفاتار متحدث",
    serviceSummary: "دمج صورة مع صوت لتوليد أفاتار يتحدث بتزامن شفاه (Lip Sync) بدقة 480p/720p.",
    costLabel: "رصيد تجريبي ثم باقات ($9.9 – $99.9)",
    costTier: "مدفوع / توكنز",
    earningMechanism: "كسب غير مباشر: إنتاج فيديوهات شرح وإعلانات لعملاء بدون ظهور وجهك.",
    directEarning: false,
    privacyOrCautionNote: "احسب تكلفة الرصيد ضمن سعر العميل مسبقاً قبل التوليد.",
  },
  {
    id: "blackpig_ai",
    name: "BlackPig AI",
    url: "https://blackpig.ai",
    group: "ai-content-service",
    subCategory: "وسيط نماذج AI (توكنز)",
    serviceSummary: "واجهة موحدة لعدة نماذج لتوليد صور منتجات وفيديو وعروض PPT وكوميكس وDigital Human.",
    costLabel: "الدفع حسب التوكنز (Pay-per-generation)",
    costTier: "مدفوع / توكنز",
    earningMechanism: "كسب غير مباشر فقط عبر تنفيذ مواد تسويقية للعملاء.",
    directEarning: false,
    privacyOrCautionNote:
      "تحذير خصوصية: وسيط غير رسمي — لا ترفع بيانات عملاء خاصة، ملفات سرية، أو صور وجوه حقيقية.",
  },
  {
    id: "ashna_ai",
    name: "AshnaAI",
    url: "https://app.ashna.ai",
    group: "ai-content-service",
    subCategory: "وسيط نماذج نصية و Agents",
    serviceSummary: "بناء Agents نصية بدون كود وتجربة عدة نماذج في واجهة واحدة.",
    costLabel: "نماذج INCLUDED محدودة + ترقية مدفوعة بالتوكنز",
    costTier: "مدفوع / توكنز",
    earningMechanism: "كسب غير مباشر عبر تصميم نماذج أولية وأتمتة نصية.",
    directEarning: false,
    privacyOrCautionNote:
      "تحذير خصوصية: وسيط غير رسمي — تجنب إرسال أي بيانات حساسة أو مفاتيح سرية.",
  },
  {
    id: "kling_video",
    name: "Kling 4.5 (فيديو AI)",
    url: "https://klingai.com",
    group: "ai-content-service",
    subCategory: "توليد فيديو إعلاني",
    serviceSummary: "توليد مقاطع فيديو بالذكاء الاصطناعي حتى 45 ثانية مع وضع مسودة 480p.",
    costLabel: "مدفوع (باقة أسبوعية من التطبيق ~$1.19)",
    costTier: "مدفوع / توكنز",
    earningMechanism: "كسب غير مباشر من بيع مقاطع إعلانية ومشاهد قصيرة للعملاء.",
    directEarning: false,
  },
  {
    id: "virality_ai",
    name: "ViralityAI",
    url: "https://viralityai.net",
    group: "ai-content-service",
    subCategory: "بحث المحتوى الرائج",
    serviceSummary: "تحليل أنماط المحتوى والخطافات (Hooks) الفيروسية للمقاطع القصيرة.",
    costLabel: "Freemium",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر عبر تقديم خطط محتوى وأفكار Shorts/Reels للعملاء.",
    directEarning: false,
  },
  {
    id: "perplexity_research",
    name: "Perplexity AI",
    url: "https://www.perplexity.ai",
    group: "ai-content-service",
    subCategory: "بحث موثق بالمصادر",
    serviceSummary: "محرك بحث ذكي يعطي إجابات مرتبطة بمصادر حية للتحقق وتجميع المعلومات.",
    costLabel: "مجاني + Pro",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر في إعداد تقارير السوق والملخصات البحثية.",
    directEarning: false,
  },
  {
    id: "consensus_elicit_scite",
    name: "Consensus · Elicit · Scite · Scholarcy",
    url: "https://consensus.app",
    group: "ai-content-service",
    subCategory: "أدوات البحث العلمي",
    serviceSummary:
      "تلخيص الأوراق العلمية المحكّمة، فحص الاستشهادات (Scite)، وتوليد بطاقات المراجعة (Scholarcy / Elicit).",
    costLabel: "Freemium (حصص مجانية محدودة)",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر في خدمات تلخيص الدراسات وإعداد الأدبيات للباحثين.",
    directEarning: false,
    privacyOrCautionNote: "راجع كل ورقة علمية بنفسك قبل تضمينها في أي تقرير أكاديمي.",
  },
  {
    id: "otter_elevenlabs_descript",
    name: "Otter.ai · ElevenLabs · Descript",
    url: "https://www.descript.com",
    group: "ai-content-service",
    subCategory: "صوت وتفريغ ومونتاج",
    serviceSummary:
      "Otter لتفريغ الصوتيات، ElevenLabs للتعليق الصوتي AI، وDescript للمونتاج النصي السريع.",
    costLabel: "Freemium (دقائق مجانية محدودة)",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر عبر بيع خدمات التفريغ الصوتي والتعليق والمونتاج.",
    directEarning: false,
  },
  {
    id: "gamma_skywork",
    name: "Gamma.app · Skywork.ai",
    url: "https://gamma.app",
    group: "ai-content-service",
    subCategory: "عروض تقديمية PPT",
    serviceSummary: "توليد عروض تقديمية ومستندات بصرية منظمة في دقائق قابلة للتصدير والتعديل.",
    costLabel: "Freemium",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر عبر بيع خدمة إعداد عروض الشركات والملفات التعريفية.",
    directEarning: false,
  },
  {
    id: "higgsfield_creatify_firefly",
    name: "Higgsfield · Creatify · Adobe Firefly · Midjourney",
    url: "https://firefly.adobe.com",
    group: "ai-content-service",
    subCategory: "صور وإعلانات فيديو",
    serviceSummary:
      "Firefly لصور آمنة تجارياً، Creatify لإعلانات المنتجات، وHiggsfield/Midjourney لتوليد مرئيات متقدمة.",
    costLabel: "Freemium / مدفوع (Midjourney مدفوع)",
    costTier: "مدفوع / توكنز",
    earningMechanism: "كسب غير مباشر عبر تصميم حملات إعلانية وصور منتجات للمتاجر.",
    directEarning: false,
  },
  {
    id: "writefull_zotero_overleaf_tableau",
    name: "Writefull · Zotero · Overleaf · Tableau",
    url: "https://www.zotero.org",
    group: "ai-content-service",
    subCategory: "كتابة أكاديمية وبيانات",
    serviceSummary:
      "Zotero لإدارة المراجع مجاناً، Overleaf لتحرير LaTeX، Writefull للتدقيق الأكاديمي، وTableau للرسوم البيانية.",
    costLabel: "مجاني / Freemium",
    costTier: "Freemium / جزئي",
    earningMechanism: "كسب غير مباشر عبر تنسيق الرسائل العلمية ولوحات البيانات للعملاء.",
    directEarning: false,
  },
];

export const GEMINI_PROMPT_SHORTCUTS: PromptShortcutItem[] = [
  {
    command: "/SWOT",
    title: "تحليل القوة والضعف والفرص والمخاطر",
    usage: "اكتبه في بداية البرومبت متبوعاً باسم المشروع أو المنتج لتحصل على تحليل رباعي منظم.",
  },
  {
    command: "/HookMaster",
    title: "توليد خطافات بداية الفيديو (أول 3 ثوانٍ)",
    usage: "استخدمه مع موضوع مقطعك لتوليد 5 جمل افتتاحية قوية لـ Shorts وReels.",
  },
  {
    command: "/ShortScript",
    title: "كتابة سكريبت فيديو قصير (30–45 ثانية)",
    usage: "اكتبه مع الفكرة والفئة المستهدفة لإنتاج نص مقسم إلى (خطاف + قيمة + دعوة لإجراء).",
  },
];

export const MCP_ADDONS_LIST: McpAddonItem[] = [
  { name: "AntV Chart", role: "توليد رسوم ومخططات بيانية للبيانات" },
  { name: "Supabase", role: "ربط وإدارة قواعد البيانات بسرعة" },
  { name: "Tavily", role: "بحث ويب دقيق لمساعد الذكاء الاصطناعي" },
  { name: "MarkItDown", role: "تحويل ملفات Word وPDF إلى Markdown" },
  { name: "Figma", role: "قراءة تصاميم الواجهات وتحويلها لكود" },
  { name: "GitHub", role: "إدارة المستودعات والملفات وطلبات الدمج" },
  { name: "Draw.io", role: "بناء مخططات تدفق وهندسة أنظمة" },
  { name: "Memory", role: "تخزين سياق المشروع وتفضيلات العمل" },
];

export const PLATFORM_RISK_RADAR: PlatformRiskAssessment[] = [
  // 1. REALISTIC
  {
    id: "risk_remote_employment",
    name: "Remote Employment & Outsourced (GitLab · Automattic · Canonical · ModSquad · SupportYourApp · ICUC)",
    url: "https://about.gitlab.com/jobs/",
    tier: "realistic",
    tierLabel: "واقعي ومستقر (الأكثر أماناً)",
    service: "توظيف كامل عن بُعد أو عقود خدمة عملاء وإدارة مجتمعات لشركات عالمية.",
    verdict: "المسار الأكثر أماناً واستقراراً متى تحقق القبول.",
    riskOrRealityDetails:
      "المنافسة عالية وتتطلب لغة إنجليزية قوية وسيرة ذاتية مركزة، لكن العلاقة التعاقدية واضحة والدخل شهري ومستقر.",
  },
  {
    id: "risk_remote_contractor",
    name: "Remote Contractor (OneForma · Welo Data · TELUS Digital)",
    url: "https://www.oneforma.com",
    tier: "realistic",
    tierLabel: "واقعي (دخل بالمشروع)",
    service: "مشاريع ترجمة وتقييم لغة وتدريب نماذج الذكاء الاصطناعي.",
    verdict: "خيار حقيقي ومتاح أحياناً للأردن والمنطقة العربية.",
    riskOrRealityDetails:
      "الدخل غير ثابت ويعتمد على توفر المشاريع واجتياز اختبارات القبول المجانية؛ لا تعتمد عليه كراتب مضمون.",
  },
  {
    id: "risk_ai_service_selling",
    name: "بيع خدمات تقنية وتصميمية بأدوات AI (21st.dev · LongCat · Kling · Gamma · Descript)",
    url: "https://21st.dev",
    tier: "realistic",
    tierLabel: "واقعي (أعلى عائد عند وجود عميل)",
    service: "تنفيذ شعارات 3D، فيديوهات شرح، عروض تقديمية، ومواقع وتسليمها لعميل.",
    verdict: "الأداة نفسها لا تدفع مالاً — العميل هو من يدفع مقابل النتيجة النهائية.",
    riskOrRealityDetails:
      "لا تشترِ باقات توكنز أو اشتراكات (مثل LongCat أو Kling) قبل تأمين عميل يدفع أو الاتفاق على السعر.",
  },
  {
    id: "risk_app_testing",
    name: "اختبار المواقع والألعاب (PlaytestCloud · Userlytics · Userbrain)",
    url: "https://www.userlytics.com",
    tier: "realistic",
    tierLabel: "واقعي (دخل جانبي فقط)",
    service: "تسجيل الشاشة والصوت أثناء تجربة موقع أو تطبيق أو لعبة وإبداء الملاحظات.",
    verdict: "منصات حقيقية وتدفع فعلياً $5–$15 للاختبار.",
    riskOrRealityDetails:
      "الاختبارات غير يومية والمنافسة على الحجز سريعة؛ سقفها الواقعي ~$50–$100 شهرياً كدخل جانبي.",
  },
  {
    id: "risk_ugc_eli",
    name: "تعاونات البراندات و UGC (منصة إلي Eli · Biss · Ashos · Uruka · NaayIraq)",
    url: null,
    tier: "realistic",
    tierLabel: "واقعي (يبدأ بهدايا منتجات)",
    service: "ربط صناع المحتوى الصغار مع براندات لإنتاج محتوى مراجعة أو يوميات.",
    verdict: "سوق حقيقي إذا أتقنت التصوير والمونتاج، لكنه لا يبدأ نقدياً غالباً.",
    riskOrRealityDetails:
      "في البداية أغلب التعاونات تكون هدايا مجانية (Gifted) وتصل مرحلة $50–$200 للفيديو بعد بناء معرض نماذج UGC قوي. منصة إلي تفتقر لرابط وتفاصيل عقد موثقة في الملاحظات فافحص شروطها أولاً.",
  },

  // 2. MODERATE / HIGH OPERATIONAL FRICTION
  {
    id: "risk_dropshipping_ebay",
    name: "DropFind AI + eBay + AliExpress (الدروب شيبينج)",
    url: "https://dropfind-ai-production.up.railway.app",
    tier: "moderate-risk",
    tierLabel: "قيود ومخاطر تشغيلية عالية",
    service: "أداة البحث عن منتجات من AliExpress وبيعها على eBay بهامش سعري.",
    verdict: "الأرقام النظرية (شراء $5.35 وبيع $29.15) تتجاهل العقبات القانونية والتشغيلية.",
    riskOrRealityDetails:
      "مخاطر إغلاق حساب eBay في الأردن والمنطقة بسبب سياسات الشحن من AliExpress، تجميد الأموال، صعوبة السحب، وتكلفة المرتجعات وخدمة العملاء.",
  },
  {
    id: "risk_toot4_clipping",
    name: "Toot4 (حملات قص الفيديوهات Clipping)",
    url: "https://toot4.com",
    tier: "moderate-risk",
    tierLabel: "عائد منخفض جداً مقابل الجهد",
    service: "قص فيديوهات طويلة إلى مقاطع قصيرة مقابل عائد لكل 1000 مشاهدة.",
    verdict: "معدل $0.25 لكل 1000 مشاهدة ضئيل للغاية ويستنزف الوقت.",
    riskOrRealityDetails:
      "تحقيق $25 يتطلب 100,000 مشاهدة وحد السحب غير مؤكد بالكامل؛ تقديم خدمة مونتاج مباشرة لعميل بسعر ثابت أكثر جدوى بكثير.",
  },
  {
    id: "risk_skillwave_math",
    name: "بيع منتج رقمي رخيص أو خدمة غالية (مثال $10×10 يومياً أو $1000×3 شهرياً)",
    url: null,
    tier: "moderate-risk",
    tierLabel: "معادلة نظرية تعتمد على التسويق",
    service: "نموذج تسعير المنتجات الرقمية أو خدمات الـ High-Ticket.",
    verdict: "المعادلة الحسابية صحيحة، لكنها تفترض وجود جمهور جاهز أو ميزانية إعلانات ناجحة.",
    riskOrRealityDetails:
      "بدون خطة تسويق واضحة أو قاعدة متابعين تثق بك، لن يبيع المنتج الرقمي من تلقاء نفسه.",
  },

  // 3. AVOID / EXAGGERATED / PRIVACY & SCAM RISK
  {
    id: "risk_ulio_ai",
    name: "Ulio AI",
    url: "https://ulio.ai",
    tier: "avoid-hype",
    tierLabel: "مبالغة تسويقية واضحة",
    service: "الترويج لبناء موظف استقبال ذكي وبيعه للشركات.",
    verdict: "ادعاء ربح $2000 في 45 ثانية ولوحة $4892 شهرياً هو طُعم بيعي غير واقعي.",
    riskOrRealityDetails:
      "البيع للشركات المحلية يتطلب إقناعاً ميدانياً ودعماً فنياً وتكاليف API مستمرة، وليس ربحاً آلياً بضغطة زر.",
  },
  {
    id: "risk_dropmax",
    name: "Dropmax",
    url: "https://dropmax.io",
    tier: "avoid-hype",
    tierLabel: "واجهة أرباح مضللة",
    service: "بناء متجر دروب شيبينج جاهز خلال دقائق.",
    verdict: "عرض أرقام مبيعات مثل $55.55K وأرباح $12,456 مضلل للمبتدئين.",
    riskOrRealityDetails:
      "المتجر الجاهز بلا حملات إعلانية ناجحة ولا زبائن فعليين قيمته العملية صفر.",
  },
  {
    id: "risk_capafy_clonecut",
    name: "Capafy CloneCut",
    url: "https://capafy.ai",
    tier: "avoid-hype",
    tierLabel: "ادعاءات مبالغ فيها + مدفوع",
    service: "توليد فيديوهات قنوات أطفال أو فيديوهات UGC لمنتجات Amazon.",
    verdict: "تقديرات $1000–$5000 للمليون مشاهدة وأفلييت أمازون مضخمة ولا تعكس قيود المنصات.",
    riskOrRealityDetails:
      "الأداة مدفوعة، وقنوات الأطفال تخضع لقيود إعلانية صارمة (Made for Kids)، كما تفرض منصات الفيديو تدقيقاً على المحتوى المكرر.",
  },
  {
    id: "risk_linktutor_remotely",
    name: "Remotely / linktutor.pro",
    url: "https://linktutor.pro",
    tier: "avoid-hype",
    tierLabel: "محذّر منه (تسويق كورس مدفوع)",
    service: "إعلانات وظائف عمل عن بُعد براتب $500–$3000 عبر واتساب.",
    verdict: "أسلوب تسويقي مضلل لبيع دورات لغة إنجليزية مدفوعة بغطاء التوظيف.",
    riskOrRealityDetails: "الوظيفة غير مضمونة؛ لا تدفع رسوم تدريب أو كورس بناءً على وعد بوظيفة لاحقة.",
  },
  {
    id: "risk_productive_playhouse",
    name: "Productive Playhouse (الرد على رسائل بـ AI)",
    url: null,
    tier: "avoid-hype",
    tierLabel: "مخاطرة خصوصية وغموض شروط",
    service: "الرد على رسائل مقابل $2 لكل رسالة «مقبولة».",
    verdict: "شروط القبول وحد السحب والجهة الدافعة غير واضحة.",
    riskOrRealityDetails:
      "تجنب إرسال صورة الهوية الشخصية أو ربط رقم هاتفك الشخصي مع جهات أو روابط بايو غير موثقة.",
  },
  {
    id: "risk_unofficial_proxies",
    name: "BlackPig AI / AshnaAI (كوسطاء غير رسميين) · MelonAPI · ZakaDeep · Nous · Lemo · حيل VPN",
    url: null,
    tier: "avoid-hype",
    tierLabel: "تحذير أمن بيانات وحظر حسابات",
    service: "وسطاء غير رسميين للنماذج أو حيل تفعيل خصومات عبر VPN.",
    verdict: "خطر تسرب البيانات أو إغلاق حساباتك الرسمية (مثل Google).",
    riskOrRealityDetails:
      "لا ترفع أي ملفات خاصة، كود عملاء، كلمات سر، أو صور وجوه على وسطاء غير رسميين، وتجنب تماماً حيل VPN وMelonAPI وZakaDeep وNous وLemo.",
  },
];

export const CLARIFIED_NON_EARNING_MENTIONS: Array<{ name: string; clarification: string }> = [
  {
    name: "منصة شمسنا الأردن",
    clarification: "وردت بعروض أسعار نظام شمسي 5.5kWp لعميلة (2,503 – 2,778 د.أ)، دون رابط رسمي أو آلية عمولة موثقة.",
  },
  {
    name: "NZOI Jordan",
    clarification: "رابط لمتجر يبيع منتج جهاز مساج يد، وليس منصة ربح أو عمل حر.",
  },
  {
    name: "Whitescreen.online & BrowserGP",
    clarification: "مواقع ترفيه ومقالب (شاشة تحديث وهمية ولعبة F1)، ولا تقدم خدمات عمل أو كسب.",
  },
];
