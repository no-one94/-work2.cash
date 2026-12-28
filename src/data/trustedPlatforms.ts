import { EXPANDED_TRUSTED_PLATFORMS } from "./trustedPlatformsExpanded";

export interface TrustedPlatform {
  id: string;
  name: string;
  url: string;
  category:
    | "micro-services"
    | "freelance"
    | "testing"
    | "ai-tasks"
    | "digital-products"
    | "domains"
    | "social-brokering"
    | "youtube-ai"
    | "telegram"
    | "apps-console"
    | "tutoring"
    | "micro-earning"
    | "translation"
    | "stock-media";
  categoryLabel: string;
  capitalRequiredUsd: number;
  estimated3DayPotential: string;
  payoutMethods: string[];
  payoutTiming: string;
  minWithdrawal: string;
  deviceRequirement: "هاتف أو كمبيوتر" | "كمبيوتر (يفضّل)" | "كمبيوتر وميكروفون";
  languageRequirement: string;
  languageTag?: "ar" | "en" | "both";
  supportedRegions?: string[];
  arabFriendly?: boolean;
  difficulty?: string;
  pros?: string[];
  cons?: string[];
  scamWarning?: string;
  summary: string;
  firstSteps: string[];
  honestNote: string;
  aiPromptTip?: string;
}

export const TRUSTED_PLATFORMS: TrustedPlatform[] = [
  {
    id: "payhip",
    name: "Payhip (بيع منتجات رقمية بلا حد أدنى للسحب)",
    url: "https://payhip.com",
    category: "digital-products",
    categoryLabel: "منتجات رقمية برأس مال $0",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $60 (حسب التسويق)",
    payoutMethods: ["PayPal", "Stripe (دفع فوري لحسابك)"],
    payoutTiming: "فوري عند كل عملية بيع مباشرة إلى حسابك في PayPal أو Stripe",
    minWithdrawal: "لا يوجد حد أدنى للسحب ($0)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "منصة مجانية تماماً ($0 شهرياً) لبيع القوالب والملفات الرقمية والكتب والدورات، وتتميز عن Gumroad بعدم وجود حد أدنى للسحب ($100) حيث تصل الأرباح مباشرة إلى PayPal أو Stripe.",
    firstSteps: [
      "أنشئ متجراً مجانياً واربط حساب PayPal أو Stripe الخاص بك.",
      "صمّم منتجاً رقمياً مطلوباً مجاناً عبر Canva أو Photopea (مثل حزمة قوالب سيرة ذاتية أو منظم ميزانية PDF).",
      "ارفعه بسعر $5–$15 وروّج له عضوياً في مجموعات المهتمين ولينكدإن وصفحاتك.",
    ],
    honestNote:
      "تقتطع Payhip عمولة 5% على الخطة المجانية، ويُضاف إليها رسوم PayPal/Stripe المعتادة (نحو 2.9% + $0.30 لكل عملية)، لذا تجنّب تسعير المنتجات بأقل من $5 حتى لا تأكل الرسوم الثابتة الربح.",
  },
  {
    id: "khamsat",
    name: "خمسات (Khamsat)",
    url: "https://khamsat.com",
    category: "micro-services",
    categoryLabel: "خدمات مصغرة عربية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $60 (كطلبات خلال 3 أيام)",
    payoutMethods: ["PayPal", "تحويل بنكي (لدول محددة)"],
    payoutTiming: "فترة تعليق أمان 14 يوم عمل بعد تسليم الطلب، ثم يصل PayPal خلال 48 ساعة",
    minWithdrawal: "$10 (PayPal) · $250 (تحويل بنكي)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية",
    summary:
      "أكبر سوق عربي للخدمات المصغرة بدءاً من 5 دولارات. مناسب لبيع خدمات سريعة مثل تفريغ الصوتيات، تصميم بوستات Canva، تعديل الصور بـ Photopea، كتابة السيرة الذاتية، أو الترجمة.",
    firstSteps: [
      "أنشئ حساباً ووثّق البريد والهاتف وأضف نبذة واضحة ومباشرة.",
      "انشر 3 خدمات مطلوبة بتسليم خلال 24 ساعة مثل (تصميم سيرة ذاتية احترافية أو تفريغ 30 دقيقة صوت).",
      "تابع قسم «طلبات الخدمات غير الموجودة» وقدّم عروضاً مخصصة خلال أول 15 دقيقة من نشر الطلب.",
    ],
    honestNote:
      "يمكنك الفوز بالطلبات وإنجازها خلال 3 أيام، لكن الرصيد يظل معلقاً لمدة 14 يوم عمل حمايةً للمشتري قبل أن يصبح متاحاً للسحب.",
  },
  {
    id: "kafiil",
    name: "كفيل (Kafiil)",
    url: "https://kafiil.com",
    category: "micro-services",
    categoryLabel: "خدمات مصغرة ومشاريع عربية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $50 (كطلبات خلال 3 أيام)",
    payoutMethods: ["PayPal", "وسائل محلية متاحة حسب الدولة"],
    payoutTiming: "بعد تأكيد استلام المشتري واجتياز فترة المراجعة والأمان",
    minWithdrawal: "$1 (من أقل الحدود الدنيا للسحب)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية",
    summary:
      "منصة عربية تجمع بين الخدمات المصغرة والمشاريع والمسابقات، وتتميز بحد أدنى منخفض جداً للسحب ($1) مع خيارات سحب إقليمية.",
    firstSteps: [
      "سجّل وأضف مهاراتك وخدماتك البسيطة بتسعير يبدأ من $5 وتسليم خلال 24 ساعة.",
      "قدّم عروضاً في قسم المشاريع السريعة والمسابقات التي تناسب مهاراتك.",
      "التزم بالتواصل داخل المنصة لتوثيق حقك المالي.",
    ],
    honestNote:
      "السحوبات الأقل من $10 عبر PayPal قد يتحمل المستخدم عمولتها، وتتوفر وسائل محلية لبعض الدول حسب التحديثات المتاحة في لوحة السحب.",
  },
  {
    id: "mostaql",
    name: "مستقل (Mostaql)",
    url: "https://mostaql.com",
    category: "freelance",
    categoryLabel: "عمل حر عربي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$25 - $100 (كعقود مشاريع)",
    payoutMethods: ["PayPal", "تحويل بنكي"],
    payoutTiming: "فترة تعليق 14 يوم عمل بعد تسليم المشروع واكتماله، ثم 48 ساعة لـ PayPal",
    minWithdrawal: "$25 (PayPal) · $250 (تحويل بنكي)",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية",
    summary:
      "منصة مشاريع حرة موثوقة تابعة لحسوب تتيح تقديم عروض على مشاريع سريعة بقيمة $25 إلى $100 مثل إدخال البيانات، إعداد عروض PowerPoint، أو كتابة المحتوى.",
    firstSteps: [
      "أضف 3 نماذج أعمال بسيطة في معرض الأعمال (حتى لو نماذج تجريبية صممتها بنفسك).",
      "اختر المشاريع الصغيرة التي مدة تنفيذها 1–3 أيام وميزانيتها $25–$50.",
      "اكتب عرضاً شخصياً يشرح خطوات تنفيذك للمشروع ويوضح ما يشمله السعر وما لا يشمله بدقة.",
    ],
    honestNote:
      "يحتاج قبولك وقتاً لإقناع العميل بعرض مخصص، والرصيد يخضع لفترة تعليق 14 يوم عمل بعد إغلاق المشروع.",
  },
  {
    id: "prolific",
    name: "Prolific",
    url: "https://www.prolific.com",
    category: "ai-tasks",
    categoryLabel: "أبحاث واستطلاعات أكاديمية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $45 (حسب الدولة)",
    payoutMethods: ["PayPal"],
    payoutTiming: "بعد أول 4 سحوبات (بفارق 72 ساعة)، يصبح السحب متاحاً كل 24 ساعة للأرصدة الموافق عليها",
    minWithdrawal: "£6 أو $6 (من الرصيد الموافق عليه)",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية متوسطة",
    summary:
      "منصة أبحاث جامعية وأكاديمية حقيقية تدفع أجراً عادلاً بالساعة دون الخداع الشائع في مواقع الاستطلاعات الرخيصة.",
    firstSteps: [
      "أكمل ملفك الشخصي «About You» بنسبة 100% بصدق لفتح المزيد من الدراسات.",
      "افتح تبويب الدراسات أثناء عملك على المتصفح لاقتناص الدراسات فور ظهورها.",
      "أجب بتركيز وانتبه لأسئلة التحقق من الانتباه (Attention Checks).",
    ],
    honestNote:
      "المبالغ قيد الانتظار (Waiting for approval) لا تُسحب إلا بعد موافقة الباحث، وتوفّر الدراسات وقائمة الانتظار يعتمدان على بلد إقامتك.",
  },
  {
    id: "usertesting",
    name: "UserTesting",
    url: "https://www.usertesting.com",
    category: "testing",
    categoryLabel: "اختبار مواقع وتطبيقات",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $60 (بعد القبول)",
    payoutMethods: ["PayPal"],
    payoutTiming: "تلقائي بعد 14 يوماً بالضبط من لحظة رفع الاختبار المقبول",
    minWithdrawal: "بدون حد أدنى (تحويل تلقائي)",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "إنجليزية واضحة التحدث",
    summary:
      "اختبر مواقع وتطبيقات شركات عالمية وسجّل ملاحظاتك الصوتية لمدة 15–20 دقيقة مقابل نحو $10 لكل اختبار ناجح.",
    firstSteps: [
      "اجتز اختبار الممارسة الأولي بصوت واضح وبدون ضجيج في الغرفة.",
      "صف أفكارك بصوت عالٍ أثناء التصفح (ماذا تتوقع أن يحدث عند الضغط على كل زر؟).",
      "أجب على أسئلة التأهيل اليومية بسرعة وبأمانة.",
    ],
    honestNote:
      "يتطلب تحدث الإنجليزية بشكل مفهوم وميكروفوناً واضحاً، والدفع يصل تلقائياً بعد مرور 14 يوماً على كل اختبار معتمد.",
  },
  {
    id: "preply",
    name: "Preply",
    url: "https://preply.com",
    category: "tutoring",
    categoryLabel: "تدريس وتعليم أونلاين",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $70",
    payoutMethods: ["Wise", "Payoneer", "PayPal", "Skrill"],
    payoutTiming: "تُعتمد دروس الفصل تلقائياً خلال 15 دقيقة، ويُعالج السحب خلال 1–3 أيام عمل",
    minWithdrawal: "$10",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "العربية (لتعليمها للأجانب) + إنجليزية أساسية",
    summary:
      "علّم اللغة العربية أو مهارة دراسية لطلاب حول العالم وحدد سعر ساعتك بنفسك (مثلاً $8–$15 للساعة).",
    firstSteps: [
      "سجّل فيديو تعريفي بسيط لمدة دقيقة بإضاءة جيدة وصوت واضح.",
      "ابدأ بسعر تنافسي ($7–$10/ساعة) للحصول على أول طلاب وتقييمات سريعاً.",
      "جهّز درساً تجريبياً منظماً لتحويل الطالب لاشتراك أسبوعي.",
    ],
    honestNote:
      "مراجعة وقبول ملف المعلم قد تستغرق من يوم إلى عدة أيام عمل، كما تفرض المنصة عمولة على الدروس خاصة الدرس التجريبي الأول.",
  },
  {
    id: "outlier",
    name: "Outlier AI",
    url: "https://outlier.ai",
    category: "ai-tasks",
    categoryLabel: "تدريب وتقييم الذكاء الاصطناعي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$30 - $120 (بعد اجتياز التقييم)",
    payoutMethods: ["PayPal", "تحويل مباشر / حسب الدولة"],
    payoutTiming: "دورة دفع أسبوعية كل ثلاثاء (تصل خلال الثلاثاء إلى الخميس)",
    minWithdrawal: "بدون حد أدنى مرتفع",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية الفصحى + إنجليزية جيدة",
    summary:
      "منصة لتقييم وتصحيح إجابات نماذج الذكاء الاصطناعي باللغة العربية أو في مجالات الكتابة والبرمجة بدفعات أسبوعية منتظمة.",
    firstSteps: [
      "قدّم على تخصص الكتابة العربية أو التخصصات المتاحة لبلدك.",
      "خُض تقييم اللغة والإرشادات بهدوء تام دون استعجال.",
      "التزم بمعايير الدقة في أول المهام لتحصل على مشاريع مستمرة.",
    ],
    honestNote:
      "توفر المشاريع يتغير باستمرار وقد يتطلب تقييم القبول تركيزاً عالياً، ولا توجد ضمانات بوجود مهام دائمة كل أسبوع.",
  },
  {
    id: "respondent",
    name: "Respondent.io",
    url: "https://www.respondent.io",
    category: "testing",
    categoryLabel: "مقابلات أبحاث مدفوعة",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$40 - $120 (عند التأهل لمقابلة)",
    payoutMethods: ["Tremendous (بطاقة Visa افتراضية أو قسائم رقمية حسب الدولة)"],
    payoutTiming: "خلال 7–10 أيام عمل بعد تأكيد الباحث حضورك، مع خصم عمولة 5% (بحد أدنى $1)",
    minWithdrawal: "بدون حد أدنى (كل دراسة تُدفع منفردة)",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "إنجليزية متوسطة إلى جيدة",
    summary:
      "يربط الباحثين والشركات بمشاركين لإجراء مقابلات أبحاث عبر الفيديو بمكافآت مرتفعة للدراسات المتخصصة.",
    firstSteps: [
      "سجّل بملف حقيقي يوضح مجالك الدراسي أو المهني واهتماماتك.",
      "قدّم على الدراسات المطابقة لخلفيتك الحقيقية فقط.",
      "عند القبول، احجز الموعد فوراً والتزم بالحضور في الوقت المحدد.",
    ],
    honestNote:
      "لم يعد PayPal المباشر هو الوسيلة الافتراضية؛ يتم تسليم المكافآت حالياً عبر منصة Tremendous (بطاقات Visa افتراضية أو خيارات بديلة)، ونسبة القبول تتطلب صبراً.",
  },
  {
    id: "clickworker",
    name: "Clickworker & UHRS",
    url: "https://www.clickworker.com",
    category: "ai-tasks",
    categoryLabel: "مهام مصغرة وتقييم بيانات",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$10 - $35 (رصيد متراكم)",
    payoutMethods: ["PayPal", "Payoneer", "Airtm"],
    payoutTiming: "فواتير أسبوعية (الأربعاء–الجمعة) بعد فترة انتظار 7–30 يوماً (ونحو 39 يوماً لمهام UHRS)",
    minWithdrawal: "€10 (PayPal) · €/$20 (Payoneer)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية + إنجليزية أساسية",
    summary:
      "منصة ألمانية عريقة تقدم مهام مصغرة وتؤهلك للدخول إلى منصة UHRS لتقييم نتائج البحث والبيانات باللغتين العربية والإنجليزية.",
    firstSteps: [
      "سجّل وأكمل بياناتك الضريبية/الدفع وأكد رقم الهاتف.",
      "ادخل إلى التقييم التأهيلي لمنصة UHRS واقرأ الإرشادات بدقة قبل الاختبار.",
      "ابدأ بالمهام البسيطة ذات الدقة العالية لتجنب الحظر المؤقت.",
    ],
    honestNote:
      "مهم جداً للواقعية: مهام UHRS تستغرق نحو 39 يوماً قبل تحول الرصيد إلى رصيد قابل للسحب، لذا فهي ممتازة لبناء دخل إضافي وليست للسحب الفوري خلال 3 أيام.",
  },
  {
    id: "mindrift_toloka",
    name: "Toloka & Mindrift · Neevo (المهام السريعة وتصنيف البيانات)",
    url: "https://toloka.ai",
    category: "ai-tasks",
    categoryLabel: "تقييم وتدريب بيانات",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$10 - $40",
    payoutMethods: ["Payoneer", "PayPal (في Neevo)", "Tipalti (حسب المشروع والدولة)"],
    payoutTiming: "نصف شهري في Mindrift/Toloka · وبعد مراجعة الحزمة في Neevo",
    minWithdrawal: "حوالي $20 في Mindrift/Payoneer (ومرن في Neevo)",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "إنشاء حساب وإكمال مهام تدريبية قصيرة لتنفيذ تصنيف نصوص، مراجعة صور أو روابط، أو جمع بيانات لغوية في Toloka/Mindrift وNeevo مقابل مبلغ محدد لكل مهمة أو حزمة.",
    firstSteps: [
      "تحقق من التخصصات واللغات المتاحة لبلدك عند التسجيل في toloka.ai وneevo.ai.",
      "أكمل اختبارات القبول بدقة وسرعة منضبطة لتجنب انخفاض درجة الجودة.",
      "أضف وسيلة السحب المتاحة في لوحة الدفع وتأكد من توثيق الهوية (KYC).",
    ],
    honestNote:
      "لم يعد السحب الفوري بدولار واحد عبر PayPal متاحاً في Toloka كما في السابق؛ الدفع يتم غالباً مرتين شهرياً، والالتزام الحرفي بقواعد التصنيف يحدد استمرار المهام.",
    aiPromptTip:
      "استخدم Gemini لتوضيح قاعدة لغوية أو تصنيفية ملتبسة عند الحاجة، ومراجعة النتيجة يدوياً قبل الإرسال لأن دقة الالتزام بالتعليمات تحدد استمرار توفر المهام.",
  },
  {
    id: "fiverr",
    name: "Fiverr",
    url: "https://www.fiverr.com",
    category: "micro-services",
    categoryLabel: "خدمات مصغرة عالمية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $80 (كطلبات)",
    payoutMethods: ["PayPal", "Payoneer", "تحويل بنكي"],
    payoutTiming: "فترة تسوية 14 يوماً للبائعين الجدد بعد اكتمال الطلب (7 أيام للمستويات العليا)",
    minWithdrawal: "$1 - $30 حسب وسيلة السحب",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية متوسطة",
    summary:
      "سوق عالمي للخدمات الرقمية. يمكنك تقديم خدمات سريعة مثل تنسيق السيرة الذاتية، إزالة خلفيات الصور باحتراف، الترجمة، أو قوالب Canva.",
    firstSteps: [
      "اختر تخصصاً دقيقاً جداً (مثل: Arabic to English subtitling أو ATS Resume Design).",
      "صمّم غلاف خدمة نظيفاً مجاناً عبر Canva أو Photopea واستعرض 3 عينات حقيقية.",
      "اجعل الباقة الأساسية $5–$10 بتسليم 24 ساعة لجذب أول العملاء سريعاً.",
    ],
    honestNote:
      "المنافسة عالية في البداية والرصيد ينتظر 14 يوماً للتسوية بعد تسليم الطلب، وقد يحتاج الحساب الجديد وقتاً لجذب أول مشتري.",
  },
  {
    id: "gumroad",
    name: "Gumroad + Canva (منتجات رقمية)",
    url: "https://gumroad.com",
    category: "digital-products",
    categoryLabel: "منتجات رقمية برأس مال $0",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $50 (كمبيعات)",
    payoutMethods: ["تحويل بنكي / PayPal حسب الدولة المدعومة"],
    payoutTiming: "فترة انتظار 7 أيام على المبيعات، والحد الأدنى الافتراضي للسحب الأسبوعي في Gumroad هو $100",
    minWithdrawal: "$100 (الافتراضي الأسبوعي)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "منصة لبيع المنتجات الرقمية برأس مال $0، لكن للمبالغ الصغيرة السريعة قد يكون Payhip أفضل لعدم وجود حد أدنى $100.",
    firstSteps: [
      "صمّم منتجاً رقمياً يحل مشكلة فورية (مثل 5 قوالب سيرة ذاتية متوافقة مع ATS).",
      "ارفع الملف مع صور معاينة واضحة وصفحة وصف شفافة.",
      "انشر رابط المنتج في مجموعات البحث عن وظائف ولينكدإن وReddit ذات الصلة.",
    ],
    honestNote:
      "الحد الأدنى الافتراضي للسحب الأسبوعي في Gumroad هو $100 مع فترة انتظار 7 أيام؛ إذا كان هدفك أقل من $100 فاستخدم Payhip بدلاً منه.",
    aiPromptTip:
      "استعن بـ Google AI Studio لبناء أداة تفاعلية في ملف HTML واحد، وPhotopea لتصميم صور المعاينة، وGemini لصياغة وصف المنتج.",
  },
  {
    id: "scale_remotasks",
    name: "Scale AI & Remotasks (تقييم وتدريب نماذج الذكاء الاصطناعي)",
    url: "https://scale.com",
    category: "ai-tasks",
    categoryLabel: "مهام وأبحاث ذكية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$25 - $100 (بعد اجتياز اختبارات القبول)",
    payoutMethods: ["PayPal", "AirTM / تحويل حسب البلد"],
    payoutTiming: "دفع أسبوعي أو نصف شهري بعد اعتماد المهام وتجاوز اختبارات الجودة",
    minWithdrawal: "بدون حد أدنى مرتفع",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية أو الإنجليزية + منطق وبرمجة",
    summary:
      "اجتياز اختبارات المنطق واللغة أو البرمجة لتنفيذ مهام تقييم استجابات نماذج الذكاء الاصطناعي وكتابة أمثلة المراجعة بدقة عالية.",
    firstSteps: [
      "سجّل وأجب على تقييم اللغة أو المنطق أو البرمجة بتركيز تام دون استعجال.",
      "اقرأ إرشادات المشروع (Rubric) كاملة لأن المخالفات الشكلية تمنع المهام.",
      "اختبر أي جزء برمجي فعلياً قبل إرسال النتيجة.",
    ],
    honestNote:
      "توفر المشاريع يختلف حسب الدولة والتخصص، ولا تنسخ أي إجابة مولّدة آلياً لأن أنظمة المنصة تكتشفها وتوقف الحساب.",
    aiPromptTip:
      "استخدم Gemini أو Google AI Studio لمقارنة نقطتين منطقيتين أو اختبار دالة صغيرة، مع التحقق اليدوي الكامل وتشغيل الكود على Python أو المتصفح قبل الاعتماد.",
  },
  {
    id: "oneforma_appen_telus",
    name: "OneForma · CrowdGen (Appen) · Telus Digital",
    url: "https://www.oneforma.com",
    category: "ai-tasks",
    categoryLabel: "مهام وأبحاث ذكية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $80 (حسب المشروع)",
    payoutMethods: ["Payoneer", "PayPal", "Hyperwallet"],
    payoutTiming: "فواتير شهرية أو نصف شهرية حسب جدول كل مشروع",
    minWithdrawal: "حوالي $10 – $20",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية الفصحى + إنجليزية",
    summary:
      "بوابات عالمية لمشاريع تقييم البحث، التدقيق اللغوي، جمع البيانات الصوتية والنصية باللهجات العربية، واختبارات التوطين.",
    firstSteps: [
      "أنشئ حساباً في OneForma وCrowdGen وأكمل الشهادات اللغوية المجانية داخل المنصة.",
      "فعّل اللغة العربية مع لهجتك المحلية لزيادة فرص دعوتك لمشاريع الصوت والترجمة.",
      "التزم بمواعيد التسليم وقواعد السرية في كل مشروع.",
    ],
    honestNote:
      "الاعتماد المبدئي يتطلب اجتياز اختبارات جودة مجانية، والدفع غالباً شهري وليس يومياً.",
    aiPromptTip:
      "استخدم قاموس المعاني ومراجعة الفصحى اليدوية للتحقق من الفروق الدقيقة بدلاً من الاعتماد الآلي.",
  },
  {
    id: "dataannotation_alignerr",
    name: "DataAnnotation & Alignerr (تقييم متخصص وبرمجة)",
    url: "https://www.alignerr.com",
    category: "ai-tasks",
    categoryLabel: "مهام وأبحاث ذكية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$30 - $120 (بعد القبول)",
    payoutMethods: ["PayPal", "Stripe / Deel حسب الدولة"],
    payoutTiming: "يومي إلى أسبوعي بعد مراجعة الساعات والمهام",
    minWithdrawal: "مرن حسب بوابة الدفع",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية متقدمة أو عربية + برمجة/رياضيات",
    summary:
      "منصتان مخصصتان لمهام التقييم المتقدم للذكاء الاصطناعي في الكتابة والتحليل والبرمجة لمن يجتاز اختبار التخصص.",
    firstSteps: [
      "ركّز في التقييم التأهيلي الأول لأنه الفرصة الأساسية للقبول.",
      "اختبر كل كود بايثون أو قاعدة منطقية بيدك قبل كتابة التبرير.",
      "احرص على شرح سبب أفضلية الاستجابة بخطوات موضوعية واضحة.",
    ],
    honestNote:
      "نسبة القبول انتقائية وقد يتفاوت توفر المهام حسب الدولة المدعومة واللغة.",
    aiPromptTip:
      "اختبر الأمثلة المنطقية في Google AI Studio للتأكد من عدم وجود ثغرة خفية ثم صغ تقييمك بأسلوبك الشخصي.",
  },
  {
    id: "trymata_testingtime_utest",
    name: "Trymata · TestingTime · UserCrowd · uTest",
    url: "https://www.utest.com",
    category: "testing",
    categoryLabel: "اختبار ومقابلات",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $60",
    payoutMethods: ["PayPal", "Payoneer"],
    payoutTiming: "uTest مرتين شهرياً · Trymata خلال أسبوع من اعتماد التقرير",
    minWithdrawal: "بدون حد مرتفع",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "إنجليزية متوسطة",
    summary:
      "شبكات عالمية لاختبار المواقع والتطبيقات: Trymata لاختبارات الشاشة الموجهة، uTest لاكتشاف الأخطاء البرمجية (QA Bugs)، وUserCrowd لاختبارات التصميم السريعة.",
    firstSteps: [
      "أكمل ملف أجهزتك بدقة (نظام الهاتف، الحاسوب، المتصفحات) في uTest لفتح دعوات متطابقة.",
      "تعلّم كتابة تقرير الخطأ بوضوح: (الخطوات لإعادة الخطأ + النتيجة المتوقعة + النتيجة الفعلية + لقطة شاشة).",
      "أبقِ إشعارات البريد مفعّلة لحجز الاختبارات فور صدورها.",
    ],
    honestNote:
      "عدد الدعوات في البداية محدود حتى تبني تقييم جودة مقبولاً في المنصة.",
    aiPromptTip:
      "استخدم Gemini لتنظيم ملاحظاتك الصوتية العشوائية إلى 3 قوائم (أخطاء تقنية / ارتباك / تحسينات) واستخدم F12 لفحص الواجهة.",
  },
  {
    id: "upwork_catalog",
    name: "Upwork (Project Catalog وباقات السعر الثابت)",
    url: "https://www.upwork.com",
    category: "freelance",
    categoryLabel: "عمل حر عالمي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$25 - $100 (كعقود صغيرة)",
    payoutMethods: ["PayPal", "Payoneer", "Wise", "تحويل بنكي"],
    payoutTiming: "5 أيام حماية للعقود الثابتة بعد اعتماد التسليم",
    minWithdrawal: "مرن حسب الوسيلة",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية متوسطة إلى جيدة",
    summary:
      "بناء باقات خدمات محددة السعر والتسليم في Project Catalog مثل «تدقيق موقع بـ $20» أو «تنظيف ملف Excel/CSV» أو تقديم عروض على مشاريع قصيرة.",
    firstSteps: [
      "صمّم غلافاً نظيفاً في Photopea وانشر 3 باقات جاهزة في Project Catalog.",
      "اربط نبذتك بمشكلة واضحة تحلها وضمّن لقطتي شاشة لعينات حقيقية.",
      "ركّز على الوظائف ذات الميزانيات الصغيرة ($20–$50) وقلّة المتقدمين.",
    ],
    honestNote:
      "التقديم المباشر على المشاريع يتطلب Connects مجانية/مدفوعة أحياناً، أما Project Catalog فيجلب طلبات بدون صرف Connects.",
    aiPromptTip:
      "استخدم DeepWiki لفهم كود أي مشروع وGemini لمراجعة وضوح عرضك الإنجليزي واختبارات Assert قبل التسليم.",
  },
  {
    id: "kwork_contra_freelancer",
    name: "Kwork · Contra · Freelancer.com · Toptal/Arc.dev",
    url: "https://contra.com",
    category: "freelance",
    categoryLabel: "عمل حر عالمي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $90",
    payoutMethods: ["Payoneer", "Stripe", "PayPal", "تحويل بنكي"],
    payoutTiming: "بعد تأكيد العميل التسليم وفترة الحماية القياسية",
    minWithdrawal: "بدون قيود ثقيلة في Contra/Kwork",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية متوسطة (ومستوى متقدم لمنصات Toptal/Gun.io/Arc.dev)",
    summary:
      "Kwork لباقات الخدمات الثابتة بدءاً من $10، Contra لعرض ملف أعمال مصممين ومبرمجين بدون عمولة منصة من المستقل، وToptal/Arc.dev للخبراء لاحقاً.",
    firstSteps: [
      "أنشئ ملف أعمال مرئياً على Contra أو Kwork يضم 3 مشاريع حقيقية مع السعر والمدة.",
      "انشر رابط ملفك في لينكدإن ومجتمعات التقنية بدلاً من انتظار البحث العشوائي.",
      "عند تراكم الخبرة البرمجية، قدّم لاحقاً على اختبارات Arc.dev أو Gun.io أو Toptal.",
    ],
    honestNote:
      "منصات النخبة مثل Toptal وGun.io تشترط اختبارات فنية وخبرة متقدمة ولا تناسب البدء السريع للمبتدئين.",
    aiPromptTip:
      "جهّز ملفات التوثيق ولقطات المشاريع عبر Photopea وصغ وصف المشاريع في Contra بمساعدة Gemini.",
  },
  {
    id: "envato_market",
    name: "Envato Market (ThemeForest · CodeCanyon · GraphicRiver)",
    url: "https://themeforest.net",
    category: "digital-products",
    categoryLabel: "قوالب وأصول رقمية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $100+ (تراكمي بعد اعتماد القالب)",
    payoutMethods: ["PayPal", "Payoneer", "Wise"],
    payoutTiming: "دفع شهري منتظم (حول يوم 15 من الشهر التالي)",
    minWithdrawal: "$50",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية جيدة للتوثيق",
    summary:
      "رفع قالب موقع HTML/CSS أو سكربت مفيد (CodeCanyon) أو حزمة تصاميم وشعارات (GraphicRiver) للبيع المتكرر لآلاف المشترين.",
    firstSteps: [
      "ابنِ قالباً نظيفاً أو أداة واحدة تحل حاجة واضحة مع توثيق README منظم.",
      "صمم صور معاينة احترافية في Photopea وInkscape توضح الشاشات والألوان.",
      "تحقق من خلو الكود والتصاميم من أي أخطاء أو خطوط غير مجانية قبل الرفع للمراجعة.",
    ],
    honestNote:
      "فريق مراجعة Envato صارم جداً في معايير النظافة والتوثيق وتستغرق المراجعة عدة أيام؛ ابدأ بالتجربة على Payhip بالتوازي.",
    aiPromptTip:
      "استخدم Google AI Studio لتجربة واجهات القالب وتنظيف الكود، وPhotopea/Inkscape للمعاينة، وGemini لكتابة توثيق التثبيت.",
  },
  {
    id: "podia_lemonsqueezy",
    name: "Podia & Lemon Squeezy (بيع المنتجات الرقمية والملفات التفاعلية)",
    url: "https://www.lemonsqueezy.com",
    category: "digital-products",
    categoryLabel: "منتجات رقمية برأس مال $0",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $80",
    payoutMethods: ["تحويل بنكي", "PayPal"],
    payoutTiming: "نصف شهري بعد اجتياز نافذة التحصيل والضرائب التلقائية",
    minWithdrawal: "منخفض (يتحمل Lemon Squeezy ضرائب المبيعات العالمية كـ Merchant of Record)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "إنشاء صفحة بيع لقالب Notion أو حاسبة Excel أو دليل عملي PDF أو أداة ويب HTML مع تحصيل عالمي وتوصيل تلقائي للملفات.",
    firstSteps: [
      "غلّف خبرتك في أداة أو قالب يحل مشكلة واحدة محددة خلال 15 دقيقة للمشتري.",
      "ارفع الملف وصور المعاينة مع زر تجربة مجانية مصغرة أو فيديو شرح 45 ثانية.",
      "شارك رابط صفحة المنتج في لينكدإن وصفحاتك ومجتمعات التخصص.",
    ],
    honestNote:
      "تأكد من دعم بلدك في سحوبات Stripe/Lemon Squeezy؛ وفي حال عدم الدعم يظل Payhip الأسهل للبدء المباشر عبر PayPal.",
    aiPromptTip:
      "ابنِ الأداة أو الحاسبة في Google AI Studio، صمّم الغلاف بـ Photopea، وصُغ نقاط القيمة والأسئلة الشائعة بمساعدة Gemini.",
  },
  {
    id: "etsy_pod_platforms",
    name: "Etsy + منصات الطباعة عند الطلب (Redbubble · TeePublic · Zazzle · Society6)",
    url: "https://www.redbubble.com",
    category: "digital-products",
    categoryLabel: "منتجات رقمية وطباعة عند الطلب",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$10 - $50 (تراكمي حسب التصاميم)",
    payoutMethods: ["PayPal", "Payoneer / تحويل بنكي"],
    payoutTiming: "دورة شهرية في Redbubble/TeePublic بعد بلوغ الحد الأدنى ($20 غالباً)",
    minWithdrawal: "$20 في أغلب منصات POD",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية أساسية للوسوم (Tags)",
    summary:
      "تصميم رسومات وشعارات نصية بخلفية شفافة مقاس 4500x5400 بكسل (300 DPI) ورفعها مجاناً على قمصان وأكواب وملصقات أو بيع ملفات PDF على Etsy.",
    firstSteps: [
      "صمّم عبارة إنجليزية أو رسماً بسيطاً نظيفاً في Canva أو Inkscape أو Photopea بمقاس 4500x5400px شفاف.",
      "تأكد من عدم وجود أي علامة تجارية أو شخصيات محمية بحقوق النشر.",
      "أضف عنواناً واضحاً و15 وسماً دقيقاً يصف الفئة المستهدفة والمناسبة.",
    ],
    honestNote:
      "العائد بطيء في البداية ويتطلب 20–40 تصميماً متنوعاً؛ وRedbubble قد يطبق رسوم حساب حسب الفئة أو رسوم بدء رمزية على بعض الحسابات الجديدة.",
    aiPromptTip:
      "استخدم Gemini لتوليد عنوان إنجليزي جذاب و15 وسماً (Tags) نظيفاً خالياً من الحقوق الفكرية، وPhotopea/Inkscape لتجهيز ملف 300 DPI.",
  },
  {
    id: "kaggle_kofi_showcase",
    name: "Kaggle · Ko-fi · GitHub Sponsors · Behance · Product Hunt",
    url: "https://www.kaggle.com",
    category: "digital-products",
    categoryLabel: "معرض أعمال وبيانات ودعم مجتمعي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "بناء سمعة وعقود ($30 - $150+)",
    payoutMethods: ["Stripe", "PayPal", "جوائز مسابقات / عقود عملاء"],
    payoutTiming: "فوري في Ko-fi للدعم أو عند التعاقد عبر المعرض",
    minWithdrawal: "$0 على Ko-fi",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية أساسية أو عربية",
    summary:
      "نشر دفاتر تحليل بيانات منظمة على Kaggle، معارض تصميم على Behance/Dribbble، أدوات صغيرة على Product Hunt/GitHub، وقبول الدعم أو الطلبات المباشرة على Ko-fi.",
    firstSteps: [
      "ارفع 2–3 مشاريع نظيفة توضح «المشكلة -> الحل -> النتيجة» على Kaggle أو Behance أو GitHub.",
      "أضف زر Ko-fi أو رابط عرض خدمتك في وصف كل مشروع.",
      "شارك رابط المشروع مع ملخص من 3 أسطر في لينكدإن ومجتمعات المهتمين.",
    ],
    honestNote:
      "هذه المنصات قنوات إثبات كفاءة وجلب عملاء أو بيع أدوات صغيرة أكثر من كونها منصات مهام مدفوعة مباشرة بالساعة.",
    aiPromptTip:
      "استخدم Python وGoogle AI Studio لاختبار تحليل البيانات في Kaggle، وGemini لكتابة عرض المشروع على Behance وProduct Hunt.",
  },
  {
    id: "descript_video_captions",
    name: "Descript (خدمات تفريغ وتحرير الفيديو والبودكاست القصير)",
    url: "https://www.descript.com",
    category: "tutoring",
    categoryLabel: "محتوى وصوت وفيديو",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $75 (كخدمة على خمسات/Fiverr)",
    payoutMethods: ["عبر منصة العمل الحر (خمسات/مستقل/Fiverr/Upwork)"],
    payoutTiming: "وفق سياسة منصة العمل الحر المستخدمة",
    minWithdrawal: "وفق المنصة الوسيطة",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "استلام فيديو أو صوت خام، قص التوقفات الطويلة وإضافة عناوين ونصوص سفلية نظيفة (Captions) وتسليم باقات Reels/Shorts لصناع المحتوى.",
    firstSteps: [
      "أنشئ عينة قبل/بعد لمقطع مدته 45 ثانية يبرز وضوح الترجمة وإيقاع المونتاج.",
      "انشر باقة «تحرير 3 مقاطع قصيرة + عناوين سفلية» على خمسات ومستقل وFiverr.",
      "استخدم خطاً واضحاً بتباين عالٍ وتجنب ازدحام الشاشة بالنصوص.",
    ],
    honestNote:
      "الخطة المجانية لـ Descript محدودة بساعات تفريغ قصيرة وعلامة مائية عند بعض التصديرات؛ ويمكنك التصدير النظيف مجاناً عبر Kdenlive.",
    aiPromptTip:
      "استخدم Gemini لصياغة عناوين المقاطع الجذابة والترجمة النصية، وPhotopea لتصميم الصورة المصغرة (Thumbnail) المرافقة.",
  },
  {
    id: "loom_video_guides",
    name: "Loom (تقديم شروحات فيديو توضيحية وأدلة استخدام مدفوعة)",
    url: "https://www.loom.com",
    category: "tutoring",
    categoryLabel: "شروحات وتعليم أونلاين",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $60 (لكل شرح أو باقة تدريب)",
    payoutMethods: ["عبر منصة العمل الحر أو الدفع المباشر للعميل"],
    payoutTiming: "وفق اتفاق المشروع",
    minWithdrawal: "وفق منصة التسليم",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "تسجيل شروحات شاشة وصوت مختصرة (3–5 دقائق) لكيفية استخدام جدول، لوحة تحكم، أداة ذكاء اصطناعي، أو تقرير تدقيق موقع للعملاء والفرق.",
    firstSteps: [
      "أرفق فيديو Loom مجاني مدته دقيقتان مع كل عرض تدقيق موقع أو ملف Excel لتضاعف فرص قبولك.",
      "بِع خدمة «إعداد دليل تشغيل مرئي لفريق العمل» على مستقل وUpwork.",
      "اجعل الخطة المجانية محدودة بـ 5 دقائق لكل فيديو (كافية جداً للشرح المركز).",
    ],
    honestNote:
      "الخطة المجانية من Loom تقيد طول الفيديو إلى 5 دقائق وحد إجمالي للفيديوهات؛ للشروحات الطويلة سجل مجاناً بـ OBS Studio.",
    aiPromptTip:
      "اطلب من Gemini كتابة مخطط نقاط الشرح في 4 خطوات قبل التسجيل حتى لا تنسي أي تفصيل أثناء التطبيق الحي.",
  },
  {
    id: "italki_outschool_udemy",
    name: "iTalki · Outschool · Udemy (تدريس اللغات والمهارات الرقمية)",
    url: "https://www.italki.com",
    category: "tutoring",
    categoryLabel: "تدريس وتعليم أونلاين",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $80",
    payoutMethods: ["Payoneer", "Wise", "PayPal", "تحويل بنكي"],
    payoutTiming: "سحب شهري أو نصف شهري بعد إتمام الحصص",
    minWithdrawal: "$10 – $30 حسب المنصة",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "العربية الفصحى + إنجليزية للتواصل المبدئي",
    summary:
      "iTalki لتعليم العربية والمحادثة للأجانب، Outschool للحصص التفاعلية الصغيرة للأطفال والشباب، وUdemy لبيع دورة فيديو مسجلة مرة واحدة.",
    firstSteps: [
      "تحقق من فتح باب التقديم للغة العربية في iTalki وجهّز فيديو 60–90 ثانية.",
      "جهّز 3 ملفات PDF مجانية لأول 3 حصص تجريبية لجعل الدرس منظماً.",
      "للدورات المسجلة على Udemy، ركّز على مهارة عملية قصيرة بمثال تطبيقي حقيقي.",
    ],
    honestNote:
      "iTalki يفتح ويغلق التقديم لمعلمي كل لغة حسب الطلب الأسبوعي؛ إذا كان مغلقاً هذا الأسبوع فابدأ فوراً بـ Preply.",
    aiPromptTip:
      "استخدم Gemini لتوليد خطة درس حوار مدته 20 دقيقة (6 مفردات + حوار + 3 أسئلة مراجعة) مع المراجعة اللغوية اليدوية.",
  },
  {
    id: "smartcat_rev_voice",
    name: "Smartcat · Translate.com · Rev · TranscribeMe · Voice123 · Bunny Studio",
    url: "https://www.smartcat.com",
    category: "tutoring",
    categoryLabel: "ترجمة وتفريغ وتعليق صوتي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$15 - $65 (بعد اجتياز الاختبار)",
    payoutMethods: ["PayPal", "Payoneer", "Wise"],
    payoutTiming: "أسبوعي في Rev/TranscribeMe · حسب المشروع في Smartcat/Voice123",
    minWithdrawal: "منخفض ($10–$20)",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "العربية + الإنجليزية بإتقان",
    summary:
      "منصات مخصصة لخدمات الترجمة والتعريب (Smartcat)، التفريغ النصي للصوتيات (Rev / TranscribeMe)، والتعليق الصوتي التجاري (Voice123 / Bunny Studio).",
    firstSteps: [
      "سجّل في Smartcat وأضف تخصصاتك (تعريب واجهات JSON، ترجمة تعليمية، أو تدقيق عربي).",
      "في التعليق الصوتي، سجّل عينة نظيفة من 30 ثانية في مكان هادئ جداً.",
      "في الترجمة التقنية، احفظ متغيرات الكود مثل {name} و%s دون تغيير.",
    ],
    honestNote:
      "Rev وTranscribeMe تقبلان عدداً محدوداً من الدول وتفرض اختبار قبول دقيقاً؛ بينما Smartcat متاح على نطاق أوسع للربط مع وكالات الترجمة.",
    aiPromptTip:
      "استخدم قاموس المعاني وGemini لمقارنة صياغتين عربيتين مع الحفاظ الحرفي على متغيرات الكود واختبار الملف الناتج.",
  },
  {
    id: "mercor_turing",
    name: "Mercor & Turing (المهام المتخصصة وتدريب النماذج والتطوير)",
    url: "https://mercor.com",
    category: "ai-tasks",
    categoryLabel: "مهام متخصصة وتطوير وتدريب نماذج",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$40 - $200+ (بعقود بالساعة بعد القبول)",
    payoutMethods: ["Stripe Connect", "Wise / تحويل بنكي حسب البلد"],
    payoutTiming: "أسبوعي أو نصف شهري وفق عقد الساعة أو المشروع بعد الاعتماد",
    minWithdrawal: "مرن حسب بوابة الدفع المعتمدة",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "إنجليزية جيدة جداً + تخصص برمجي/مهني/تحليلي",
    summary:
      "التقديم على دور متخصص في البرمجة أو التحليل أو التخصصات المهنية عبر mercor.com وturing.com، واجتياز التقييم أو المقابلة الفنية لتنفيذ مشاريع عن بُعد بعائد أعلى من المهام العامة.",
    firstSteps: [
      "ارفع سيرة ذاتية واضحة تبرز مشاريعك العملية ومهاراتك الدقيقة باللغة الإنجليزية.",
      "استعد للمقابلة الفنية أو اختبار تقييم المخرجات والمنطق في تخصصك.",
      "بعد القبول، التزم بمعايير الكود والتوثيق والتقييم الدقيق للمحافظة على استمرارية الساعات.",
    ],
    honestNote:
      "عملية الفرز والمقابلات انتقائية وتستهدف أصحاب المهارات المتخصصة والخبرة الفعلية، وقد يختلف توفر المشاريع حسب الدولة واللغة.",
    aiPromptTip:
      "استخدم Google AI Studio وGemini لتوليد نماذج أولية أو اختبارات سريعة، وDeepWiki لفهم هياكل المستودعات البرمجية، مع التحقق اليدوي والتشغيل الفعلي قبل التسليم.",
  },
  {
    id: "superprof_tutorme",
    name: "Superprof & TutorMe (الدروس الفردية والمواد التخصصية)",
    url: "https://www.superprof.com",
    category: "tutoring",
    categoryLabel: "تدريس وشرح أكاديمي فردي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $85 (حصص فردية)",
    payoutMethods: ["PayPal", "تحويل بنكي / Stripe حسب الدولة"],
    payoutTiming: "أسبوعي في TutorMe · أو بعد تأكيد الحصص في Superprof",
    minWithdrawal: "مرن حسب المنصة والبلد",
    deviceRequirement: "كمبيوتر وميكروفون",
    languageRequirement: "العربية أو الإنجليزية + إتقان المادة الدراسية",
    summary:
      "إنشاء ملف مدرّس أو مرشد أكاديمي يحدد المادة وسعر الساعة ونظام الحصص لاستقبال طلبات الطلاب وتقديم جلسات شرح وحل تمارين خطوة بخطوة.",
    firstSteps: [
      "حدد مادة أو مهارة دقيقة (مثل: أساسيات بايثون، الرياضيات الهندسية، أو العربية للناطقين بغيرها).",
      "صُغ نبذة عملية توضح كيف تبسّط المفاهيم مع تقديم حصة أولى تعريفية واضحة.",
      "جهّز ملف Google Docs / Slides تفاعلياً للمشاركة المباشرة أثناء الشرح.",
    ],
    honestNote:
      "التحقق من الهوية والمؤهلات في TutorMe قد يستغرق مراجعة أولية، بينما يعتمد Superprof على قوة ملفك واستجابتك السريعة لطلبات الطلاب.",
    aiPromptTip:
      "استخدم Gemini لتوليد مسائل تدريبية إضافية أو أمثلة محلولة شبيهة بالمسألة التي يدرسها الطالب، وGoogle Docs/Slides لمشاركة الشرح بوضوح أثناء الجلسة.",
  },
  {
    id: "bounty_github_bugfixes",
    name: "GitHub Issues & Bounties · خدمات Bug Fixes (مكافآت وإصلاح الأخطاء)",
    url: "https://github.com",
    category: "freelance",
    categoryLabel: "إصلاح أخطاء برمجية ومهام صغيرة",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $120 (لكل إصلاح أو Bug مقبول)",
    payoutMethods: ["GitHub Sponsors", "Stripe / Open Collective", "Upwork / Fiverr"],
    payoutTiming: "بعد مراجعة ودمج الـ Pull Request في المكافآت المعلنة أو اعتماد التسليم",
    minWithdrawal: "بدون حد أدنى مرتفع",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية قراءة وكتابة تقنية",
    summary:
      "حل المشكلات البرمجية المحددة (Issues أو Bugs) في واجهة أو سكربت أو جدول أو موقع سواء في مستودعات GitHub المعلنة لمكافآت أو كطلبات إصلاح أخطاء سريعة على Upwork وFiverr.",
    firstSteps: [
      "ابحث عن مشاكل محددة وواضحة النطاق (مثل خلل عرض جوال أو خطأ سكربت محدد) وأعد إنتاج الخلل محلياً.",
      "اقرأ رسائل الخطأ وتتبّع سبب الخلل بدقة دون كسر بقية وظائف المشروع.",
      "قدّم الإصلاح نظيفاً مع شرح مختصر للمشكلة والسبب وكيفية الاختبار.",
    ],
    honestNote:
      "لا تقتصر مكافآت GitHub على التطوع؛ ركّز على المستودعات التي تعلن مكافأة واضحة مسبقاً أو قدّم خدمة Bug Fixing مدفوعة مباشرة على Upwork وFiverr ومستقل.",
    aiPromptTip:
      "استخدم DeepWiki (deepwiki.com) لفهم سياق المشروع ومسارات الملفات بسرعة، وGemini/Google AI Studio لاقتراح وتجربة الحلول، مع اختبار الإصلاح محلياً قبل إرساله.",
  },
  {
    id: "picfair_adobestock",
    name: "Picfair & Adobe Stock (بيع الصور والخلفيات واللقطات البصرية)",
    url: "https://www.picfair.com",
    category: "digital-products",
    categoryLabel: "بيع صور وخلفيات رقمية",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$10 - $45 (تراكمي مع توسع المكتبة)",
    payoutMethods: ["PayPal", "Payoneer / تحويل حسب المنصة"],
    payoutTiming: "بعد تجاوز الحد الأدنى ومراجعة الصور واعتمادها في المكتبة",
    minWithdrawal: "منخفض في Picfair · $25 في Adobe Stock",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "إنجليزية أساسية لعناوين وكلمات الصور",
    summary:
      "رفع صور فوتوغرافية أو لقطات مرجعية أو خلفيات نظيفة وواضحة في مجالات التعليم والأعمال والتقنية والطبيعة وتحصيل نسبة أو سعر ترخيص مع كل عملية تحميل.",
    firstSteps: [
      "اختر صوراً حادة التركيز بإضاءة طبيعية نظيفة دون تشويش أو علامات تجارية ظاهرة في الخلفية.",
      "عدّل القص والتباين والإضاءة عبر Photopea وصدّر بجودة عالية دون تشويه.",
      "اكتب عنواناً إنجليزياً واضحاً ووسوماً دقيقة تصف المشهد والغرض.",
    ],
    honestNote:
      "الدخل هنا تراكمي ويحتاج إلى بناء مكتبة منظمة من 30–50 صورة مطلوبة عملياً، وليس مصدراً فورياً للسحب خلال أول 3 أيام.",
    aiPromptTip:
      "استخدم Photopea (photopea.com) لضبط الإضاءة والقص والتباين والتصدير بجودة عالية، وGemini لصياغة عناوين وبطاقات وصف دقيقة تصف محتوى الصورة بوضوح.",
  },
  {
    id: "content_rewards",
    name: "Content Rewards (الربح مقابل إعادة نشر الفيديوهات والمشاهدات)",
    url: "https://contentrewards.com",
    category: "digital-products",
    categoryLabel: "حملات إعادة نشر الفيديوهات",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$10 - $60 (حسب المشاهدات وميزانية الحملة)",
    payoutMethods: ["Stripe / PayPal / تحويل حسب نظام المنصة"],
    payoutTiming: "بعد مراجعة رابط المنشور واحتساب المشاهدات حتى إغلاق ميزانية الحملة",
    minWithdrawal: "يعتمد على شروط كل حملة",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية حسب الحملة",
    summary:
      "إنشاء حساب مبدعين مجاني، اختيار حملة إعادة نشر (Reposting) متاحة، تحميل المقاطع من مجلد الحملة ونشرها على TikTok أو Instagram أو YouTube أو X ثم إرسال الرابط للكسب لكل 1,000 مشاهدة.",
    firstSteps: [
      "سجّل مجاناً واقرأ شروط الحملة بدقة (الصوت الرسمي المطلوب، الوصف، الوسوم، والمنصات المسموحة).",
      "جهّز نصاً افتتاحياً (Hook) واضحاً عبر Gemini وPhotopea ضمن حدود ما تسمح به الحملة.",
      "انشر المقطع وأرسل رابط المنشور فوراً ووثّق كل رابط وحالته في جدول Google Sheets.",
    ],
    honestNote:
      "المشاهدات الوهمية أو المقاطع غير المطابقة لشروط الحملة تُرفض فوراً؛ كما يجب التحقق من توفر الميزانية المتبقية في الحملة قبل النشر.",
    aiPromptTip:
      "استخدم Gemini لصياغة Hook ووصف ووسوم متوافقة، وPhotopea لإضافة عنوان افتتاحي واضح، وGoogle Sheets لتتبع الروابط المقبولة وما ينتظر الصرف.",
  },
  {
    id: "tiktok_creator_reposting",
    name: "TikTok Creator Rewards & بدائل الربح (روابط + حملات إعادة النشر)",
    url: "https://www.tiktok.com",
    category: "digital-products",
    categoryLabel: "فيديوهات قصيرة وتسويق خدمات",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "مرتبط بطلبات الخدمات/المنتجات أو حملات النشر",
    payoutMethods: ["مباشر عبر Payhip/خمسات/حملات النشر (أو عوائد TikTok في الدول المؤهلة)"],
    payoutTiming: "يعتمد على مسار الكسب المختار (طلبات خدمات أو دورات صرف TikTok/الحملات)",
    minWithdrawal: "حسب الوسيلة أو الحملة",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "إذا لم يكن حسابك في دولة مؤهلة لبرنامج مكافآت المبدعين، يمكنك الربح عبر توجيه المشاهدات لخدماتك ومنتجاتك الرقمية (Payhip/خمسات) أو الانضمام لحملات إعادة النشر أو ميزات TikTok Studio المتاحة.",
    firstSteps: [
      "انشر مقاطع أصلية عالية الجودة (1080p+) بخطاف قوي في أول 3 ثوانٍ دون حشو.",
      "اربط الحساب بوصف واضح يقود لمنتجك الرقمي على Payhip أو خدمتك على خمسات/مستقل.",
      "إذا كانت دولتك مؤهلة لـ Creator Rewards (10k متابع + 100k مشاهدة/30 يوم)، ركّز على مقاطع أصلية أطول من دقيقة.",
    ],
    honestNote:
      "توضيح صريح: برنامج Creator Rewards متاح في دول محددة (مثل أمريكا وبريطانيا وألمانيا وفرنسا واليابان وكوريا والمكسيك والبرازيل)، واستخدام VPN لا يتجاوز شرط الإقامة والأهلية، كما أن إنستغرام لا يدفع مباشرة على المشاهدات للجميع حالياً.",
    aiPromptTip:
      "استخدم Gemini لتنظيم سكريبت فيديو يتجاوز دقيقة (مقدمة جذابة + نقاط عملية + خلاصة) وصياغة Captions، وPhotopea لتجهيز عناوين وشرائح بصرية واضحة.",
  },
  {
    id: "sideshift_ugc",
    name: "SideShift (صناعة فيديوهات UGC للعلامات التجارية)",
    url: "https://app.sideshift.app",
    category: "digital-products",
    categoryLabel: "فيديوهات إعلانية بدون متابعين (UGC)",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$10 - $40 للفيديو ($70 - $700/دورة حملة)",
    payoutMethods: ["Stripe / PayPal / تحويل حسب نظام الحملة"],
    payoutTiming: "بعد تسليم الفيديو وقبول العلامة التجارية أو انتهاء دورة الحملة",
    minWithdrawal: "حسب شروط كل حملة أو عقد",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية حسب العلامة التجارية",
    summary:
      "منصة لربط صناع المحتوى بعروض فيديوهات قصيرة (15–30 ثانية) للعلامات التجارية لتنشرها كإعلانات لديها، دون اشتراط وجود متابعين كثر في حسابك.",
    firstSteps: [
      "سجّل مجاناً عبر app.sideshift.app (وانتبه لتشابه أسماء التطبيقات على المتاجر).",
      "صوّر 3 نماذج فيديو عمودية (1080p) لمنتجات في منزلك كـ Portfolio.",
      "اقرأ شروط العرض (بعض العروض تطلب 3 مقاطع يومياً) وتحقّق من دعم السحب في بلدك قبل التقديم.",
    ],
    honestNote:
      "أرقام لوحات الصدارة مثل $223K لا تمثل المبتدئين، والمنصات الناشئة المشابهة (مثل Toot4) تتطلب التأكد المسبق من وجود حملات فعلية ووسيلة سحب مدعومة ببلدك.",
    aiPromptTip:
      "استخدم Gemini لكتابة نص خطاف (Hook) في أول ثانيتين + سيناريو 25 ثانية يشرح فائدة المنتج ببساطة.",
  },
  {
    id: "printify_etsy_pod",
    name: "Printify + Etsy (الطباعة عند الطلب بتصاميم أصلية)",
    url: "https://printify.com",
    category: "digital-products",
    categoryLabel: "متجر طباعة عند الطلب (POD)",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "دخل تراكمي ($4 - $10 ربح صافي لكل قطعة بعد المبيع)",
    payoutMethods: ["Etsy Payments (حساب بنكي محلي مدعوم)"],
    payoutTiming: "يُصرف حسب جدول Etsy Payments بعد خصم تكلفة Printify عند الطلب",
    minWithdrawal: "حسب إعدادات Etsy Payments",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "الإنجليزية (للأسواق العالمية)",
    summary:
      "ربط تصاميمك الأصلية المفرغة الخلفية (300 DPI) على منتجات Printify (مثل القمصان والأكواب) ومزامنتها تلقائياً مع متجر Etsy للطباعة والشحن عند حدوث مبيعات.",
    firstSteps: [
      "ادرس التصاميم الرائجة في Etsy/Pinterest وابتكر تصميماً أصلياً مختلفاً بالكامل (دون نسخ أي شخصيات أو علامات محمية).",
      "فرّغ الخلفية وارفع الدقة بـ Photopea ثم طبّق التصميم على منتج مثل Gildan 18000 في Printify.",
      "احسب تكلفة المنتج والشحن ($25–$30 مثلاً) + رسوم Etsy قبل تحديد سعر البيع لضمان ربح صافي.",
    ],
    honestNote:
      "تنبيه واقعي: أرقام مثل $86K المعروضة في الفيديوهات هي مبيعات إجمالية (Gross) قبل خصم تكلفة الطباعة والشحن والإعلانات ورسوم Etsy؛ كما أن نسخ التصاميم يغلق المتجر.",
    aiPromptTip:
      "استخدم Gemini لكتابة عناوين وأوصاف Etsy غنية بالكلمات المفتاحية الشرائية ووسوم البحث.",
  },
  {
    id: "lionbridge_welocalize_modsquad",
    name: "Lionbridge (TELUS Digital) · Welocalize · ModSquad",
    url: "https://www.welocalize.com",
    category: "ai-tasks",
    categoryLabel: "عمل عن بُعد ومهام وتقييم لغوي",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "عمل مستمر بالساعة/المشروع بعد القبول",
    payoutMethods: ["تحويل بنكي / Payoneer / Hyperwallet / PayPal"],
    payoutTiming: "شهري أو نصف شهري حسب العقد والمشروع",
    minWithdrawal: "حسب الوسيلة (غالباً $0 - $20)",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية + الإنجليزية (للفهم والاختبارات)",
    summary:
      "شركات معروفة عالمياً في مشاريع تقييم البحث، جودة المحتوى ثنائي اللغة، الترجمة والتدقيق، وإشراف المجتمعات وخدمة العملاء عن بُعد.",
    firstSteps: [
      "حدّث سيرتك الذاتية بصيغة ATS نظيفة في Google Docs أو Canva.",
      "قدّم على الشواغر المناسبة للغتك العربية والإنجليزية عبر المواقع الرسمية للشركات فقط.",
      "اقرأ دليل المشروع (Guidelines) بدقة عالية قبل اجتياز اختبار التأهيل.",
    ],
    honestNote:
      "تتغير إتاحة المشاريع حسب البلد وحاجة العملاء كل فترة؛ التسجيل مجاني بالكامل دائماً ولا توجد أي رسوم للقبول.",
    aiPromptTip:
      "استخدم معجم المعاني (almaany.com) للتحقق من المصطلحات، وNotebookLM لتلخيص أدلة التعليمات الطويلة قبل الاختبار.",
  },
  {
    id: "sedo_domains",
    name: "Sedo (أكبر سوق عالمي لعرض وبيع الدومينات)",
    url: "https://sedo.com",
    category: "domains",
    categoryLabel: "بيع وشراء الدومينات (وساطة وضمان Escrow)",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "يعتمد على الطلب ($50 - $500+ عند البيع)",
    payoutMethods: ["PayPal", "تحويل بنكي دولي Wire / SEPA"],
    payoutTiming: "بعد تأكيد نقل الدومين للمشتري عبر خدمة الضمان (Escrow) في Sedo خلال 3–7 أيام",
    minWithdrawal: "لا يوجد حد تعجيزي (يخصم عمولة 10%–15% عند البيع الناجح فقط)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "إنجليزية أساسية لإدارة الإعلان",
    summary:
      "منصة عالمية موثوقة لعرض الدومينات مجاناً بنظام السعر الثابت (Buy Now) أو استقبال العروض (Make Offer)، مع توفير صفحة هبوط (For Sale) وحماية كاملة للدفع والنقل.",
    firstSteps: [
      "أنشئ حساباً مجانياً ووثّق ملكيتك للدومين بإضافة سجل TXT في إعدادات DNS لدى مسجل الدومين.",
      "اضبط عرض السعر الفوري (Buy Now) بناءً على مبيعات مشابهة في NameBio، ولا تترك السعر مجهولاً إن كان أقل من $1,000.",
      "وجّه الـ Nameservers لصفحة Sedo Parking لتظهر رسالة (هذا الدومين معروض للبيع) لكل زائر.",
    ],
    honestNote:
      "إدراج الدومين مجاني، وتُدفع العمولة فقط عند البيع (10% إن ظهر بصفحة Sedo أو 15% من السوق العام). البيع يحتاج صبراً واختيار اسم تجاري مطلوب وليس أرقاماً عشوائية.",
    aiPromptTip:
      "استخدم استوديو «تجارة وبيع الدومينات» في الموقع لفحص جودة الدومين وحساب السعر الصافي وصياغة رسالة عرض لمشترين محتملين.",
  },
  {
    id: "afternic_domains",
    name: "Afternic (شبكة التوزيع الكبرى لبيع الدومينات)",
    url: "https://www.afternic.com",
    category: "domains",
    categoryLabel: "عرض الدومينات على شبكة المسجّلين MLS",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "مرتبط بالمبيعات ($100 - $1,500+ للصفقة)",
    payoutMethods: ["PayPal", "Payoneer / Hyperwallet", "تحويل بنكي"],
    payoutTiming: "بعد إتمام نقل الدومين عبر Fast Transfer أو فريق النقل خلال 5–10 أيام",
    minWithdrawal: "حسب وسيلة الدفع المختارة (الأقل عبر PayPal / Payoneer)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "إنجليزية أساسية",
    summary:
      "الشبكة التي تعرض دومينك تلقائياً في نتائج البحث لدى أكثر من 100 مسجّل دومينات عالمي (مثل GoDaddy وNamecheap)، ما يضاعف فرصة بيعه للمشتري النهائي.",
    firstSteps: [
      "أضف الدومين إلى لوحة Afternic وأثبت الملكية عبر سجل TXT.",
      "حدّد سعر Buy Now منطقياً (مثلاً $299–$799 للدومين التجاري النظيف) وفّعل Fast Transfer بعد مرور 60 يوماً من التسجيل.",
      "استخدم صفحة الهبوط الرسمية من Afternic (تخفض العمولة إلى 15% بدل 25%).",
    ],
    honestNote:
      "انتبه لعمولة Afternic (15% مع Nameservers Afternic أو 25% بدونها) وأضفها دائماً في حساب التسعير، وتجنب تماماً تسجيل أسماء علامات تجارية مسجلة.",
    aiPromptTip:
      "افحص الأسعار المباعة فعلياً على NameBio.com قبل تسعير أي دومين في Afternic لتتجنب التسعير المبالغ فيه.",
  },
  {
    id: "porkbun_namecheap",
    name: "Porkbun & Namecheap (شراء وتسجيل الدومينات بأقل تكلفة)",
    url: "https://porkbun.com",
    category: "domains",
    categoryLabel: "شراء وتسجيل الدومينات + أسواق التصفية",
    capitalRequiredUsd: 5,
    estimated3DayPotential: "وسيلة شراء وعرض (الربح يظهر عند إعادة البيع أو تقديم خدمة التسمية)",
    payoutMethods: ["دفع الشراء ببطاقة/PayPal — والبيع عبر سوق Namecheap أو Sedo/Afternic"],
    payoutTiming: "حسب المنصة التي يتم البيع من خلالها",
    minWithdrawal: "سوق Namecheap يحول لرصيدك أو PayPal حسب الشروط",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "إنجليزية أساسية",
    summary:
      "من أرخص وأوضح مسجّلي الدومينات عالمياً مع حماية WHOIS Privacy وشهادة SSL مجانية، ويوفر Namecheap Marketplace أيضاً عرض الدومينات المشتراة عبره للبيع المباشر.",
    firstSteps: [
      "استفد من عروض السنة الأولى ($1–$5 لامتدادات مثل .xyz/.co أو خصومات .com) أو اشترِ دوميناً فقط بعد التحقق من جودته.",
      "احذف أي إضافات غير ضرورية في السلة (Hosting / Email مدفوع) وفعّل WHOIS Privacy و2FA.",
      "أوقف التجديد التلقائي (Auto-Renew) للدومينات التجريبية حتى لا تُخصم مبالغ غير متوقعة بعد سنة.",
    ],
    honestNote:
      "مصاريف تجديد بعض الامتدادات الرخيصة مثل .io أو .ai تكون مرتفعة في السنة الثانية ($40–$80)، لذا التزم بامتدادات منطقية أو اعرض خدمة اختيار الدومينات لغيرك برأس مال $0.",
    aiPromptTip:
      "يمكنك استخدام البحث المجاني فيهما لاستخراج قوائم دومينات متاحة وبيعها كخدمة «تسمية مشاريع + دومينات متاحة» على خمسات ومستقل بـ $10–$30 برأس مال $0.",
  },
  {
    id: "swapd_fameswap",
    name: "SWAPD & Fameswap (وساطة وضمان بيع الحسابات وقنوات اليوتيوب)",
    url: "https://swapd.co",
    category: "social-brokering",
    categoryLabel: "وساطة بيع حسابات السوشيال وقنوات اليوتيوب",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$25 - $300+ (كعمولة وساطة 10%–15% عند إتمام صفقة)",
    payoutMethods: ["تحويل بنكي", "Payoneer / Wise", "وسائل معتمدة داخل الضمان"],
    payoutTiming: "بعد تأكيد استلام المشتري للحساب واجتياز فترة الأمان (7 أيام لملكية Brand في يوتيوب)",
    minWithdrawal: "حسب الوسيلة داخل منصة الضمان (Escrow)",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية متوسطة لإدارة التذاكر",
    summary:
      "منصتان معروفتان لتوفير وسيط ضمان بشري (Escrow Ticket) لبيع وشراء قنوات اليوتيوب وحسابات السوشيال ميديا بأمان، بحيث يحجز الوسيط المبلغ من المشتري قبل تسليم البائع بيانات النقل.",
    firstSteps: [
      "افحص القناة بمشاركة شاشة حية في YouTube Studio (الإيرادات، الدول، المخالفات، والإيميل الأصلي).",
      "افتح تذكرة ضمان (Escrow Ticket) توثّق سعر البيع، عمولة الوسيط، وحالة الإيميل الأصلي.",
      "في يوتيوب: أضف المشتري كـ Owner وانتظر 7 أيام (قاعدة Google) لنقل Primary Owner قبل تحرير المبلغ.",
    ],
    honestNote:
      "إدراج القنوات والعمل كوسيط بعمولة مجاني البدء؛ لكن احذر من الحسابات المسروقة أو ذات المتابعين الوهميين، وتذكّر أن بيع الحسابات قد يخالف شروط بعض المنصات فيتم النقل غالباً كأصل تجاري/Brand Account.",
    aiPromptTip:
      "استخدم استوديو «وساطة بيع الحسابات والقنوات» في الموقع لحساب العمولة الصافية ونسخ اتفاقية الضمان المبدئية.",
  },
  {
    id: "flippa_escrow",
    name: "Flippa & Escrow.com (الضمان المؤسسي لبيع القنوات والمواقع)",
    url: "https://flippa.com",
    category: "social-brokering",
    categoryLabel: "بيع الأصول الرقمية والقنوات المفعّلة للربح",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "عمولة وساطة أو بيع أصول ($50 - $500+)",
    payoutMethods: ["Escrow.com (تحويل بنكي دولي / Wire / PayPal في بعض الصفقات)"],
    payoutTiming: "فترة فحص المشتري المتفق عليها (3–7 أيام) بعد استلام القناة ثم صرف فوري",
    minWithdrawal: "بدون حد مرتفع في Escrow.com",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "إنجليزية أساسية إلى متوسطة",
    summary:
      "Flippa سوق رسمي للأصول الرقمية (قنوات يوتيوب مفعلة للربح، مواقع، تطبيقات) ويعتمد على Escrow.com كوسيط مالي مرخّص لحماية البائع والمشتري في الصفقات المتوسطة والكبيرة.",
    firstSteps: [
      "اربط إحصاءات Google Analytics / YouTube Studio رسمياً في عرض Flippa لإثبات الأرقام الحقيقية.",
      "اتفق على استخدام Escrow.com مع تحديد «فترة الفحص» (Inspection Period) بوضوح.",
      "سلّم الأصول تدريجياً عبر غرفة الضمان ولا تضغط أبداً «تأكيد الدفع» قبل التحقق الفعلي.",
    ],
    honestNote:
      "نشر إعلان بيع قناة على Flippa قد يتطلب رسوم إدراج للبائع، بينما استخدام Escrow.com لصفقة وساطة مباشرة يقتطع عمولة ~3.25% فقط على الصفقة الناجحة (يتحملها المشتري أو تُقسم).",
  },
  {
    id: "google_maps_websites_platform",
    name: "Google Business Profile + Google My Maps (خرائط المواقع والشركات)",
    url: "https://www.google.com/maps/d/",
    category: "freelance",
    categoryLabel: "خدمة خرائط جوجل للمواقع والشركات ($0 رأس مال)",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$30 - $120 لكل شركة أو موقع إلكتروني",
    payoutMethods: ["دفع مباشر من الشركة / خمسات / مستقل / Upwork"],
    payoutTiming: "فوري عند التسليم المباشر أو حسب منصة العمل الحر",
    minWithdrawal: "مرن حسب وسيلة التعاقد",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "تقديم خدمة مزدوجة للشركات: توثيق بطاقتها على خرائط جوجل (GBP)، وإنشاء خرائط فروع مخصصة في Google My Maps، وتضمين خريطة تفاعلية مع كود LocalBusiness Schema داخل موقعها الإلكتروني.",
    firstSteps: [
      "أنشئ أو وثّق بطاقة Google Business Profile بحساب Gmail الخاص بصاحب الشركة.",
      "أنشئ خريطة فروع في Google My Maps أو استخرج كود التضمين المتجاوب لموقع الشركة الإلكتروني.",
      "أضف كود LocalBusiness JSON-LD في رأس الموقع ليربط محرك بحث جوجل الموقع الجغرافي بالموقع.",
    ],
    honestNote:
      "أدوات جوجل هنا مجانية بالكامل (Embedding & My Maps مجانيان دون بطاقة ائتمان)؛ وتحتاج بطاقة تفعيل API فقط إذا طلب العميل حسابات مسافة مخصصة برمجياً.",
    aiPromptTip:
      "استخدم استوديو «خرائط جوجل للمواقع والشركات» في الموقع لتوليد كود الخريطة التفاعلية وكود Schema الجاهز للموقع في ثوانٍ.",
  },
  {
    id: "youtube_ai_automation_suite",
    name: "YouTube Studio + Make.com / n8n (ربط القنوات مع AI Agent)",
    url: "https://www.make.com",
    category: "youtube-ai",
    categoryLabel: "أتمتة قنوات اليوتيوب وربط وكلاء AI",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$50 - $150 لبيع إعداد الأتمتة للعملاء · ودخل تراكمي للقنوات",
    payoutMethods: ["منصات العمل الحر (لخدمة بناء الـ Agent) + YouTube AdSense بعد التأهل"],
    payoutTiming: "أسبوعي/عند التسليم للخدمات · وشهري في AdSense بعد بلوغ $100",
    minWithdrawal: "$100 في Google AdSense",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "إنشاء قنوات يوتيوب منظمة وربطها عبر YouTube Data API v3 مع أداة أتمتة مجانية البدء (Make.com أو n8n) ووكيل ذكاء اصطناعي لجدولة المسودات وتوليد SEO ومتابعة التعليقات وتقارير الأداء.",
    firstSteps: [
      "فعّل YouTube Data API v3 مجاناً من Google Cloud Console مع حصة يومية مجانية.",
      "اربط حساب القناة في Make.com أو n8n لنشر الفيديوهات تلقائياً كـ Private/Scheduled للمراجعة البشرية.",
      "أضف وحدة AI Agent لصياغة العنوان والوصف والردود المقترحة على التعليقات.",
    ],
    honestNote:
      "لا تنشر فيديوهات عشوائية بلا مراجعة؛ سياسة يوتيوب ترفض الربح للمحتوى المكرر الآلي وتشترط الإفصاح عن المحتوى الاصطناعي الواقعي وتقديم قيمة تحريرية واضحة.",
    aiPromptTip:
      "افتح استوديو «قنوات يوتيوب وربطها بـ AI Agent» للحصول على مخطط الربط والبرومبت الجاهز وقائمة توافق سياسات يوتيوب.",
  },
  {
    id: "telegram_channels_groups",
    name: "Telegram Channels & VIP Groups (تقاسم عوائد 50% واشتراكات خاصة)",
    url: "https://telegram.org/blog/monetization-for-creators",
    category: "telegram",
    categoryLabel: "قنوات ومجموعات التلجرام",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$20 - $150 (عبر بيع منتجات رقمية أو اشتراكات VIP أو إعلانات مباشرة)",
    payoutMethods: ["Payhip / Stripe (للاشتراكات)", "Toncoin (عوائد 50% عبر Fragment)", "Telegram Stars"],
    payoutTiming: "فوري لروابط Payhip · وبعد 21 يوماً لسحب عوائد Stars أو Toncoin في الدول المؤهلة",
    minWithdrawal: "حسب الوسيلة (0$ لـ Payhip · 1,000 Star لعوائد النجوم)",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "الربح من بناء قناة أو مجموعة تيليجرام متخصصة (وظائف، تقنية، دراسة، عروض شراء) عبر بيع السلع الرقمية، الاشتراكات الخاصة VIP، إدارة القروبات للغير، أو تقاسم عوائد إعلانات تيليجرام الرسمية 50%.",
    firstSteps: [
      "اختر تخصصاً دقيقاً يبحث عنه الناس يومياً (مثل: فرص عمل عن بُعد، ملخصات جامعية، عروض تقنية).",
      "انشر 15–20 منشوراً مفيداً مجانياً أولاً لبناء ثقة حقيقية قبل عرض أي اشتراك VIP أو منتج Payhip.",
      "أضف وصفاً احترافياً للقناة يوضح رابط الإعلان المباشر أو خدمة إدارة القروب.",
    ],
    honestNote:
      "برنامج تقاسم عوائد إعلانات تيليجرام (50% Toncoin) يتطلب 1,000+ مشترك في قناة عامة وقد تختلف إتاحة Fragment حسب الدولة؛ لذلك الأسرع للربح من اليوم الأول هو بيع المنتجات الرقمية واشتراكات VIP.",
  },
  {
    id: "telegram_bots_builder",
    name: "Telegram @BotFather & Mini Apps (صناعة وبيع البوتات الذكية)",
    url: "https://core.telegram.org/bots",
    category: "telegram",
    categoryLabel: "تطوير وبيع بوتات التلجرام",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$35 - $200 لكل بوت مخصص للعملاء",
    payoutMethods: ["مستقل / خمسات / Upwork", "Telegram Stars / Stripe داخل البوت"],
    payoutTiming: "عند تسليم البوت عبر منصات العمل الحر",
    minWithdrawal: "وفق منصة العمل الحر",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "استخدام @BotFather الرسمي مجاناً لإنشاء بوتات تيليجرام لخدمة العملاء (AI مع Gemini)، متاجر السلع، أو إدارة المجموعات المدفوعة VIP وبيعها للشركات وصناع المحتوى.",
    firstSteps: [
      "افتح @BotFather وأرسل /newbot للحصول على Bot Token مجاناً.",
      "اربط التوكن إما بدون كود في n8n / Make.com أو بكود Python (python-telegram-bot).",
      "اعرض نموذج بوت تجريبي يعمل فعلياً في محفظة أعمالك على خمسات ومستقل وUpwork.",
    ],
    honestNote:
      "لا تشارك Bot Token مع أي شخص أو موقع مجهول لأن من يملكه يتحكم بالبوت بالكامل؛ وتجنب تماماً برمجة بوتات سبام أو جمع بيانات غير مصرح بها.",
    aiPromptTip:
      "استخدم استوديو «الكسب من التلجرام والبوتات» في الموقع لتوليد كود Python جاهز وأوامر BotFather حسب نوع البوت الذي تبيعه.",
  },
  {
    id: "youtube_live_shopping",
    name: "YouTube Channels (Personal/Brand) + Live Streaming & Store Linking",
    url: "https://studio.youtube.com",
    category: "youtube-ai",
    categoryLabel: "قنوات اليوتيوب (شخصية وتجارية) والبث المباشر وربط المتاجر",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$35 - $150 (لتأسيس قناة تجارية/بث للعملاء أو أول مبيعات سلع)",
    payoutMethods: ["مبيعات متجرك/Payhip مباشرة", "YouTube AdSense & Super Chat (بعد التأهل)"],
    payoutTiming: "فوري لروابط المتجر/Payhip · وشهري في AdSense بعد بلوغ $100",
    minWithdrawal: "$0 لروابط المتجر · $100 في AdSense",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "الربح من إنشاء قناة شخصية أو قناة تجارية (Brand Account) وتقديم البث المباشر عبر OBS المجاني وربط القناة بموقع بيع سلع أو منتجات رقمية عبر YouTube Shopping وروابط UTM.",
    firstSteps: [
      "اختر قناة شخصية لبناء اسمك أو Brand Account لمتجر/شركة بإدارة متعددة.",
      "وثّق القناة بالهاتف وفعّل البث المباشر (ينشط خلال 24 ساعة) وابث من الكمبيوتر عبر OBS مجاناً.",
      "ضع رابط المتجر أو المنتج الرقمي مع كود خصم خاص في أول تعليق مثبت والوصف.",
    ],
    honestNote:
      "تفعيل Super Chat وميزة YouTube Shopping يتطلب 500 مشتركاً و3,000 ساعة مشاهدة؛ لكن الربح من توجيه المشاهدين لمتجرك أو منتجاتك الرقمية يبدأ من 0 مشترك.",
    aiPromptTip:
      "افتح استوديو «قنوات يوتيوب بأنواعها + ربط AI Agent» للاطلاع على مقارنة القناة الشخصية vs التجارية وخطة البث المباشر.",
  },
  {
    id: "google_play_console_apps",
    name: "Google Play Console + Google AdMob (تصميم ونشر تطبيقات Android)",
    url: "https://play.google.com/console/about/",
    category: "apps-console",
    categoryLabel: "تطبيقات Android وحساب Google Play Console",
    capitalRequiredUsd: 25,
    estimated3DayPotential: "$80 - $350 (بتصميم تطبيق للعملاء بـ $0 على حسابهم) · وعوائد AdMob/اشتراكات",
    payoutMethods: ["تحويل بنكي (Wire/Local Bank) من Google Payments / AdMob", "خمسات / مستقل لخدمات العملاء"],
    payoutTiming: "شهرياً عند بلوغ حد الدفع في AdMob/Merchant ($100 غالباً)، أو عند التسليم للعملاء",
    minWithdrawal: "$100 (AdMob) · متغير حسب الدولة",
    deviceRequirement: "كمبيوتر (يفضّل)",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "بناء تطبيقات أندرويد بـ Flutter أو Capacitor أو App Inventor ونشرها على متجر Google Play للربح من إعلانات AdMob أو الاشتراكات، أو تقديم خدمة تصميم التطبيقات للشركات على حساباتهم برأس مال $0.",
    firstSteps: [
      "ابدأ بأداة مجانية (Flutter أو Capacitor أو MIT App Inventor) وصمم تطبيقاً بسيطاً يحل حاجة حقيقية.",
      "إذا لم يتوفر $25 الآن: صمّم التطبيق لعميل وارفعه على حساب Play Console الخاص به لتمول حسابك من أول أرباحك.",
      "عند فتح حسابك الشخصي ($25 لمرة واحدة)، أتمّ اختبار الـ 14 يوماً مع 12–20 مختبراً قبل النشر العام.",
    ],
    honestNote:
      "تنبيه صريح: فتح حساب مطور Google Play Console يتطلب رسماً قدره $25 لمرة واحدة (تتجاوز حد $0–$5)، والحسابات الفردية الجديدة تخضع لاختبار مغلق 14 يوماً. لا تشترِ حسابات مطورين جاهزة مطلقاً.",
    aiPromptTip:
      "استخدم استوديو «حساب Google Play Console وتصميم التطبيقات» لحاسبة أرباح AdMob ومولّد وصف ASO وقائمة الفحص.",
  },
  {
    id: "ysense_micro",
    name: "ySense — القائمة الذهبية (الأفضل للعرب · دخل جيب إضافي)",
    url: "https://www.ysense.com",
    category: "micro-earning",
    categoryLabel: "دخل جيب إضافي (القائمة الذهبية الموثوقة)",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$2 - $10 (دخل جيب إضافي بوقت الفراغ فقط)",
    payoutMethods: ["Payoneer (الأفضل للعرب)", "PayPal", "بطاقات هدايا"],
    payoutTiming: "خلال 3–7 أيام عمل بعد طلب السحب وتأكيد الهوية عند أول عملية",
    minWithdrawal: "$5 – $10 حسب وسيلة السحب وبطاقة الهدايا",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "العربية أو الإنجليزية",
    summary:
      "موقع موثوق تابع لشركة Prodege LLC الأمريكية وموجود منذ 2006 (باسم ClixSense سابقاً). يضم قسم Offers لمهام مشاهدة الفيديوهات أو تحميل وتجربة التطبيقات بالإضافة إلى الاستبيانات.",
    firstSteps: [
      "سجّل مجاناً بمعلوماتك الحقيقية وأكمل ملفك دون استخدام أي VPN أو بروكسي نهائياً.",
      "ابدأ بقسم Offers (اقرأ شروط العرض بدقة) والاستبيانات المتاحة لبلدك.",
      "اربط حساب Payoneer الخاص بك (متاح ومناسب لمعظم الدول العربية) عند الوصول للحد الأدنى.",
    ],
    honestNote:
      "تحذير صريح: هذه المنصة مخصصة لـ «دخل جيب» بسيط في وقت الفراغ وليست أبداً دخلاً أساسياً؛ الأرباح هنا منخفضة جداً مقارنة بتعلم مهارة حرة، ومشاركة رابط الإحالة تدفع فقط عند نشاط حقيقي للعضو المسجل وليس مقابل مجرد النقرات.",
  },
  {
    id: "swagbucks_micro",
    name: "Swagbucks — القائمة الذهبية (استطلاعات وقوائم فيديو)",
    url: "https://www.swagbucks.com",
    category: "micro-earning",
    categoryLabel: "دخل جيب إضافي (القائمة الذهبية الموثوقة)",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$2 - $8 (في الدول المدعومة — دخل جيب فقط)",
    payoutMethods: ["PayPal", "بطاقات هدايا (Amazon وغيرها)"],
    payoutTiming: "خلال 2–10 أيام عمل بعد تأكيد طلب الاستبدال",
    minWithdrawal: "$5 – $25 حسب بطاقة الهدية أو PayPal",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "الإنجليزية غالباً",
    summary:
      "موقع أمريكي عريق تابع لشركة Prodege أيضاً دفع مئات الملايين لمستخدميه منذ 2008. يتيح كسب نقاط (SB) من الاستبيانات، العروض، وقوائم تشغيل الفيديو (Watch).",
    firstSteps: [
      "تحقق من توفر Swagbucks في بلدك قبل البدء (لا تستخدم VPN أبداً).",
      "ركّز على العروض الواضحة والاستبيانات لأن أرباح مشاهدة قوائم الفيديو منخفضة جداً.",
      "استبدل النقاط ببطاقات Amazon أو رصيد PayPal مطابق لبريد حسابك.",
    ],
    honestNote:
      "مصارحة مهمة: أرباح قوائم تشغيل الفيديو (Watch) منخفضة جداً مقارنة بالاستبيانات، وتوافر الاستطلاعات يكون أعلى في أمريكا وأوروبا عنه في بعض الدول العربية (استخدم ySense كخيار أول للعرب).",
  },
  {
    id: "prizerebel_micro",
    name: "PrizeRebel — القائمة الذهبية (مهام مصغرة وحد سحب منخفض)",
    url: "https://www.prizerebel.com",
    category: "micro-earning",
    categoryLabel: "دخل جيب إضافي (القائمة الذهبية الموثوقة)",
    capitalRequiredUsd: 0,
    estimated3DayPotential: "$2 - $7 (دخل جيب فقط)",
    payoutMethods: ["PayPal", "بطاقات هدايا رقمية"],
    payoutTiming: "خلال 24–48 ساعة في أغلب السحوبات بعد تأكيد الحساب",
    minWithdrawal: "$5",
    deviceRequirement: "هاتف أو كمبيوتر",
    languageRequirement: "الإنجليزية",
    summary:
      "منصة مهام مصغرة واستبيانات تدفع فعلياً منذ سنوات بحد سحب منخفض يبدأ من $5، وتضم جدران مهام وعروض فيديو مثل Hideout.tv.",
    firstSteps: [
      "سجّل ببريد حقيقي وتجنّب تماماً أدوات تغيير الموقع (VPN).",
      "جرّب المهام المصغرة والعروض المعتمدة أو قنوات Hideout.tv إذا كانت متاحة في منطقتك.",
      "اسحب عند بلوغ أول $5 للتأكد من دعم وسيلة السحب في بلدك.",
    ],
    honestNote:
      "دخل جيب محدود جداً لملء وقت الفراغ فقط؛ العائد لكل ساعة لا يقارن أبداً بتقديم خدمة حقيقية أو صناعة محتوى Shorts/Reels.",
  },
  ...EXPANDED_TRUSTED_PLATFORMS,
];

export const ANTI_SCAM_RULES: string[] = [
  "أي موقع يطلب رسوم تسجيل أو تفعيل حساب أو شحن رصيد قبل السحب هو موقع نصّاب 100% — المنصات الحقيقية لا تطلب دفعاً مسبقاً.",
  "مواقع «الربح من مشاركة الروابط مقابل المشاهدات» و«اربح 10$–50$ يومياً من مشاهدة فيديوهات أو نسخ ولصق أو النقر على إعلانات» احتيالية أو هرمية؛ التسويق بالعمولة الحقيقي يدفع مقابل إجراء فعلي (تسجيل مؤكد/شراء) وليس مجرد مشاهدات رابط.",
  "تجنب تماماً أي موقع أو بوت يطلب إيداعاً مالياً ($250 مثلاً لبوتات نسخ صفقات التداول) أو شحن رصيد فوق $5 للربح.",
  "احذر حيلة الإيميلات الجامعية المؤقتة (EduMail / .edu.pl) لتفعيل ChatGPT Plus مجاناً؛ فهي تفتح الحساب المجاني فقط وتكشف رموز OTP ومحادثاتك للعامة.",
  "لا تدخل اسم المستخدم أو كلمة المرور في أي رابط يصلك عبر رسالة أو تعليق مشبوه (Phishing)، وفعّل التحقق بخطوتين (2FA) دائماً.",
  "ابتعد عن بوتات تيليجرام لإنشاء وبيع حسابات Google/Gmail (مثل GmailFarmerBot)؛ فهي تخالف شروط المنصات وتعرض جهازك للحظر والاحتيال.",
  "لا تحمّل ملفات .zip أو إضافات مجهولة من الرسائل الخاصة بحجة أنها «مهارات ذكاء اصطناعي جاهزة»، واكتب أوامرك النصية مباشرة.",
  "لا تشترِ أبداً حسابات Google Play Console جاهزة ولا تنشر كوداً منسوخاً؛ لأن Google تحظر الحسابات المرتبطة بحساب مخالف نهائياً.",
  "احذر منصات الادعاءات المبالغ فيها مثل Ulio AI (ادعاء $2000 في 45 ثانية)، Dropmax (لوحات مبيعات وهمية $55K بلا إعلانات)، Capafy CloneCut، وRemotely / linktutor.pro (تسويق كورسات مدفوعة بغطاء وظائف $500–$3000).",
  "لا ترسل صورة هويتك أو رقم هاتفك الشخصي لجهات غامضة أو روابط بايو مثل Productive Playhouse التي تشترط الدفع على الرسائل «المقبولة» دون وضوح شروط القبول والسحب.",
  "الوسطاء غير الرسميين لنماذج الذكاء الاصطناعي (مثل BlackPig AI وAshnaAI) لا يُنصح برفع أي ملفات عملاء خاصة أو كود حساس أو صور وجوه عليها؛ وتجنب تماماً MelonAPI وZakaDeep وNous وLemo وحيل الـ VPN لحسابات Google.",
  "احمِ بياناتك البنكية ولا تشارك رمز التحقق OTP، والتزم بالعقود المكتوبة (تثبت ملكية الكود والدومين) وبالدفع داخل المنصات الموثوقة.",
];

export interface FreeHelperTool {
  id: string;
  name: string;
  url: string;
  toolCategory: "تنفيذ خدمات · $0" | "تقليل تكاليف · $0" | "برمجة وبنية تحتية · $0" | "تطوير ومهارات · $0";
  purpose: string;
  howItHelpsEarn: string;
  cautionNote: string;
}

export const FREE_HELPER_TOOLS: FreeHelperTool[] = [
  {
    id: "photopea",
    name: "Photopea (بديل فوتوشوب على المتصفح)",
    url: "https://www.photopea.com",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "محرر صور وتصاميم كامل عبر المتصفح يدعم ملفات PSD وAI وPDF وRAW مجاناً بدون تثبيت",
    howItHelpsEarn:
      "تسمح شروط Photopea بالاستخدام التجاري مجاناً 100% بدون علامات مائية أو نسبة من الأرباح، مما يمكنك من تنفيذ خدمات تعديل الصور وتصميم الشعارات وبيعها على خمسات وكفيل وFiverr بتكلفة $0.",
    cautionNote:
      "ميزات الذكاء الاصطناعي السحابية مقيدة بنحو استخدام واحد مجاني يومياً، والنسخة المجانية تعرض إعلانات جانبية فقط؛ احفظ ملفاتك على جهازك مباشرة.",
  },
  {
    id: "canva",
    name: "Canva (النسخة المجانية)",
    url: "https://www.canva.com",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "تصميم سيرة ذاتية، منشورات سوشيال ميديا، ومنتجات PDF رقمية مجاناً",
    howItHelpsEarn:
      "تستخدمه مجاناً لتنفيذ خدمات التصميم السريعة وبيع القوالب على خمسات وكفيل وPayhip بدون خبرة تصميم متقدمة.",
    cautionNote: "التزم بالعناصر المجانية داخل الموقع حتى لا تدفع رسوماً على القوالب المدفوعة.",
  },
  {
    id: "inkscape",
    name: "Inkscape (تصميم شعارات وفيكتور مجاناً 100%)",
    url: "https://inkscape.org",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "محرر رسومات متجهة (Vector / SVG) ناضج ومفتوح المصدر (رخصة GPL) بديل لـ Adobe Illustrator",
    howItHelpsEarn:
      "يتيح لك تصميم شعارات وهويات بصرية وأيقونات احترافية قابلة للتكبير بلا حدود وبيعها تجارياً للعملاء في خمسات ومستقل وFiverr بملكية 100% وتكلفة $0.",
    cautionNote:
      "واجهته واختصاراته تختلف قليلاً عن Illustrator، لذا يُنصح بتجربة عمل نموذجين تدريبين أولاً قبل استلام طلب مستعجل.",
  },
  {
    id: "gimp",
    name: "GIMP (بديل فوتوشوب ناضج ومستقر لسطح المكتب)",
    url: "https://www.gimp.org",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "برنامج تحرير صور ومعالجة احترافية مفتوح المصدر (GPL) يعمل بدون إنترنت وبدون اشتراكات",
    howItHelpsEarn:
      "خيار عملي مستقر للعمل اليومي المستمر في تعديل صور المنتجات وإزالة الخلفيات وتصميم الأغلفة على منصات العمل الحر برأس مال $0.",
    cautionNote:
      "يدعم الاستخدام التجاري 100%؛ وإذا احتجت لفتح ملفات PSD معقدة عبر المتصفح دون تثبيت فاستخدم Photopea.",
  },
  {
    id: "kdenlive_blender",
    name: "Kdenlive & Blender (مونتاج فيديو و3D بلا علامة مائية)",
    url: "https://kdenlive.org",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "Kdenlive لمونتاج الفيديو والريلز وBlender للنمذجة ثلاثية الأبعاد والرسوم المتحركة (GPL)",
    howItHelpsEarn:
      "يمكّنانك من تنفيذ خدمات مونتاج مقاطع Reels/Shorts وفيديوهات يوتيوب والمنتجات ثلاثية الأبعاد وبيعها تجارياً للعملاء دون أي علامة مائية أو اشتراك شهري.",
    cautionNote:
      "يحتاجان إلى جهاز كمبيوتر بأداء جيد (خصوصاً Blender)، وموقع Blender الرسمي هو blender.org.",
  },
  {
    id: "artcraft",
    name: "ArtCraft (مجموعة بدائل أدوبي مفتوحة المصدر)",
    url: "https://getartcraft.com",
    toolCategory: "تقليل تكاليف · $0",
    purpose: "تطبيقات سطح مكتب مكتوبة بـ Rust (MIT / Apache-2.0): PhotoCraft، FilmCraft، VectorCraft، LightCraft، PdfCraft",
    howItHelpsEarn:
      "مصممة لتقريب تجربة برامج Adobe مجاناً لتقليل تكاليف البرامج أثناء تنفيذ مهام الصور والـ PDF.",
    cautionNote:
      "المشروع جديد وفي مرحلة ألفا/تطوير نشط؛ للعمل التجاري اليومي المستقر اعتمد على GIMP وInkscape وKdenlive، واحفظ نسخاً احتياطية دائماً وحمّله حصراً من getartcraft.com.",
  },
  {
    id: "leonardo",
    name: "Leonardo AI (بديل مجاني لتوليد الصور)",
    url: "https://leonardo.ai",
    toolCategory: "تقليل تكاليف · $0",
    purpose: "150 توكن مجاني يومياً لتوليد صور ورسومات مبدئية بدلاً من اشتراك Midjourney المدفوع",
    howItHelpsEarn:
      "يساعدك على تقليل تكاليف التصميم وإنشاء صور معروضة لمقالاتك أو أغلفة منتجاتك مجاناً برأس مال $0.",
    cautionNote:
      "الصور المُنشأة في الخطة المجانية تكون ظاهرة للعموم في معرض المنصة، كما تحتفظ المنصة بملكية الأصول المجانية؛ لذا لا تعتمد عليها لشعارات حصرية لعملاء الشركات.",
  },
  {
    id: "pocketbase",
    name: "PocketBase (باك-إند متكامل في ملف واحد + SQLite)",
    url: "https://pocketbase.io",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "خادم خلفي مفتوح المصدر (رخصة MIT) يجمع قاعدة SQLite وتخزين الملفات والمصادقة وREST/Realtime API في ملف تنفيذي واحد",
    howItHelpsEarn:
      "ممتاز للمبرمجين المستقلين لبناء تطبيقات MVP ولوحات تحكم سريعة للعملاء على مستقل أو Upwork أو إطلاق منتجات SaaS خفيفة بأقل تكلفة استضافة.",
    cautionNote:
      "يعمل على خادم واحد (Single-server) ولا يدعم التوسع الأفقي لعدة خوادم لقاعدة البيانات؛ التزم بأخذ نسخ احتياطية دورية لمجلد البيانات pb_data.",
  },
  {
    id: "appwrite",
    name: "Appwrite (بديل مفتوح المصدر لخدمات الباك-إند)",
    url: "https://appwrite.io",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "منصة خلفية توفر قواعد بيانات وتخزين ملفات ومصادقة ودوال برمجية للاستضافة الذاتية (Docker) أو السحابية",
    howItHelpsEarn:
      "يساعد المطورين المستقلين على تسليم تطبيقات ويب وموبايل متكاملة للعملاء دون فاتورة Firebase في المشاريع الصغيرة أو عبر استضافة العميل الخاصة.",
    cautionNote:
      "الخطة السحابية المجانية محدودة بمشروعين و5GB باندويث و2GB تخزين ودالتين لكل مشروع بدون نسخ احتياطي آلي، وتُجمّد الخدمة عند تجاوز الحد؛ أما الاستضافة الذاتية فتتطلب Docker ومتابعة التحديثات.",
  },
  {
    id: "deepwiki",
    name: "DeepWiki + اختصارات GitHub (للمبرمجين المستقلين)",
    url: "https://deepwiki.com",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "استبدال github.com بـ deepwiki.com لفهم أي مستودع برمجي بالذكاء الاصطناعي + زر T للبحث + .patch لقراءة التعديلات",
    howItHelpsEarn:
      "مجاني للمستودعات العامة؛ يختصر ساعات على المبرمجين المستقلين لفهم كود العميل قبل تقديم عرض سريع على مستقل أو Upwork.",
    cautionNote:
      "المفاتيح الظاهرة عبر .keys هي مفاتيح SSH عامة فقط؛ لا تشارك مفتاحك الخاص أبداً.",
  },
  {
    id: "mit_ocw",
    name: "MIT OpenCourseWare (تعليم برمجة وبايثون مجاناً)",
    url: "https://ocw.mit.edu",
    toolCategory: "تطوير ومهارات · $0",
    purpose: "أكثر من 2,500 مساق جامعي مجاني بدون تسجيل (يفضّل 6.0001 و6.100L لتعلم Python)",
    howItHelpsEarn:
      "لا يدفع مالاً خلال 3 أيام ولا يمنح شهادة، لكنه يبني لك مهارات برمجية قوية مجاناً لتقديم خدمات تقنية عالية الأجر مستقبلاً.",
    cautionNote: "احذر من أي موقع مقلد يطلب تسجيلاً أو مالاً؛ الموقع الرسمي مجاني ولا يطلب تسجيلاً.",
  },
  {
    id: "class_central",
    name: "Class Central (فهرس مساقات الجامعات والدورات المجانية)",
    url: "https://www.classcentral.com",
    toolCategory: "تطوير ومهارات · $0",
    purpose: "محرك بحث وفهرس يجمع آلاف المساقات المفتوحة من جامعات كبرى (MIT وStanford وCMU) ومنصات التعلم",
    howItHelpsEarn:
      "يساعدك على إيجاد شروحات مجانية منظمة لمهارات مطلوبة في العمل الحر مثل Blender وGIMP وInkscape والبرمجة وتحليل البيانات لتعزيز دخلك.",
    cautionNote:
      "تحقق من شروط كل مساق في المنصة المستضيفة؛ فالمحتوى التعليمي غالباً مجاني للمشاهدة، بينما الشهادة أو التقييمات المصححة قد تكون مدفوعة.",
  },
  {
    id: "pagespeed_f12",
    name: "Google PageSpeed Insights + أدوات المطور F12",
    url: "https://pagespeed.web.dev",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "فحص سرعة وأداء المواقع على الهاتف والحاسوب واكتشاف مشاكل التجاوب والروابط فوراً مجاناً",
    howItHelpsEarn:
      "تستخرج به أرقاماً حقيقية لأي متجر أو عيادة أو موقع وتجهز تقرير «تدقيق موقع 5 صفحات» لبيعه بـ $15–$25.",
    cautionNote:
      "الاختبار مجاني بالكامل؛ ركّز على ترجمة الأرقام التقنية إلى خطوات واضحة يفهمها صاحب النشاط.",
  },
  {
    id: "jamovi_stats",
    name: "Jamovi (تحليل إحصائي مجاني مفتوح المصدر بديل SPSS)",
    url: "https://www.jamovi.org",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "حساب الإحصاءات الوصفية ومعامل ثبات المقاييس (Cronbach's Alpha) والارتباطات مجاناً 100%",
    howItHelpsEarn:
      "يمكّن أخصائيي علم النفس والتربية والباحثين من تقديم خدمات تحليل استبيانات الدراسات العليا بتكلفة $20–$45 دون شراء رخصة SPSS.",
    cautionNote:
      "تحقق دائماً من تنظيف القيم المفقودة وتوحيد الترميز الرقمي قبل استخراج الجداول.",
  },
  {
    id: "almaany_apps_script",
    name: "قاموس المعاني + Google Apps Script",
    url: "https://www.almaany.com",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "مرجع التدقيق اللغوي العربي + محرر الأتمتة السحابي المجاني داخل Google Sheets",
    howItHelpsEarn:
      "الأول يدعم خدمات التدقيق اللغوي ($5–$10/1000 كلمة) والثاني يتيح بناء أنظمة إيميل وتقارير تلقائية ($25–$75) مجاناً.",
    cautionNote:
      "في Apps Script عند تشغيل دوال البريد التلقائي onEdit، أنشئ Installable Trigger من قائمة Triggers حتى لا تمنع الصلاحيات الإرسال.",
  },
  {
    id: "google_business_profile",
    name: "Google Business Profile (خرائط جوجل للأعمال)",
    url: "https://business.google.com",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "إنشاء وتوثيق وتحسين بطاقات المحلات والعيادات والمطاعم على خرائط جوجل مجاناً 100%",
    howItHelpsEarn:
      "تتيح لك تقديم خدمة محلية حقيقية لأصحاب المحلات (20–50 دينار أردني / $30–$70 لمرة واحدة) تشمل فحص Claim وضبط الدبوس وتجهيز فيديو التوثيق وكود QR للتقييمات.",
    cautionNote:
      "الخدمة من جوجل مجانية بالكامل؛ أنشئ الملف دائماً بحساب Gmail صاحب المحل نفسه، ولا تعد بشراء تقييمات أو ضمان المركز الأول.",
  },
  {
    id: "kitani_api",
    name: "Kitani AI (واجهة API مجانية للتجربة والتطوير)",
    url: "https://kitani.ai",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "200 طلب يومياً مجاناً (حتى 32K إدخال) عبر واجهة متوافقة مع OpenAI بموديلات Qwen",
    howItHelpsEarn:
      "تساعد المطورين على بناء نماذج أولية وأدوات نصية وتجربة OpenAI-compatible APIs بدون بطاقة بنكية (تتجدد الحصة 00:00 UTC).",
    cautionNote:
      "تعمل على شبكة Bittensor Subnet 132 بمعدّنين لامركزيين؛ لا ترسل لها كلمات سر أو ملفات عملاء خاصة، وكذلك ينطبق الحذر نفسه على OpenMO ($2 تجربة).",
  },
  {
    id: "fingerprint_to_osint",
    name: "Fingerprint.to (فحص الظهور الرقمي OSINT)",
    url: "https://fingerprint.to",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "فحص وجود اليوزرنيم أو الإيميل على المنصات العامة (خطة Free للفحص السريع، وPro بـ $30 للروابط والتصدير)",
    howItHelpsEarn:
      "مفيدة في خدمات مراجعة الظهور الرقمي وحماية السمعة بإذن العميل؛ اكتفِ بالمجاني لفحصك الشخصي ولا تدفع Pro ($30/500 بحث) إلا لعميل مدفوع.",
    cautionNote:
      "لا تخلط بينه وبين fingerprint.com (شركة بصمة المتصفح بـ $99)، والتزم دائماً بالفحص للأغراض المصرح بها وللبيانات العامة فقط.",
  },
  {
    id: "antigravity_mcps",
    name: "Google Antigravity + 8 إضافات MCP الرسمية",
    url: "https://github.com/modelcontextprotocol/servers",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "أوامر /learn و/teamwork و/browser و/schedule مع 8 إضافات MCP رسمية من GitHub (Tavily, Memory, AntV Chart, Draw.io, Figma, Supabase, MarkItDown, GitHub)",
    howItHelpsEarn:
      "تسرّع بناء المواقع وتقارير التدقيق وتحويل الملفات والرسوم البيانية للعملاء باحترافية وأقل أخطاء.",
    cautionNote:
      "حمّل إضافات MCP من مستودعات GitHub الرسمية فقط لأنها تحصل على صلاحيات لقراءة الملفات والأدوات على جهازك.",
  },
  {
    id: "unesco_freecodecamp_fullstack",
    name: "UNESCO OpenLearning + freeCodeCamp + Full Stack Open",
    url: "https://www.openlearning.com",
    toolCategory: "تطوير ومهارات · $0",
    purpose: "دورات اليونسكو (62 دورة بـ 5 لغات منها العربية وشهادات رسمية) + شهادات freeCodeCamp + منهج Full Stack Open من جامعة هلسنكي",
    howItHelpsEarn:
      "تقوّي سيرتك الذاتية وملف LinkedIn بشهادات حقيقية مجاناً $0، وتؤهلك لمشاريع تطوير React/Node/TypeScript وPython عالية الأجر.",
    cautionNote:
      "يُنصح بإتقان أساسيات JavaScript وGit في freeCodeCamp أولاً قبل الدخول إلى Full Stack Open.",
  },
  {
    id: "notebooklm_researchrabbit",
    name: "NotebookLM + ResearchRabbit (البحث العلمي والدراسة $0)",
    url: "https://notebooklm.google.com",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "NotebookLM بديل مجاني 100% لاشتراك StudyFetch ($10/شهر) لتلخيص ملفاتك وبناء بطاقات مراجعة، مع ResearchRabbit لخرائط الأبحاث",
    howItHelpsEarn:
      "يسرّعان إعداد الملخصات التعليمية وبنوك الأسئلة ومراجعة المصادر الأكاديمية للطلاب والباحثين بتكلفة $0.",
    cautionNote:
      "تحقّق دائماً من وجود كل مرجع في Google Scholar، ولا تنسخ نصوصاً مولدة للرسائل العلمية (لضمان الأصالة وتفادي كشف Turnitin/iThenticate).",
  },
  {
    id: "claude_md_github_tricks",
    name: "CLAUDE.md (قواعد كارباثي) + حيل GitHub + awesome-free-llm-apis",
    url: "https://github.com/multica-ai/andrej-karpathy-skills",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "ضبط أدوات AI البرمجية بـ 4 قواعد جراحية + حيل الروابط (github1s / gitdiagram / github.dev / gitingest) + فهرس 500+ API مجاني",
    howItHelpsEarn:
      "توفر ساعات على المبرمج المستقل في تعديل مشاريع العملاء دون أخطاء جانبية، وتمنحه تجربة نماذج متعددة مجاناً عبر Groq وNVIDIA NIM وOpenRouter.",
    cautionNote:
      "استخدم gitingest والمزودين المجانيين على المشاريع العامة أو غير الحساسة فقط، ولا ترفع أكواد عملاء خاصة أو مفاتيح سرية.",
  },
  {
    id: "well_structured_electronics",
    name: "Well-Structured Queries (SQL بصري) + Electronics 101",
    url: "https://electronics-101-six.vercel.app",
    toolCategory: "تطوير ومهارات · $0",
    purpose: "فهم استعلامات SQL والأداء (N+1 وJOIN وKeyset Pagination) بصرياً + محاكاة دوائر الإلكترونيات 3D مجاناً",
    howItHelpsEarn:
      "ترفع كفاءة طلاب البرمجة والهندسة في تحسين قواعد البيانات وتنفيذ مشاريع جامعية وهندسية دون شراء قطع أو دورات مدفوعة.",
    cautionNote:
      "المحاكاة التفاعلية تعليمية ولا تغني عن قواعد السلامة الكهربائية الفعلية عند العمل الميداني.",
  },
  {
    id: "google_labs_incompetech",
    name: "Google Labs (Stitch / Opal / Mixboard) + Incompetech",
    url: "https://incompetech.com",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "نماذج واجهات UI ومسارات عمل ذكية من Google Labs + مكتبة موسيقى خالية من حقوق النشر وGraph Paper PDF من Incompetech",
    howItHelpsEarn:
      "تساعد في تجهيز واجهات أولية سريعة وموسيقى آمنة لفيديوهات Clipping وUGC وملفات رسم للطلاب مجاناً.",
    cautionNote:
      "بعض أدوات Google Labs تخضع للتوفر الإقليمي أو حدود الرصيد؛ راجع النصوص العربية يدوياً والتزم بنسبة حقوق الموسيقى عند اللزوم.",
  },
  {
    id: "expireddomains_namebio",
    name: "ExpiredDomains.net + NameBio + USPTO (فحص وتسعير الدومينات $0)",
    url: "https://www.expireddomains.net",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "البحث المجاني عن الدومينات المنتهية ذات القوة التاريخية، مقارنة أسعار البيع الحقيقية في NameBio، وفحص العلامات التجارية في USPTO",
    howItHelpsEarn:
      "تمنعك من شراء دومينات عديمة القيمة، وتساعدك في العثور على أسماء نظيفة قصيرة لبيعها أو تقديم خدمات تسمية الشركات بربحية عالية.",
    cautionNote:
      "افحص كل دومين في archive.org (Wayback Machine) قبل شرائه للتأكد أنه لم يُستخدم في سبام أو محتوى مخالف قد يضر بسمعته.",
  },
  {
    id: "n8n_make_yt_api",
    name: "n8n (ذاتي مجاني) / Make.com + YouTube Data API v3",
    url: "https://n8n.io",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "ربط قناة اليوتيوب بوكيل AI لجلب الأفكار، جدولة الرفع كمسودة، وتلخيص التعليقات والأداء تلقائياً",
    howItHelpsEarn:
      "يمكّنك من أتمتة قناتك التعليمية أو بيع خدمة «إنشاء وكيل AI لإدارة قناة يوتيوب» لأصحاب القنوات مقابل $50–$150 على مستقل وUpwork.",
    cautionNote:
      "خطة Make المجانية تمنح 1,000 عملية شهرياً؛ التزم برفع الفيديوهات كـ Private للمراجعة البشرية وتفعيل إفصاح المحتوى الاصطناعي عند اللزوم.",
  },
  {
    id: "google_mymaps_leaflet",
    name: "Google My Maps + Leaflet/OpenStreetMap (خرائط تفاعلية $0)",
    url: "https://www.google.com/maps/d/",
    toolCategory: "تنفيذ خدمات · $0",
    purpose: "تضمين خرائط مواقع الشركات وفروعها مجاناً داخل أي موقع ويب دون فواتير API مفاجئة",
    howItHelpsEarn:
      "تضيفها ضمن خدمة «إعداد حضور الشركات على جوجل ومواقعها» مع كود LocalBusiness Schema مقابل $30–$120 لكل شركة.",
    cautionNote:
      "تضمين Google Maps iframe أو My Maps مجاني 100%؛ أما استدعاءات JavaScript Maps API المكثفة فتتطلب تفعيل الفوترة، وللخرائط البرمجية المخصصة المجانية استخدم Leaflet.",
  },
  {
    id: "botfather_telegram_dev",
    name: "Telegram @BotFather + python-telegram-bot / n8n ($0)",
    url: "https://core.telegram.org/bots/tutorial",
    toolCategory: "برمجة وبنية تحتية · $0",
    purpose: "إنشاء بوتات تيليجرام الرسمية مجاناً وربطها بردود AI ذكية أو متاجر سلع أو بوابات اشتراكات VIP",
    howItHelpsEarn:
      "يؤهلك لتقديم خدمة «إنشاء بوت تيليجرام متكامل» للشركات والعيادات وأصحاب القنوات مقابل $35–$200 للبوت الواحد برأس مال $0.",
    cautionNote:
      "احفظ Bot Token في متغير بيئة (ENV) ولا ترفعه إلى GitHub العام أبداً؛ وابتعد عن بوتات الاحتيال التي تعد بأرباح مقابل الضغط على روابط أو تربية حسابات.",
  },
];
