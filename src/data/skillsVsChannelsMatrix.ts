export interface SkillProfileItem {
  id: string;
  order: number;
  category: "بيانات وتقنية" | "محتوى ولغة" | "تصميم وفيديو" | "تسويق محلي وفحص";
  skillName: string;
  whatItMeans: string;
  concreteDeliverables: string[];
  toolsAndAi: string;
  linkedChannelIds: string[];
  levelToStart: "مبتدئ (1–3 أيام)" | "متوسط (أسبوع)" | "تخصصي";
}

export interface EarningChannelItem {
  id: string;
  order: number;
  channelName: string;
  channelType: "عمل حر وخدمات" | "مهام ومنصات ذكية" | "أصول رقمية ومحتوى" | "خدمة محلية مباشرة";
  platforms: string;
  howItPays: string;
  realisticRange: string;
  requiredSkillIds: string[];
  firstActionStep: string;
  trapWarning: string;
}

export const SKILLS_CATALOG: SkillProfileItem[] = [
  {
    id: "skill_data_sheets",
    order: 1,
    category: "بيانات وتقنية",
    skillName: "تنظيف البيانات وبناء جداول Excel / Google Sheets والتحليل",
    whatItMeans:
      "توحيد الأعمدة، إزالة الفراغات والتكرار (TRIM / Remove Duplicates)، وبناء معادلات محمية (IFERROR / COUNTIF / SUMIFS / XLOOKUP) وجداول متابعة ومخزون.",
    concreteDeliverables: [
      "ملف CSV/XLSX نظيف مع تقرير قبل/بعد",
      "لوحة متابعة مشاريع أو مبيعات بقوائم منسدلة",
      "حاسبات مالية ونماذج مخزون (EOQ/ROP)",
    ],
    toolsAndAi: "Google Sheets · Excel · Python · Google Apps Script · Gemini لتوليد الصيغ والاختبار",
    linkedChannelIds: ["ch_micro", "ch_freelance", "ch_digital"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_gbp_local",
    order: 2,
    category: "تسويق محلي وفحص",
    skillName: "إنشاء وتوثيق وتحسين خرائط جوجل (Google Business Profile)",
    whatItMeans:
      "إعداد ملف النشاط التجاري عبر business.google.com مجاناً، المطالبة بالملفات المكررة (Claim)، ضبط الدبوس بدقة، تصوير/توجيه فيديو التوثيق المتواصل، وتهيئة نظام التقييمات الحقيقي.",
    concreteDeliverables: [
      "ملف خريطة موثق باسم المحل وحساب Gmail الخاص بصاحب العمل",
      "ضبط التصنيف الدقيق والوصف (750 حرف) و10 صور حقيقية",
      "رابط مباشر وكود QR لجمع تقييمات حقيقية",
    ],
    toolsAndAi: "Google Business Profile (مجاني 100%) · Gemini لكتابة الوصف · مولد QR مجاني",
    linkedChannelIds: ["ch_local_gbp", "ch_micro"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_qa_ux",
    order: 3,
    category: "تسويق محلي وفحص",
    skillName: "فحص المواقع وتجربة المستخدم واختبار الجودة (QA & UX Audit)",
    whatItMeans:
      "اكتشاف بطء التحميل، أخطاء التجاوب على الجوال (375px)، الروابط المعطلة (404)، ونقاط ارتباك المشتري مع توثيقها بالصوت أو في تقرير منظم.",
    concreteDeliverables: [
      "جلسات اختبار صوتية ومرئية مسجلة (10–20 دقيقة)",
      "تقرير تدقيق موقع من 5 صفحات بالصور والأرقام",
      "قائمة فحص ما قبل الإطلاق (Pre-Launch QA Checklist)",
    ],
    toolsAndAi: "أدوات المطور (F12) · Google PageSpeed Insights · Loom · أمر /browser في Antigravity · Gemini",
    linkedChannelIds: ["ch_ux_testing", "ch_micro", "ch_freelance"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_lang_teaching",
    order: 4,
    category: "محتوى ولغة",
    skillName: "التدقيق اللغوي وإعداد أوراق العمل والتدريس اللغوي",
    whatItMeans:
      "تنقيح المقالات والأبحاث باستخدام Track Changes، إعداد بنوك الأسئلة والملخصات الدراسية، وتبسيط قواعد اللغة العربية أو المواد الدراسية للمتعلمين.",
    concreteDeliverables: [
      "نصوص مدققة (نسخة تتبع تعديلات + نسخة نهائية نظيفة)",
      "بنوك أسئلة 9 أعمدة أو أوراق عمل PDF للأطفال والطلاب",
      "حصص تدريس مباشرة أونلاين (30–60 دقيقة)",
    ],
    toolsAndAi: "معجم المعاني (almaany.com) · Word/Docs Suggesting · Jamovi للإحصاء التربوي · Gemini",
    linkedChannelIds: ["ch_tutoring", "ch_micro", "ch_digital"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_design_templates",
    order: 5,
    category: "تصميم وفيديو",
    skillName: "التصميم البصري وقوالب العرض والطباعة (Photopea / Inkscape)",
    whatItMeans:
      "تصميم منشورات سوشيال ميديا، سير ذاتية، حقائب تعريفية PDF، شعارات متجهة SVG، وملفات طباعة عند الطلب بخلفية شفافة PNG 300 DPI.",
    concreteDeliverables: [
      "باقات منشورات سوشيال ميديا وبطاقات منتجات",
      "ملفات تعريفية وعروض تقديمية (Pitch Decks)",
      "تصاميم طباعة عند الطلب بمقاس 4500x5400 PNG",
    ],
    toolsAndAi: "Photopea (photopea.com) · Inkscape · Canva المجاني · Figma MCP · Gemini للنصوص",
    linkedChannelIds: ["ch_micro", "ch_digital", "ch_pod"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_web_automation",
    order: 6,
    category: "بيانات وتقنية",
    skillName: "تطوير الواجهات الخفيفة والأتمتة الذكية (Web / Python / MCPs)",
    whatItMeans:
      "بناء صفحات هبوط وأدوات حاسبة HTML متجاوبة، كتابة سكربتات Python وApps Script، وإصلاح أخطاء المواقع باستغلال أوامر Antigravity وإضافات MCP الرسمية.",
    concreteDeliverables: [
      "صفحات تعريفية وحاسبات ويب تفاعلية منشورة مجاناً",
      "سكربتات أتمتة بريد وتقارير Google Sheets",
      "إصلاح أخطاء واجهات وتكامل بيانات للعملاء",
    ],
    toolsAndAi:
      "Google AI Studio · Antigravity (/browser, /learn, /schedule, /teamwork) · CLAUDE.md (قواعد كارباثي) · GitHub 1s/Diagram/Dev/Ingest · GitHub MCPs · awesome-free-llm-apis · Kitani API · Stitch & Opal",
    linkedChannelIds: ["ch_freelance", "ch_digital", "ch_micro", "ch_adsense_blog"],
    levelToStart: "متوسط (أسبوع)",
  },
  {
    id: "skill_video_clipping",
    order: 7,
    category: "تصميم وفيديو",
    skillName: "التفريغ الصوتي والمونتاج القصير وتقطيع الفيديو التحريري",
    whatItMeans:
      "تحويل الصوتيات إلى نصوص دقيقة بعلامات الترقيم، ومونتاج المقاطع القصيرة وإضافة العناوين والترجمة (Captions) وتعديل المقاطع إبداعياً لتفادي تكرار المحتوى.",
    concreteDeliverables: [
      "تفريغ نصي نظيف لمحاضرات وبودكاست (عبر Whisper أو يدوياً)",
      "مقاطع قصيرة (Reels/Shorts/TikTok) بعناوين جذابة وموسيقى خالية من حقوق النشر",
      "شروحات شاشة تعليمية للعملاء",
    ],
    toolsAndAi:
      "Kdenlive (مجاني بلا علامة مائية) · Whisper · FFmpeg · Incompetech (موسيقى بلا حقوق) · Descript · Loom · Google AI Studio TTS",
    linkedChannelIds: ["ch_micro", "ch_clipping", "ch_freelance", "ch_ugc"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_ai_eval_osint",
    order: 8,
    category: "بيانات وتقنية",
    skillName: "تقييم مخرجات الذكاء الاصطناعي والبحث المنضبط (AI Eval & OSINT)",
    whatItMeans:
      "الالتزام الصارم بدليل التعليمات (Guidelines) للمقارنة بين إجابتين أو تصنيف البيانات، بالإضافة لفحص الظهور الرقمي العام عبر أدوات OSINT بإذن صاحب الشأن.",
    concreteDeliverables: [
      "تقييمات دقيقة لإجابات النماذج بالعربية أو الإنجليزية",
      "مراجعة وتصنيف نصوص أو نتائج بحث وفق قواعد المنصة",
      "تقرير ظهور رقمي (فحص حسابات عامة بموافقة المالك)",
    ],
    toolsAndAi: "Gemini للمقارنة الأولية · معجم المعاني · fingerprint.to (ديمو مجاني للفحص العام)",
    linkedChannelIds: ["ch_ai_eval", "ch_ux_testing"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_research_study",
    order: 9,
    category: "محتوى ولغة",
    skillName: "البحث الأكاديمي وتلخيص المصادر وإعداد المواد الدراسية (NotebookLM & ResearchRabbit)",
    whatItMeans:
      "رفع المراجع والملفات الدراسية لاستخراج ملخصات وبطاقات استذكار، وتتبع الأوراق العلمية عبر ResearchRabbit مع التحقق الإلزامي من كل مرجع في Google Scholar ومنع النسخ الآلي.",
    concreteDeliverables: [
      "خرائط أبحاث ومراجع محققة الروابط والمؤلفين",
      "ملخصات كتب ومحاضرات وبنوك بطاقات استذكار منظمة",
      "تنسيق وصياغة أكاديمية خالية من الأخطاء والانتحال",
    ],
    toolsAndAi:
      "NotebookLM (مجاني 100%) · ResearchRabbit · Google Scholar (للتحقق الإلزامي) · Jenni AI للصياغة · watch-video لتلخيص الدروس",
    linkedChannelIds: ["ch_micro", "ch_freelance", "ch_tutoring", "ch_digital"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
  {
    id: "skill_ugc_pod_ads",
    order: 10,
    category: "تصميم وفيديو",
    skillName: "صناعة فيديوهات الإعلانات القصيرة (UGC) وتصاميم الطباعة عند الطلب (POD)",
    whatItMeans:
      "تصوير ومونتاج فيديو تفاعلي قصير (15–30 ثانية) لمنتج شركة دون الحاجة لمتابعين، أو ابتكار تصاميم أصلية مفرغة الخلفية للطباعة عبر Printify بعد دراسة الطلب.",
    concreteDeliverables: [
      "فيديو UGC عمودي 1080p بخطاف بصري في أول ثانيتين",
      "تصاميم قمصان وأكواب أصلية (غير منسوخة) بخلفية شفافة 300 DPI",
      "إعلانات مصورة ولوحات Storyboard لمتاجر ومشاريع محلية",
    ],
    toolsAndAi:
      "كاميرا الهاتف + إضاءة طبيعية · Kdenlive · Photopea / Inkscape · Incompetech · Depth of Field Simulator · StoryTribe",
    linkedChannelIds: ["ch_ugc", "ch_clipping", "ch_digital"],
    levelToStart: "مبتدئ (1–3 أيام)",
  },
];

export const EARNING_CHANNELS_CATALOG: EarningChannelItem[] = [
  {
    id: "ch_local_gbp",
    order: 1,
    channelName: "خدمة خرائط جوجل المحلية (Google Business Profile)",
    channelType: "خدمة محلية مباشرة",
    platforms: "تواصل مباشر مع المحلات والعيادات والمطاعم المحلية · مستقل · خمسات",
    howItPays:
      "إنشاء وتوثيق وتحسين ملف المحل على خرائط جوجل. الخدمة من جوجل مجانية 100%، والعميل يدفع لك مقابل الإعداد الصحيح وتفادي أخطاء الإيقاف.",
    realisticRange: "20–50 دينار أردني ($30–$70) لمرة واحدة للملف + $20–$30/شهر للإدارة اختيارياً",
    requiredSkillIds: ["skill_gbp_local", "skill_qa_ux"],
    firstActionStep:
      "ابحثي في خرائط جوجل عن 10 محلات أو عيادات قريبة بدون صور أو غير موثقة (Claimed)، وجهّزي عرض إعداد بحساب المالك نفسه.",
    trapWarning:
      "ممنوع إنشاء الملف بحسابكِ الشخصي ثم احتجازه، وممنوع بيع تقييمات وهمية أو طلب كلمة سر Gmail صاحب المحل أو وعده بالمركز الأول.",
  },
  {
    id: "ch_micro",
    order: 2,
    channelName: "منصات الخدمات المصغرة ذات النطاق المحدد",
    channelType: "عمل حر وخدمات",
    platforms: "خمسات · كفيل · Fiverr · Kwork",
    howItPays:
      "نشر خدمة واضحة المخرج والسعر والمدة (تنظيف CSV، تدقيق 1000 كلمة، تقرير تدقيق موقع، باقة منشورات، تفريغ صوتي) واستلام الطلبات.",
    realisticRange: "$5 – $35 للخدمة الواحدة (مناسب لتحقيق $5–$10 يومياً للطلاب)",
    requiredSkillIds: [
      "skill_data_sheets",
      "skill_qa_ux",
      "skill_lang_teaching",
      "skill_design_templates",
      "skill_video_clipping",
      "skill_gbp_local",
    ],
    firstActionStep:
      "انشري خدمتين محددتين بعينات حقيقية، وراقبي قسم «طلبات الخدمات غير الموجودة» لتقديم عرض مخصص خلال أول 15 دقيقة.",
    trapWarning: "تجنبي الوعود المبهمة؛ وضّحي دائماً ما يشمله السعر وما هو خارجه لتجنب الإلغاء.",
  },
  {
    id: "ch_freelance",
    order: 3,
    channelName: "منصات المشاريع والعقود الحرة وبناء مواقع الأنشطة المحلية",
    channelType: "عمل حر وخدمات",
    platforms: "مستقل · Upwork · Contra · Freelancer.com · تواصل محلي من خرائط جوجل (Web Design)",
    howItPays:
      "تقديم عروض لحل مشكلة محددة أو بناء صفحة هبوط/متجر سريع لنشاط محلي على خرائط جوجل ($200–$500 واقعياً لا $5,000) أو أتمتة جداول وتحليل استبيانات.",
    realisticRange: "$25 – $150+ (مشاريع صغيرة) · $200 – $500 (موقع محلي مخصص)",
    requiredSkillIds: [
      "skill_data_sheets",
      "skill_web_automation",
      "skill_qa_ux",
      "skill_video_clipping",
      "skill_research_study",
    ],
    firstActionStep:
      "جهّزي 2–3 نماذج عمل منشورة على GitHub Pages واضبطي ملف CLAUDE.md قبل قبول أي مشروع تطوير.",
    trapWarning:
      "اطلبي دائماً عرض سعر وعقداً مكتوباً يثبت ملكية الكود المصدري والدومين، وتجنبي إرسال رسائل عشوائية مزعجة (Spam) عند جلب العملاء.",
  },
  {
    id: "ch_digital",
    order: 4,
    channelName: "بيع المنتجات الرقمية والقوالب الجاهزة",
    channelType: "أصول رقمية ومحتوى",
    platforms: "Payhip ($0 حد أدنى) · Gumroad · Etsy · Podia · Lemon Squeezy · Envato",
    howItPays:
      "تصميم ملف أو قالب أو أداة ويب مرة واحدة (حاسبة، منظم مالي، أوراق عمل، قوالب سيرة ATS، حزمة Prompts) وبيعه بشكل متكرر للتحميل الفوري.",
    realisticRange: "$5 – $25 للمنتج (دخل تراكمي متكرر بعد البناء)",
    requiredSkillIds: [
      "skill_data_sheets",
      "skill_design_templates",
      "skill_lang_teaching",
      "skill_web_automation",
      "skill_research_study",
      "skill_ugc_pod_ads",
    ],
    firstActionStep:
      "ابدئي بـ Payhip (بدون حد سحب $100) وسعّري المنتج بين $7–$15 مع ملف README و3 صور معاينة.",
    trapWarning: "لا تسعّري بأقل من $5 لأن رسوم PayPal/Stripe الثابتة تلتهم هامش الربح.",
  },
  {
    id: "ch_ai_eval",
    order: 5,
    channelName: "منصات تدريب وتقييم الذكاء الاصطناعي والعمل عن بُعد",
    channelType: "مهام ومنصات ذكية",
    platforms:
      "Outlier · Mindrift · Toloka · Clickworker · OneForma · CrowdGen · DataAnnotation · Alignerr · Lionbridge · Welocalize · ModSquad · Mercor",
    howItPays:
      "اجتياز اختبارات التأهيل اللغوية أو البرمجية ثم تنفيذ مهام مقارنة مخرجات وتصنيف بيانات ومراجعة محتوى أو إشراف مجتمعات عن بُعد.",
    realisticRange: "$5 – $25+/ساعة حسب اللغة والتخصص وتوفر المهام",
    requiredSkillIds: ["skill_ai_eval_osint", "skill_lang_teaching", "skill_web_automation"],
    firstActionStep:
      "أكملي اختبار التأهيل بقراءة دليل التعليمات (Guidelines) حرفياً لأن 80% من القبول يعتمد على الدقة لا السرعة.",
    trapWarning:
      "احذري بوتات تلجرام المجهولة برابط إحالة أو من يطلب رسوماً للتفعيل؛ كل المنصات الرسمية مجانية التسجيل.",
  },
  {
    id: "ch_ux_testing",
    order: 6,
    channelName: "اختبار تجربة المستخدم والأبحاث والـ OSINT المصرّح",
    channelType: "مهام ومنصات ذكية",
    platforms: "UserTesting · Trymata · TestingTime · UserCrowd · uTest · Prolific · Respondent.io",
    howItPays:
      "تسجيل شاشة وصوت أثناء تجربة مواقع جديدة، أو الإجابة عن دراسات أكاديمية وبحثية محترمة مقابل مبلغ ثابت لكل جلسة.",
    realisticRange: "$5 – $15 لكل اختبار قصير ($10 قياسي على UserTesting)",
    requiredSkillIds: ["skill_qa_ux", "skill_ai_eval_osint"],
    firstActionStep:
      "أكملي ملفك الشخصي 100% وسجّلي عينة الميكروفون في غرفة هادئة على UserTesting وProlific.",
    trapWarning: "توفّر الاختبارات يتذبذب يومياً حسب البلد والفئة المستهدفة؛ لا تعتمدي عليها وحدها كمصدر يومي ثابت.",
  },
  {
    id: "ch_tutoring",
    order: 7,
    channelName: "التدريس الخصوصي وتعليم اللغة العربية والمهارات أونلاين",
    channelType: "عمل حر وخدمات",
    platforms: "Preply · iTalki · Outschool · Superprof · TutorMe · Udemy",
    howItPays:
      "إنشاء ملف معلم بفيديو تعريفي 60–90 ثانية وتقديم حصص مباشرة بالساعة أو باقات دروس أو دورات مسجلة.",
    realisticRange: "$8 – $20+/ساعة للمبتدئ ثم يرتفع مع التقييمات",
    requiredSkillIds: ["skill_lang_teaching", "skill_data_sheets", "skill_research_study"],
    firstActionStep:
      "جهّزي 3 خطط دروس تجريبية PDF (تعارف، قراءة، محادثة) وسعّري بـ $8–$10 لأول 5 طلاب لبناء التقييمات.",
    trapWarning: "على Preply تقتطع المنصة عمولة عالية من الدرس التجريبي الأول ثم تنخفض تدريجياً مع زيادة ساعاتك.",
  },
  {
    id: "ch_clipping",
    order: 8,
    channelName: "حملات إعادة النشر (Clipping) والطباعة عند الطلب (Printify + Etsy)",
    channelType: "أصول رقمية ومحتوى",
    platforms: "Content Rewards · Printify + Etsy · Redbubble · TeePublic · Zazzle · Society6",
    howItPays:
      "في Clipping: تقطيع وتعديل فيديوهات الحملات المعتمدة (~$0.50 لكل 1,000 مشاهدة). وفي POD: ربط تصاميم أصلية على Printify بمتجر Etsy للطباعة والشحن عند الطلب.",
    realisticRange: "Clipping: حتى $800 حد حملة | POD: الربح الصافي يبدأ $4–$10 للقطعة بعد التكلفة",
    requiredSkillIds: ["skill_video_clipping", "skill_design_templates", "skill_ugc_pod_ads"],
    firstActionStep:
      "في POD ابتكري فكرة مستوحاة غير منسوخة بخلفية شفافة 300 DPI، واحسبي تكلفة Printify والشحن ورسوم Etsy قبل التسعير.",
    trapWarning:
      "أرقام $86K في POD و$29K في Clipping هي مبيعات إجمالية أو قصوى تسويقياً؛ نسخ شخصيات محمية بحقوق النشر يغلق حساب Etsy فوراً.",
  },
  {
    id: "ch_ugc",
    order: 9,
    channelName: "صناعة فيديوهات الإعلانات القصيرة للعلامات التجارية (UGC)",
    channelType: "أصول رقمية ومحتوى",
    platforms: "SideShift (app.sideshift.app) · عروض مباشرة لمتاجر محلية · التحقق المسبق من المنصات الناشئة (مثل Toot4)",
    howItPays:
      "تنفيذ فيديو 15–30 ثانية يشرح أو يجرّب منتجاً للعلامة التجارية لتنشره كإعلان لديها (لا يتطلب وجود متابعين في حسابك).",
    realisticRange: "$10 – $40 للفيديو الثابت أو $70 – $700+ لكل دورة حملة حسب الشروط",
    requiredSkillIds: ["skill_ugc_pod_ads", "skill_video_clipping"],
    firstActionStep:
      "أنشئي 3 نماذج فيديو عمودية قصيرة لمنتجات في منزلك كـ Portfolio، وتحققّي من دعم السحب في بلدك داخل SideShift قبل التقديم.",
    trapWarning:
      "تجاهلي أرقام لوحات الصدارة ($223K) وتطبيقات المتاجر المقلدة، ولا تشاركي كلمات سر حساباتك أو تدفعي رسوم اشتراك للتقديم.",
  },
  {
    id: "ch_adsense_blog",
    order: 10,
    channelName: "التدوين التخصصي ومواقع المحتوى وإعلانات AdSense",
    channelType: "أصول رقمية ومحتوى",
    platforms: "Blogger / WordPress + Google AdSense + Google Search Console",
    howItPays:
      "نشر مقالات وأدلة تعليمية أصلية تحل مشاكل بحثية محددة، ثم عرض إعلانات AdSense المتجاوبة بعد قبول الموقع وجلب زيارات بحث عضوية.",
    realisticRange: "دخل تراكمي متوسط وطويل المدى (يعتمد على الزيارات وجودة النيتش)",
    requiredSkillIds: ["skill_web_automation", "skill_lang_teaching", "skill_research_study"],
    firstActionStep:
      "انشري مقالات أصلية تفوق 350–400 كلمة، وادمجِي إعلانات In-Article في المنتصف والنهاية مع فحص عدم حجب CSS لها.",
    trapWarning:
      "التدوين لا يدر دخلاً خلال 3 أيام؛ ولا تنقري أبداً على إعلاناتك أو تشتري زيارات وهمية لأن ذلك يغلق حساب AdSense نهائياً.",
  },
];

export const GOOGLE_BUSINESS_PROFILE_PLAYBOOK = {
  title: "دليل خدمة خرائط جوجل للأعمال (Google Business Profile)",
  subtitle:
    "الخدمة من جوجل مجانية 100%؛ أنت تبيع خبرة الإعداد النظيف، ضبط الدبوس، التوثيق بدون أخطاء، وحماية الملف من الإيقاف بسعر عادل (20–50 دينار أردني / $30–$70 لمرة واحدة).",
  stages: [
    {
      stage: "1. التجهيز قبل البدء",
      points: [
        "إنشاء أو استخدام حساب Gmail خاص بالمحل نفسه (وليس حسابك الشخصي ولا حساب موظف) لتبقى الملكية لصاحب العمل.",
        "اسم المحل كما هو على اللافتة بالضبط بدون حشو كلمات مثل «أفضل» أو «عمان» أو رقم هاتف (الحشو يسبب إيقاف الملف).",
        "عنوان دقيق + معلم قريب واضح، ورقم هاتف يرد عليه أحد في ساعات الدوام.",
        "10 صور حقيقية: الواجهة من الخارج، المكان من الداخل، والمنتجات أو العمل الفعلي.",
      ],
    },
    {
      stage: "2. البحث والمطالبة بالملكية (Claim)",
      points: [
        "ابحثي عن اسم المحل أولاً على خرائط جوجل؛ كثير من المحلات أضافها زبائن سابقون.",
        "إذا كان موجوداً، اطلبي ملكيته (Claim this business) ولا تنشئي ملفاً ثانياً مكرراً لأن التكرار يشتت الزبائن ويُغلق.",
      ],
    },
    {
      stage: "3. إنشاء الملف وضبط الدبوس (Pin)",
      points: [
        "اختيار التصنيف الأدق من business.google.com (مثلاً: «مطعم همبرغر» بدل «مطعم» عام).",
        "تحريك الدبوس (Pin) بدقة فوق مدخل المحل نفسه وليس على الشارع العام.",
        "للأنشطة التي تذهب للعميل (صيانة/توصيل منزلي): إخفاء العنوان وتحديد «منطقة خدمة» فقط؛ المكاتب الوهمية وصناديق البريد ممنوعة.",
      ],
    },
    {
      stage: "4. التوثيق (أهم خطوة)",
      points: [
        "جوجل هو من يحدد وسيلة التوثيق (رسالة/اتصال/إيميل/فيديو قصير/بطاقة بريدية).",
        "التوثيق بالفيديو هو الأكثر شيوعاً: مقطع واحد متواصل بدون قص يُظهر اللافتة، دخول المحل، وفتحه أو إدارة العمل.",
        "المراجعة تستغرق حتى 5 أيام عمل؛ لا تعدّلي الاسم أو العنوان أثناء المراجعة حتى لا يعيد النظام التوثيق من الصفر.",
      ],
    },
    {
      stage: "5. الإكمال ونظام التقييمات",
      points: [
        "تعبئة ساعات الدوام، مواسم الأعياد، وصف حتى 750 حرفاً، الخدمات، والواتساب/الموقع.",
        "توليد رابط تقييم مباشر + كود QR يوضَع على الكاشير أو يُرسل بعد الطلب لتشجيع تقييمات حقيقية.",
        "يُمنع منعاً باتاً شراء تقييمات أو إعطاء هدايا مقابل تقييم إيجابي لأن جوجل يحذفها ويعاقب الملف.",
      ],
    },
  ],
  trustCheckQuestions: [
    "فرجيني 3 ملفات حية عملتها وأفتحها بنفسي على خرائط جوجل (وليس سكرين شوت فقط).",
    "هل رح يضل الملف بحسابي أنا أم بحسابك؟ (الجواب الصحيح الوحيد: بحساب المالك 100%).",
    "ما طريقة التوثيق؟ (أي ادعاء بـ «طريقة سرية» أو «دفع لجوجل لتحسين الترتيب» علامة احتيال).",
    "كم السعر وماذا يشمل؟ (السعر العادل للملف الواحد مرة واحدة 20–50 دينار / $30–$70 وليس 150 دينار أو باقة تقييمات مزيفة).",
    "ماذا لو رُفض التوثيق؟ (الموثوق يعيد تصوير فيديو أوضح ويتابع؛ النصاب يطلب دفعاً إضافياً).",
  ],
  copyableOfferAd: `خدمة إعداد وتوثيق وتحسين ملف نشاطك التجاري على خرائط جوجل (Google Business Profile)

ملاحظة شفافة: خدمة جوجل نفسها مجانية 100%، وأنا أقدّم لك تنفيذها وإكمالها باحترافية وتوثيقها في حساب Gmail الخاص بنشاطك أنت لتبقى المالك الوحيد للملف دائماً.

ماذا يشمل التنفيذ (دفعة واحدة)؟
1) فحص وجود ملف سابق والمطالبة بملكيته (Claim) لمنع التكرار والإيقاف.
2) ضبط التصنيف الدقيق، الوصف (750 حرف)، ساعات الدوام، وتحريك الدبوس (Pin) على مدخل المحل بدقة.
3) تجهيز قائمة متطلبات فيديو التوثيق + رفع 10 صور حقيقية منظمة.
4) إنشاء رابط تقييم مباشر + كود QR جاهز للطباعة على الكاشير لجمع تقييمات حقيقية (بدون شراء تقييمات مخالفة).

ملاحظة مهنية: لا يمكن لأي شخص ضمان «المركز الأول» في جوجل لأن الترتيب تحدده خوارزمية جوجل حسب القرب والصلة والتقييمات، لكننا نضمن ملفاً مكتملاً، موثقاً، ومملوكاً لك بالكامل.`,
  gbpDescriptionPrompt: `اكتب وصفاً احترافياً ومباشراً لملف Google Business Profile لـ [نوع النشاط واسمه] في [المنطقة/المدينة]، بطول لا يتجاوز 700 حرف، يوضح أبرز الخدمات/المنتجات وسهولة التواصل والوصول، بلغة عربية واضحة خالية من الحشو أو الوعود المبالغ فيها.`,
};

export interface FirstWeekActionRow {
  id: string;
  dayLabel: string;
  phaseLabel: string;
  task: string;
  deliverable: string;
}

export const FIRST_WEEK_EXECUTION_SCHEDULE: FirstWeekActionRow[] = [
  {
    id: "fw_day1",
    dayLabel: "اليوم 1",
    phaseLabel: "المرحلة 1 · خرائط جوجل",
    task: "تجهيز ملف عرض خدمة «إعداد وتوثيق خرائط جوجل» + قائمة فحص المتطلبات (اسم اللافتة، 10 صور حقيقية، شروط فيديو التوثيق).",
    deliverable: "رسالة عرض جاهزة + قائمة تجهيز العميل.",
  },
  {
    id: "fw_day2",
    dayLabel: "اليوم 2",
    phaseLabel: "المرحلة 1 · خرائط جوجل",
    task: "مسح خرائط جوجل في منطقتكِ وحصر 10–15 محلاً/عيادة ملفها غير موثق (Claim) أو ناقص البيانات، والتواصل معهم.",
    deliverable: "قائمة عملاء محتملين + إرسال أول 10 عروض.",
  },
  {
    id: "fw_day3",
    dayLabel: "اليوم 3",
    phaseLabel: "المرحلة 1 · Clipping جانبي",
    task: "التسجيل في Content Rewards واختيار حملة نشطة واحدة وتجهيز 3 مقاطع قصيرة معدّلة النص والإطار لتفادي Reused Content.",
    deliverable: "3 منشورات مرفوعة ومربوطة بلوحة الحملة.",
  },
  {
    id: "fw_day4",
    dayLabel: "اليوم 4",
    phaseLabel: "المرحلة 2 · Antigravity",
    task: "ضبط ملف التفضيلات /learn في بيئة البناء (الألوان، الخطوط، العربية RTL، والتجاوب) لتسريع تصميم صفحات العرض والحاسبات.",
    deliverable: "قالب عمل جاهز لأي صفحة أو خدمة قادمة.",
  },
  {
    id: "fw_day5_7",
    dayLabel: "الأيام 5–7",
    phaseLabel: "المرحلة 1 و3 · التسليم والأمان",
    task: "متابعة ردود أصحاب المحلات لتنفيذ أول ملف Google Business Profile بحساب المالك + متابعة مشاهدات المقاطع والأدوات بأمان.",
    deliverable: "أول عائد عملي وتقييم حقيقي يفتح الباب لعملاء جدد.",
  },
];

export const NEW_NOTES_TOOLKITS = {
  clippingHookPrompt: `لدي مقطع قصير مستخرج من فيديو حول: [موضوع الفيديو في الحملة].
اكتب لي 5 عناوين افتتاحية قصيرة (4 إلى 7 كلمات) توضع على أعلى الفيديو في أول ثانيتين لجذب المشاهد، مع وصف (Caption) مختصر و5 وسوم مناسبة.`,
  antigravityCommands: [
    {
      cmd: "/browser",
      role: "فاحص المتصفح الآلي (QA)",
      whatItDoes:
        "يفتح المتصفح تلقائياً، يجرّب الصفحة، يلتقط صوراً، ويكتشف الأزرار المعطلة أو النص الخارج عن الشاشة ليصلحه مباشرة.",
    },
    {
      cmd: "/learn",
      role: "حفظ الهوية والأسلوب مرة واحدة",
      whatItDoes:
        "تحفظين فيه ألوان مشروعك، لهجتك، ونمط شغلك مرة واحدة ليطبّقه في كل المشاريع التالية دون إعادة الشرح.",
    },
    {
      cmd: "/schedule",
      role: "جدولة المهام الدورية",
      whatItDoes:
        "ينفّذ مهاماً يومية في وقت محدد (مثل 09:00 صباحاً) لتجميع أخبار، تقارير أسعار، أو ملخص مبيعات تلقائياً.",
    },
    {
      cmd: "/teamwork",
      role: "تشغيل فريق 3 وكلاء معاً",
      whatItDoes:
        "يشغّل باحثاً (Researcher) + مصمماً (Designer) + مطوّراً (Builder) بالتوازي لإنجاز المواقع والمشاريع الكبيرة بسرعة.",
    },
  ],
  officialMcps8: [
    { name: "Tavily MCP", url: "https://github.com/tavily-ai/tavily-mcp", role: "البحث اللحظي والويب" },
    { name: "Memory MCP", url: "https://github.com/modelcontextprotocol/servers", role: "الذاكرة طويلة المدى" },
    { name: "AntV Chart MCP", url: "https://github.com/antvis/mcp-server-chart", role: "الرسوم البيانية والتقارير" },
    { name: "Draw.io MCP", url: "https://github.com/jgraph/drawio-mcp", role: "خرائط التدفق والمخططات" },
    { name: "Figma MCP", url: "https://github.com/figma/mcp-server-guide", role: "تحويل التصميم لكود" },
    { name: "Supabase MCP", url: "https://github.com/supabase/mcp", role: "قواعد البيانات والـ Backend" },
    { name: "MarkItDown MCP", url: "https://github.com/microsoft/markitdown", role: "تحويل ملفات مايكروسوفت إلى Markdown" },
    { name: "GitHub MCP", url: "https://github.com/github/github-mcp-server", role: "إدارة الكود والمستودعات" },
  ],
  aiApisAndReality: [
    {
      name: "Kitani AI (kitani.ai)",
      verdict: "موثوق للتجربة والأدوات المجانية ($0)",
      details:
        "200 طلب/يوم مجاناً (20 طلب/دقيقة) بموديلات Qwen عبر Bittensor Subnet 132 وواجهة متوافقة مع OpenAI (https://api.kitani.ai/v1). لا ترسلي له بيانات حساسة أو كلمات سر.",
    },
    {
      name: "DeepSeek V4.1 Flash 1214 (عبر الرسمي أو OpenMO $2)",
      verdict: "حقيقي ومفيد — انتبهي للوسيط",
      details:
        "يدعم استدعاء الأدوات المتوازي وComputer Use وسياق مليون توكن ($0.15/$0.60 للمليون). إذا استخدمتِ رصيد $2 في openmo.dev تذكّري أنه وسيط ثالث، فاستخدميه لتجارب غير حساسة فقط.",
    },
    {
      name: "Fingerprint.to (OSINT) vs Fingerprint.com",
      verdict: "أداتان مختلفتان تماماً",
      details:
        "fingerprint.to أداة OSINT للبحث العام باليوزرنيم/الإيميل (نسخة مجانية لفحص وجود الحساب بدون روابط + Pro بـ $30)، وتُستخدم لفحص حساباتكِ أو بموافقة العميل فقط. أما fingerprint.com فلبصمة المتصفح للمواقع ($99).",
    },
    {
      name: "Content Rewards + OpusClip (Clipping)",
      verdict: "دخل جانبي وليس $29,638/شهر",
      details:
        "المعدل الواقعي غالباً ~$0.50 لكل 1,000 مشاهدة وبحد أقصى ~$800 للمنصة (413K مشاهدات = ~$207). أضيفي تعديلاً تحريرياً حقيقياً لتجنب حظر Reused Content.",
    },
    {
      name: "SideShift & Toot4 (مقاطع UGC للعلامات)",
      verdict: "مجال حقيقي بشروط — تجنّب أرقام الـ Clickbait",
      details:
        "في SideShift (app.sideshift.app) يمكن الفوز بعروض 15–30 ثانية بدون متابعين، لكن انتبهي لتشابه أسماء التطبيقات، متطلبات النشر اليومي، وتأكيد السحب المتاح ببلدك قبل العمل المكثف.",
    },
    {
      name: "Printify + Etsy (الطباعة عند الطلب)",
      verdict: "نموذج حقيقي بأرباح صافية أبطأ من التسويق",
      details:
        "أرقام مثل $86K تمثل مبيعات إجمالية قبل تكلفة الطباعة ($25–$30) والشحن ورسوم Etsy؛ التزمي بتصاميم أصلية مفرغة الخلفية وتجنبي تقليد العلامات والشخصيات المحمية.",
    },
    {
      name: "Webild + خرائط جوجل (webild.io)",
      verdict: "بناء واجهة محلية بـ $200–$500 وليس $5,000 في 4 دقائق",
      details:
        "النسخة المجانية في Webild تضع علامة مائية وتقيد الدومين الخاص؛ القيمة الحقيقية في تخصيص موقع سريع ومتجاوب لمحل صغير على الخرائط مع وضوح بيانات التواصل.",
    },
    {
      name: "Qwen Chat & MiniMax Schedules & Creatify",
      verdict: "محدودة برصيد يومي (Credits) وليست غير محدودة",
      details:
        "استفيدي من الرصيد المجاني لتجارب قصيرة وجدولة ملخصات غير حساسة دون ربط حسابات Gmail أو Notion بصلاحيات واسعة إلا عند الحاجة الفعلية.",
    },
  ],
  karpathyClaudeMdTemplate: `# CLAUDE.md — قواعد كارباثي الـ 4 لانضباط كتابة الكود (تُحفظ في جذر المشروع)

1. Think Before Coding (فكّر قبل أن تكتب):
   - وضّح افتراضاتك صراحةً قبل كتابة الكود، وإذا وُجد غموض اسأل قبل التخمين.
   - إذا وجد نهج أبسط، اقترحه واعترض عند الحاجة.

2. Simplicity First (البساطة أولاً):
   - اكتب أقل كود يحل المشكلة فقط دون ميزات إضافية غير مطلوبة أو تجريدات زائدة.
   - إذا كتبت 200 سطر وكان يكفي 50 سطراً، أعد كتابته ببساطة.

3. Surgical Changes (تعديلات جراحية محددة):
   - لا تلمس إلا الملفات والأسطر المرتبطة مباشرة بطلب المستخدم.
   - نظّف فقط الـ imports والمتغيرات التي أصبحت غير مستخدمة بسبب تعديلك أنت.

4. Goal-Driven Execution (تنفيذ موجّه بالتحقق):
   - حوّل كل مهمة لهدف قابل للاختبار (مثال: أضف اختباراً يُظهر الخطأ ثم أصلحه حتى ينجح البناء والفحص).`,
  githubUrlTricks: [
    {
      trick: "github.com → github1s.com",
      role: "تصفح المشروع بواجهة VS Code خلال ثانية",
    },
    {
      trick: "github.com → gitdiagram.com",
      role: "رسم مخطط بصري لهيكلة ومعمارية المستودع",
    },
    {
      trick: "github.com → github.dev",
      role: "فتح محرر سحابي وتعديل الملفات مباشرة بالمتصفح",
    },
    {
      trick: "github.com → gitingest.com",
      role: "تجميع ملفات المستودع في نص منظم لمراجعته بالـ AI (للمستودعات العامة فقط)",
    },
  ],
  freeCertifiedAndVisualLearning: [
    {
      name: "UNESCO OpenLearning",
      url: "https://www.openlearning.com",
      benefit: "62 دورة مجانية من اليونسكو (منها الذكاء الاصطناعي والتربية الإعلامية) بـ 5 لغات منها العربية وشهادات رسمية للـ CV.",
    },
    {
      name: "freeCodeCamp.org",
      url: "https://www.freecodecamp.org",
      benefit: "مسارات وشهادات عملية مجانية 100% في Python وJavaScript وهياكل البيانات وتطوير الويب.",
    },
    {
      name: "Full Stack Open (جامعة هلسنكي)",
      url: "https://fullstackopen.com",
      benefit: "منهج جامعي مجاني متقدم لـ React وNode وTypeScript وDocker وGraphQL (يُنصح به بعد أساسيات JS وGit).",
    },
    {
      name: "Well-Structured Queries",
      url: "https://www.google.com/search?q=Well-Structured+Queries+SQL",
      benefit: "تعلم SQL بصرياً وفهم مشاكل الأداء العملية: N+1 Queries وJOIN وKeyset Pagination مقابل OFFSET.",
    },
    {
      name: "Electronics 101 & محاكاة 3D",
      url: "https://electronics-101-six.vercel.app",
      benefit: "فهم الدوائر والمقاومات و555 بصرياً مجاناً (ومثلها Spark to Wheels للميكانيك وAnimated Knots وDepth of Field).",
    },
    {
      name: "awesome-free-llm-apis + مهارات demolab",
      url: "https://github.com/google-gemini/demolab",
      benefit: "فهرس 500+ نموذج API مجاني للتجربة + مهارات frontend-design وdeep-research وwatch-video لأدوات الحاسوب.",
    },
  ],
  academicAndCreativeSuite: [
    {
      name: "NotebookLM (بديل مجاني لـ StudyFetch $10/شهر)",
      note: "ارفع ملفاتك ومحاضراتك الخاصة لتلخيصها وإنشاء أسئلة مراجعة وبطاقات استذكار مجاناً 100%.",
    },
    {
      name: "ResearchRabbit + Google Scholar (قواعد البحث العلمي)",
      note: "اكتشف الأوراق المرتبطة ببصريّة، وتحقق إلزامياً من وجود كل مرجع في Google Scholar ولا تنسخ نصوصاً مولدة للرسائل العلمية.",
    },
    {
      name: "Google Labs: Stitch · Opal · Pomeli · Mixboard · Flow",
      note: "أدوات مساعدة لتصميم واجهات UI ومسارات AI ومحتوى بصري (راجع النصوص العربية يدوياً، التزم بالإفصاح، ولا تحرّك صور آخرين بدون إذن).",
    },
    {
      name: "Incompetech.com (Kevin MacLeod + Graph Paper PDF)",
      note: "مكتبة موسيقى خالية من حقوق النشر للفيديوهات + مولد أوراق رسم بياني قابلة للتخصيص والطباعة مجاناً.",
    },
  ],
  securityAndContractRules: [
    {
      title: "تحذير فخ EduMail (.edu.pl) لـ ChatGPT Plus",
      detail:
        "التسجيل بإيميل جامعي مؤقت مجاني يفتح الحساب العادي (Free Tier) فقط، والبريد العام مكشوف للجميع مما يعرّض رموز التحقق OTP ومحادثاتك للسرقة والحظر.",
    },
    {
      title: "التصيد الرقمي (Phishing) والتحقق بخطوتين (2FA)",
      detail:
        "لا تدخلي اسم المستخدم أو كلمة المرور في أي رابط يصلك عبر رسالة أو تعليق؛ افحصي النطاق الرسمي وفعّلي 2FA على جميع حساباتك الأساسية.",
    },
    {
      title: "ضوابط عقود شركات البرمجة وتطوير التطبيقات",
      detail:
        "اطلبي روابط مشاريع حية (Live URLs)، عرض سعر مفصلاً، وعقداً مكتوباً يثبت ملكيتك للكود المصدري (Source Code) والدومين والاستضافة قبل الدفع.",
    },
    {
      title: "حماية الحسابات عند العمل مع الوكلاء والأدوات المجانية",
      detail:
        "لا تمرّري أكواد عملاء سرية عبر gitingest أو وسطاء API غير رسميين، ولا تمنحي أدوات التجارب صلاحية كاملة على Gmail أو Notion.",
    },
  ],
  takeAndLeaveRules: {
    take: [
      "مهارة واحدة عالية القيمة (خرائط جوجل / تنظيف البيانات / التدقيق / التطوير / UGC) + أداة مجانية لتسريعها.",
      "ملف CLAUDE.md في مشاريع البرمجة + حيل GitHub (1s/diagram/dev/ingest) + Kitani وGitHub MCPs الرسمية فقط.",
      "NotebookLM المجاني للدراسة بدلاً من الاشتراكات، مع التحقق من مراجع ResearchRabbit في Google Scholar.",
      "دورات UNESCO OpenLearning وfreeCodeCamp وFull Stack Open لبناء سيرة ذاتية وشهادات معترف بها بتكلفة $0.",
      "نقل Instinct من واتساب إلى تلجرام الرسمي أو تطبيقه وحفظ نسخة Export Chat من واتساب.",
    ],
    leave: [
      "فخ الإيميل المؤقت EduMail (.edu.pl) لتفعيل ChatGPT Plus — وهمي ويكشف بياناتك ورمز OTP.",
      "بوتات تلجرام «بدون قيود» وروابط الإحالة المجهولة (Nous/MelonAPI/ZakaDeep/Lemo) أو صفحات تسجيل الدخول المشبوهة (Phishing).",
      "حيلة Cloud Shell لخصم طلاب Google AI Pro، أو استخدام VPN لفتح TikTok Creator Rewards أو فك حظر البوتات.",
      "أرقام Clickbait ($29K / $86K / $223K / $5,000 في 4 دقائق) أو نسخ تصاميم Etsy المحمية أو كتابة أبحاث جامعية كاملة بالـ AI.",
    ],
  },
};
