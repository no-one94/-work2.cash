export interface SpecializationSubTrack {
  id: string;
  name: string;
  deliverables: string[];
  tools: string[];
  priceRange: string;
}

export interface DomainSpecialization {
  id: string;
  title: string;
  subtitle: string;
  ethicalNotice: string;
  services: Array<{
    name: string;
    priceRange: string;
    platforms: string;
    tools: string;
    steps: string[];
  }>;
  subTracks?: SpecializationSubTrack[];
  readyGigTitle: string;
  readyGigAd: string;
}

export interface ReadyScriptOrSchema {
  id: string;
  title: string;
  priceTag: string;
  summary: string;
  setupSteps: string[];
  language: "javascript" | "python" | "csv";
  filename: string;
  code: string;
}

export interface QuickMoneyMethod {
  id: string;
  title: string;
  potentialUsd: string;
  platforms: string;
  whatYouDo: string;
  proChecklist: string[];
  cautionNote: string;
}

export interface PlatformAiPrompt {
  id: string;
  categoryTitle: string;
  platforms: string;
  companionTools: string;
  steps: string[];
  promptTitle: string;
  promptText: string;
}

export const DOMAIN_SPECIALIZATIONS: DomainSpecialization[] = [
  {
    id: "psychology",
    title: "أخصائيو علم النفس والإرشاد الأسري/التربوي",
    subtitle: "تحويل المعرفة السلوكية إلى كتيبات تنظيم ذاتي تعليمية وتحليل استبيانات ومقاييس الأبحاث",
    ethicalNotice:
      "تنبيه مهني وأخلاقي صارم: لا يُنصح إطلاقاً بتقديم تشخيص طبي أو علاج نفسي سريري مدفوع عبر الإنترنت ما لم تكنِ حاصلاً على ترخيص رسمي لمزاولة المهنة في بلدكِ ووفق شروط المنصة. ركّز على المسارات التعليمية والبحثية والوقائية.",
    services: [
      {
        name: "حزم كتيبات وتدريبات التنظيم الذاتي وإدارة الوقت (غير علاجية)",
        priceRange: "$9 – $15 لكل حزمة PDF",
        platforms: "Payhip · Gumroad · خمسات",
        tools: "Canva · Google Docs · ملف PDF تفاعلي",
        steps: [
          "اختر مشكلة يومية محددة غير سريرية (مثل: التغلب على التسويف الدراسي، تخطيط العادات اليومية، أو تخفيف ضغوط العمل للآباء والأمهات).",
          "صمم كتيباً من 12–20 صفحة يحتوي على تمارين تأمل ذاتي، جداول متابعة أسبوعية، وأسئلة مراجعة تطبيقية.",
          "صدّر الملف بصيغة PDF واضحة واربعه على Payhip مع 3 صور معاينة تشرح محتوى التمارين.",
        ],
      },
      {
        name: "إعداد ومراجعة الاستبيانات والمقاييس البحثية وتحليلها إحصائياً",
        priceRange: "$20 – $45 لكل دراسة/استبيان",
        platforms: "مستقل · Upwork · مجموعات طلبة الماجستير والدكتوراه",
        tools: "Google Forms · Jamovi (مجاني 100%) · Excel",
        steps: [
          "راجع صياغة فقرات الاستبيان من حيث الوضوح وتدرج مقياس ليكرت (Likert Scale) وعدم التحيز في الأسئلة.",
          "أنشئ نموذج الجمع عبر Google Forms أو نظّف البيانات المصدّرة (CSV/Excel).",
          "استخدم برنامج Jamovi المجاني لاستخراج الإحصاءات الوصفية، معامل الثبات (Cronbach's Alpha)، والارتباطات، ثم سلّم تقريراً منظماً للباحث.",
        ],
      },
    ],
    readyGigTitle: "تصميم ومراجعة استبيانات الأبحاث وتحليل نتائجها إحصائياً عبر Jamovi",
    readyGigAd: `أساعد طلبة الدراسات العليا والباحثين في العلوم الإنسانية والتربوية على إعداد استبياناتهم البحثية وتدقيق صياغة المقاييس، ثم تحليل البيانات إحصائياً بدقة باستخدام Jamovi / Excel.

ماذا يشمل التسليم؟
- مراجعة وضوح الفقرات وتنسيقها في Google Forms.
- تنظيف البيانات وإخراج الإحصاءات الوصفية ومعاملات الثبات والارتباط.
- تقرير منظم بالنتائج والجداول جاهز للإدراج في مسودة البحث (دون تقديم استشارات سريرية أو تشخيص طبي).`,
  },
  {
    id: "arabic-teacher",
    title: "معلم اللغة العربية (تعليم + تدقيق + أوراق عمل)",
    subtitle: "3 مسارات فورية للاستفادة من العربية الفصحى: التدريس أونلاين، التدقيق اللغوي الاحترافي، وبيع الأنشطة",
    ethicalNotice:
      "ابدأ في منصات التعليم بسعر تنافسي ($8–$10/ساعة) لأول 5 طلاب لبناء التقييمات ثم ارفع السعر تدريجياً إلى $15–$20/ساعة.",
    services: [
      {
        name: "تدريس اللغة العربية لغير الناطقين بها (محادثة + قواعد + فصحى)",
        priceRange: "$8 – $20 / ساعة",
        platforms: "Preply · iTalki · Outschool",
        tools: "Zoom/Google Meet · ملفات PDF مجانية · كاميرا هاتف بإضاءة طبيعية",
        steps: [
          "سجّل فيديو تعريفياً من 60–90 ثانية بصوت واضح وإضاءة طبيعية ترحّب فيه بالطالب باللغتين العربية والإنجليزية.",
          "جهّز 3 خطط دروس تجريبية جاهزة PDF: (التعارف الأساسي، التحيات والحروف، وقراءة نص قصير).",
          "في نهاية الدرس التجريبي، اعرض على الطالب خطة أسبوعية واضحة من 4 حصص لتحويله إلى اشتراك متكرر.",
        ],
      },
      {
        name: "التدقيق اللغوي وتشكيل النصوص وتحسين الأسلوب",
        priceRange: "$5 – $10 لكل 1000 كلمة",
        platforms: "خمسات · مستقل · Fiverr",
        tools: "Word / Google Docs (ميزة تتبع التغييرات Track Changes) · قاموس المعاني almaany.com",
        steps: [
          "اطلب النص بصيغة Word أو Google Docs وفعّل وضع التتبع (Suggesting / Track Changes) حتى يرى العميل كل تصحيح بوضوح.",
          "تحقق من الأخطاء الإملائية (الهمزات، التاء المربوطة والهاء)، الترقيم، التشكيل الجزئي للالتباس، وسلاسة التراكيب.",
          "سلّم نسختين: نسخة بتتبع التعديلات + نسخة نظيفة جاهزة للنشر.",
        ],
      },
      {
        name: "أوراق عمل وبطاقات نطق رقمية للأطفال والمتعلمين",
        priceRange: "$7 – $15 لكل حزمة",
        platforms: "Payhip · Gumroad · Etsy",
        tools: "Canva · Inkscape · خطوط عربية مفتوحة المصدر",
        steps: [
          "صمم حزمة من 25 صفحة تدرّب على كتابة الحروف والحركات مع كلمات مصورة.",
          "تأكد من ترقيم الصفحات ووضوح الخط (مقاس مريح للطباعة A4).",
          "ارفق دليل استخدام مختصراً للأهل من صفحة واحدة داخل الملف.",
        ],
      },
    ],
    readyGigTitle: "تدقيق لغوي ونحوي احترافي للنصوص والمقالات مع تسليم نسخة تتبع التعديلات",
    readyGigAd: `أقدّم خدمة تدقيق لغوي وإملائي ونحوي دقيقة للمقالات والكتب والأبحاث والمحتوى التسويقي باللغة العربية الفصحى.

يشمل العمل:
- تصحيح الهمزات وعلامات الترقيم والتراكيب اللغوية مع الحفاظ على أسلوب الكاتب.
- ضبط الكلمات التي يلتبس معناها بالتشكيل الصحيح.
- تسليم ملفين: ملف يوضح التعديلات خطوة بخطوة (Track Changes) وملف نهائي نظيف جاهز للطباعة أو النشر.`,
  },
  {
    id: "engineering",
    title: "المهندسون (صناعي / مدني / معماري)",
    subtitle: "تحويل المهارات الهندسية والنماذج الحسابية والجدولة إلى خدمات مطلوبة بتسعير مرتفع",
    ethicalNotice:
      "تنبيه التزام ومسؤولية: الرسومات والتقارير المستقلة للعملاء خارج بلدكِ هي مسودات تخطيطية أو حصر كميات أولي؛ الختم الهندسي الإنشائي أو الاعتماد البلدي يظل مسؤولية المكتب المرخّص محلياً.",
    services: [
      {
        name: "هندسة صناعية: نماذج المخزون EOQ/ROP وتحليل الجودة KPIs وSOPs",
        priceRange: "$25 – $65 لكل نموذج أو لوحة",
        platforms: "Upwork · مستقل · خمسات · لينكدإن",
        tools: "Excel (=IFERROR) · Python · Google Sheets",
        steps: [
          "افصل بين خلايا المدخلات (أزرق) والمعادلات/النتائج (أخضر/رمادي) وأضف صفحة Read_Me توضح دلالة كل رقم.",
          "اربط حساب كمية الطلب الاقتصادي (EOQ) ونقطة إعادة الطلب (ROP) ومخزون الأمان بتنبيه تلقائي.",
          "قدّم عرضاً موحداً لأصحاب المتاجر الصغيرة والمصانع لتنظيم مخزونهم دون شراء برامج ERP باهظة.",
        ],
      },
      {
        name: "هندسة مدنية: حصر الكميات BOQ والجداول الزمنية والمسار الحرج",
        priceRange: "$35 – $100 لكل مشروع صغير/متوسط",
        platforms: "مستقل · Upwork · Fiverr",
        tools: "Excel · Primavera P6 / MS Project / Gantt Chart",
        steps: [
          "صمم جدول BOQ معياري (رقم البند | الوصف | الوحدة | الطول | العرض | الارتفاع | العدد | الإجمالي بالمعادلات).",
          "اربط المهام التتابعية (Predecessors) لتوضيح المسار الحرج (Critical Path) ونسب الإنجاز.",
          "سلّم ملف Excel مفتوح المعادلات مع نسخة PDF مرتبة للطباعة.",
        ],
      },
      {
        name: "هندسة معمارية: توزيع مساحات 2D، لوحات Moodboards، ونماذج 3D",
        priceRange: "$30 – $60 لكل فراغ أو شقة",
        platforms: "Behance · مستقل · Fiverr · Payhip (لقوالب التوزيع)",
        tools: "AutoCAD / SketchUp / Blender (مجاني) · Canva للـ Moodboard",
        steps: [
          "قدّم 2–3 بدائل توزيع أثاث (2D Space Planning) لمساحة محددة تراعي مسارات الحركة والإضاءة.",
          "أرفق لوحة مواد وألوان (Moodboard) بمقترحات عملية متوفرة في السوق.",
          "سلّم صوراً مبدئية (Renders) واضحة تساعد العميل على التخيل قبل التنفيذ.",
        ],
      },
    ],
    subTracks: [
      {
        id: "eng-ind",
        name: "الهندسة الصناعية",
        deliverables: [
          "نماذج EOQ & ROP للمخزون",
          "مخططات ضبط الجودة (Pareto & Cpk)",
          "نموذج القرار بالاحتمالات (EMV)",
          "خرائط تدفق القيمة VSM وإجراءات SOPs",
          "لوحات مؤشرات الأداء KPI Dashboards",
        ],
        tools: ["Excel / Google Sheets", "Python", "Draw.io (لخرائط VSM)"],
        priceRange: "$25 – $65",
      },
      {
        id: "eng-civ",
        name: "الهندسة المدنية",
        deliverables: [
          "جداول حصر الكميات والمواصفات BOQ",
          "الجداول الزمنية وتحديد المسار الحرج CPM",
          "تقارير متابعة نسب الإنجاز الميداني",
        ],
        tools: ["Excel المتقدم", "Primavera P6", "MS Project / Gantt"],
        priceRange: "$35 – $100",
      },
      {
        id: "eng-arc",
        name: "الهندسة المعمارية",
        deliverables: [
          "مخططات توزيع المساحات 2D Space Planning",
          "نماذج 3D ولقطات رندر مبدئية",
          "لوحات الإلهام والمواد Moodboards",
        ],
        tools: ["SketchUp / Blender", "AutoCAD", "Canva / Photopea"],
        priceRange: "$30 – $60",
      },
    ],
    readyGigTitle: "إعداد نموذج Excel ذكي لحساب المخزون (EOQ & ROP) ولوحة KPIs للمتاجر والمصانع",
    readyGigAd: `هل تعاني من نفاد الأصناف فجأة أو تكدّس رأس المال في مخزون بطيء الحركة؟

أبني لك نموذج متابعة مخزون ومبيعات مخصصاً في Excel / Google Sheets يحسب تلقائياً:
- كمية الطلب الاقتصادي المثالية (EOQ) لتقليل تكاليف التخزين والطلب.
- نقطة إعادة الطلب (ROP) مع تنبيه لوني فوري عند الحاجة للشراء.
- صفحة إرشادات Read_Me وفصل كامل بين خلايا المدخلات والنتائج المحمية من الخطأ.`,
  },
  {
    id: "graphic-design",
    title: "مصممو الجرافيك والهوية",
    subtitle: "رفع قيمة الساعة عبر التسليم الجاهز للطباعة وعروض Pitch Decks وحزم القوالب",
    ethicalNotice:
      "تأكدي دائماً من استخدام خطوط مفتوحة المصدر (Google Fonts) أو مرخّصة تجارياً عند تسليم ملفات العملاء وتجنبي أصول الذكاء الاصطناعي التي لا تمنح حقوقاً تجارية واضحة في الخطط المجانية.",
    services: [
      {
        name: "عروض تقديمية واستثمارية احترافية (Pitch Decks & Business Slides)",
        priceRange: "$20 – $50 لكل عرض (10–20 شريحة)",
        platforms: "مستقل · Upwork · خمسات",
        tools: "Canva · PowerPoint · Google Slides · Inkscape",
        steps: [
          "حول النصوص المزدحمة إلى نقاط مختصرة مع رسوم بيانية وأيقونات متناسقة.",
          "حافظ على هوامش موحدة (Grid) ولون أساسي واحد مع لون إبراز ثانوي.",
          "سلّم العرض بصيغتين: ملف قابل للتعديل + نسخة PDF ثابتة الخطوط.",
        ],
      },
      {
        name: "تجهيز ملفات الطباعة الاحترافية (Print-Ready PDF) وحقائب الهوية",
        priceRange: "$20 – $45",
        platforms: "خمسات · Fiverr · مستقل",
        tools: "Photopea · Inkscape · GIMP",
        steps: [
          "اضبط مساحة العمل بنظام ألوان الطباعة (CMYK) ودقة 300 DPI.",
          "أضف هامش القص (Bleed 3mm) من كل جهة لتجنب قص الحروف في المطبعة.",
          "حوّل النصوص إلى مسارات (Outlines) أو ادمج الخطوط داخل ملف الـ PDF النهائي.",
        ],
      },
    ],
    readyGigTitle: "تصميم عرض تقديمي احترافي (15 شريحة) + تهيئة ملف PDF جاهز للطباعة بهامش قص 3mm",
    readyGigAd: `أحول أفكارك أو ملفك النصي إلى عرض تقديمي مرتب ومقنع جاهز للاجتماعات أو المستثمرين (Google Slides / PowerPoint / Canva).

مع التزام كامل بالمعايير الاحترافية:
- تنسيق بصري موحد يبرز الأرقام والرسائل الأساسية.
- توفير نسخة جاهزة للطباعة أو المشاركة السريعة بدقة عالية.
- تسليم خلال 24–48 ساعة مع جولة تعديلات مجانية.`,
  },
  {
    id: "programming",
    title: "المبرمجون ومصممو الويب والتطبيقات",
    subtitle: "حلول سريعة مطلوبة فوراً: إصلاح التجاوب، ربط Forms/Sheets/WhatsApp، وإزالة الأخطاء",
    ethicalNotice:
      "اختبري أي تعديل برمجي محلياً واطلبي من العميل نسخة احتياطية قبل النشر؛ واحذري من تضمين أي مفاتيح API خاصة في كود الواجهة الأمامية.",
    services: [
      {
        name: "إصلاح مشاكل التجاوب على الجوال (Mobile Responsive Fixes)",
        priceRange: "$15 – $40 لكل صفحة",
        platforms: "Fiverr · خمسات · Upwork",
        tools: "Chrome DevTools (F12) · CSS / Tailwind · Git",
        steps: [
          "افتحي الموقع واضغطي F12 ثم فعّلي وضع الهاتف (375px و 390px) لاكتشاف التمدد الأفقي أو النصوص المتداخلة.",
          "اكتبي قائمة سريعة بالمشاكل وأرسلي لقطة شاشة «قبل» في عرضكِ للعميل.",
          "سلّمي التعديل نظيفاً مع اختبار 3 مقاسات شاشات مختلفة.",
        ],
      },
      {
        name: "ربط النماذج والصفحات مع Google Sheets والواتساب وGoogle Apps Script",
        priceRange: "$25 – $65 لكل تكامل",
        platforms: "مستقل · Upwork · خمسات",
        tools: "Google Apps Script · Webhooks · HTML/JS",
        steps: [
          "استقبلي بيانات النموذج وسجليها تلقائياً في جدول Google Sheets مع الطابع الزمني.",
          "أرسلي إشعاراً بالبريد الإلكتروني أو رابط رسالة واتساب منسقة فور تغير الحالة أو وصول طلب جديد.",
          "اختبري سيناريوهين: طلب ناجح وإدخال ناقص للتأكد من عدم تكرار الإرسال.",
        ],
      },
    ],
    readyGigTitle: "إصلاح تجاوب موقعك على الجوال + ربط نماذج التواصل بـ Google Sheets وتنبيهات البريد",
    readyGigAd: `هل يظهر موقعك بشكل مشوش على شاشات الهاتف، أو تضيع رسائل عملائك دون أرشفة منظمة؟

أقدّم لك حلاً عملياً وسريعاً يشمل:
- فحص وإصلاح أخطاء العرض والتجاوب على مختلف مقاسات الهواتف.
- ربط نموذج الموقع مباشرة بـ Google Sheets مع إشعار فوري بالبريد أو زر واتساب منسق.
- تسليم الكود نظيفاً ومُختبراً مع شرح مبسط للاستخدام.`,
  },
];

export const READY_AUTOMATION_AND_ASSETS: ReadyScriptOrSchema[] = [
  {
    id: "gas_auto_email",
    title: "سكربت Google Apps Script #1: إرسال بريد تلقائي عند تحديث حالة الطلب (بدون تكرار)",
    priceTag: "قيمة الخدمة: $25 – $60",
    summary:
      "عندما تغيّر حالة الطلب في العمود الخامس (E) من جدول Orders إلى «Paid»، يرسل السكربت رسالة ترحيب تلقائية لمرة واحدة فقط ويسجل التاريخ والوقت.",
    setupSteps: [
      "أنشئي Google Sheet وسمّي الورقة الأولى Orders (تماماً بنفس الحروف).",
      "اجعلي الأعمدة من A إلى G كالتالي: Order_ID | Client_Name | Client_Email | Amount | Status | Email_Sent | Sent_Timestamp.",
      "من القائمة العلوية: Extensions ثم Apps Script، الصقي الكود واحفظيه.",
      "هام جداً: لتفعيل الإرسال التلقائي دون قيود صلاحيات، افتحي Triggers (أيقونة الساعة) وأنشئي Installable Trigger للدالة sendStatusUpdateEmail عند حدث From spreadsheet -> On edit.",
    ],
    language: "javascript",
    filename: "orders_auto_email.gs",
    code: `function sendStatusUpdateEmail(e) {
  const sheet = e.source.getActiveSheet();
  const range = e.range;

  // تأكد من أن التعديل في ورقة "Orders" وفي العمود الخامس (E: Status)
  if (sheet.getName() !== "Orders" || range.getColumn() !== 5 || range.getRow() === 1) {
    return;
  }

  const row = range.getRow();
  const newStatus = range.getValue().toString().trim();

  // قراءة بيانات الصف: Order_ID(A), Name(B), Email(C), Amount(D), Status(E), Sent(F), Timestamp(G)
  const orderId = sheet.getRange(row, 1).getValue();
  const clientName = sheet.getRange(row, 2).getValue();
  const clientEmail = sheet.getRange(row, 3).getValue();
  const alreadySent = sheet.getRange(row, 6).getValue(); // العمود F (Email_Sent)

  // إرسال البريد فقط إذا أصبحت الحالة "Paid" ولم يتم الإرسال مسبقاً
  if (newStatus === "Paid" && alreadySent !== "Yes" && clientEmail) {
    const subject = "تأكيد استلام الدفع للطلب رقم #" + orderId;
    const body =
      "مرحباً " + clientName + ",\\n\\n" +
      "نشكرك على التعامل معنا. تم تأكيد استلام الدفع الخاص بطلبك رقم (" + orderId + ") بنجاح.\\n" +
      "سيبدأ العمل على طلبك وسنتواصل معك عند التحديث القادم.\\n\\n" +
      "مع خالص التحية،\\nفريق العمل";

    MailApp.sendEmail(clientEmail, subject, body);

    // تحديث عمود حالة الإرسال والتاريخ لمنع تكرار الإرسال
    sheet.getRange(row, 6).setValue("Yes");
    sheet.getRange(row, 7).setValue(new Date());
  }
}`,
  },
  {
    id: "gas_sales_summary",
    title: "سكربت Google Apps Script #2: قائمة مخصصة «أدوات الإدارة» وتقرير ملخص المبيعات التلقائي",
    priceTag: "قيمة الخدمة: $30 – $75",
    summary:
      "يضيف زر قائمة مخصصاً في أعلى Google Sheets يقوم بجمع المبيعات (Paid / Pending / Completed) وتوليد أو تحديث ورقة Summary تلقائياً بضغطة واحدة.",
    setupSteps: [
      "أضيفي الكود في نفس مشروع Apps Script أو في مشروع جديد داخل جدول يحتوي على ورقة Orders.",
      "احفظي الملف وأعيدي تحميل صفحة Google Sheets لتظهر قائمة «أدوات الإدارة» في الشريط العلوي.",
      "اضغطي «أدوات الإدارة» ثم «تحديث ملخص المبيعات» لإنشاء ورقة Summary وتعبئتها فورياً.",
    ],
    language: "javascript",
    filename: "sales_summary_menu.gs",
    code: `function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('أدوات الإدارة')
    .addItem('تحديث ملخص المبيعات', 'updateSalesSummary')
    .addToUi();
}

function updateSalesSummary() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ordersSheet = ss.getSheetByName("Orders");
  if (!ordersSheet) {
    SpreadsheetApp.getUi().alert("لم يتم العثور على ورقة Orders");
    return;
  }

  let summarySheet = ss.getSheetByName("Summary");
  if (!summarySheet) {
    summarySheet = ss.insertSheet("Summary");
  }

  const data = ordersSheet.getDataRange().getValues();
  let totalPaid = 0, totalPending = 0, countCompleted = 0;

  // البدء من الصف الثاني (index 1) لتخطي العناوين
  for (let i = 1; i < data.length; i++) {
    const amount = Number(data[i][3]) || 0; // العمود D: Amount
    const status = (data[i][4] || "").toString().trim(); // العمود E: Status

    if (status === "Paid") totalPaid += amount;
    else if (status === "Pending") totalPending += amount;
    else if (status === "Completed") countCompleted++;
  }

  summarySheet.clear();
  summarySheet.getRange("A1:B4").setValues([
    ["البند", "القيمة"],
    ["إجمالي المدفوع (Paid)", totalPaid],
    ["إجمالي المعلق (Pending)", totalPending],
    ["عدد الطلبات المكتملة", countCompleted]
  ]);

  summarySheet.getRange("A1:B1").setFontWeight("bold").setBackground("#e0f2fe");
  SpreadsheetApp.getUi().alert("تم تحديث ملخص المبيعات بنجاح!");
}`,
  },
  {
    id: "python_eoq_rop",
    title: "نموذج Python حساب المخزون الهندسي (EOQ & ROP) مع تنبيه إعادة الطلب",
    priceTag: "قيمة الخدمة: $25 – $60",
    summary:
      "كود Python نظيف وجاهز للتسليم يحسب كمية الطلب الاقتصادي (EOQ)، نقطة إعادة الطلب (ROP)، عدد الطلبات السنوي، ويطلق حالة تنبيه للمستودع.",
    setupSteps: [
      "اجمعي من العميل 6 أرقام بسيطة: الطلب السنوي، تكلفة أمر الشراء، تكلفة تخزين الوحدة، متوسط السحب اليومي، مدة التوريد بالأيام، ومخزون الأمان.",
      "اختبري الأرقام أولاً من حاسبة المخزون التفاعلية هنا داخل التطبيق أو شغّلي ملف .py محلياً.",
      "سلّمي العميل الملف مع جدول Excel المرافق وأوضحي له دلالة أرقام EOQ وROP.",
    ],
    language: "python",
    filename: "inventory_eoq_rop.py",
    code: `import math


def calculate_inventory_metrics(
    annual_demand: float,
    order_cost: float,
    holding_cost: float,
    daily_demand: float,
    lead_time_days: int,
    safety_stock: float,
) -> dict:
    """حساب كمية الطلب الاقتصادي EOQ ونقطة إعادة الطلب ROP."""
    if holding_cost <= 0 or annual_demand <= 0 or order_cost <= 0:
        raise ValueError("يجب أن تكون قيم الطلب والتكاليف أكبر من الصفر.")

    eoq = math.sqrt((2 * annual_demand * order_cost) / holding_cost)
    rop = (daily_demand * lead_time_days) + safety_stock
    orders_per_year = annual_demand / eoq

    return {
        "EOQ (كمية الطلب الاقتصادي)": round(eoq, 2),
        "ROP (نقطة إعادة الطلب)": round(rop, 2),
        "عدد أوامر الشراء سنوياً": round(orders_per_year, 1),
        "حالة التنبيه": f"اطلب دفعة جديدة فور وصول المخزون إلى {round(rop, 0)} وحدة",
    }


if __name__ == "__main__":
    # تجربة نموذجية لمنتج يُستهلك بمعدل 5000 وحدة/سنة
    metrics = calculate_inventory_metrics(
        annual_demand=5000,
        order_cost=50,
        holding_cost=2.5,
        daily_demand=14,
        lead_time_days=5,
        safety_stock=30,
    )
    for k, v in metrics.items():
        print(f"{k}: {v}")`,
  },
];

export const QUESTION_BANK_COLUMNS = [
  "ID",
  "Topic",
  "Difficulty",
  "Question",
  "Option_A",
  "Option_B",
  "Option_C",
  "Correct_Answer",
  "Explanation",
] as const;

export const SAMPLE_QUESTION_BANK_ROWS = [
  {
    ID: "Q01",
    Topic: "أساسيات بايثون",
    Difficulty: "سهل",
    Question: "ما هي الدالة المستخدمة لحساب عدد العناصر في قائمة (List)؟",
    Option_A: "count()",
    Option_B: "len()",
    Option_C: "size()",
    Correct_Answer: "Option_B",
    Explanation: "الدالة المدمجة len() ترجع طول أي كائن قابل للعد مثل القوائم والنصوص.",
  },
  {
    ID: "Q02",
    Topic: "العمل الحر",
    Difficulty: "متوسط",
    Question: "ما هو أهم عنصر يجب توضيحه قبل بدء أي مشروع مع عميل؟",
    Option_A: "لون الموقع المفضل",
    Option_B: "عدد سنوات الخبرة",
    Option_C: "نطاق العمل وحدود التعديلات",
    Correct_Answer: "Option_C",
    Explanation: "تحديد النطاق وحدود التعديلات يحمي الطرفين من العمل الإضافي غير المدفوع.",
  },
  {
    ID: "Q03",
    Topic: "Excel",
    Difficulty: "سهل",
    Question: "أي دالة تُستخدم لمنع ظهور خطأ القسمة #DIV/0! في الجداول؟",
    Option_A: "IFERROR()",
    Option_B: "VLOOKUP()",
    Option_C: "TRIM()",
    Correct_Answer: "Option_A",
    Explanation: "تغلف دالة IFERROR المعادلة وتُرجع قيمة بديلة آمنة مثل 0 عند حدوث خطأ.",
  },
];

export const QUICK_WEEKLY_METHODS: QuickMoneyMethod[] = [
  {
    id: "qm_testing",
    title: "1. اختبار المواقع والتطبيقات وتجربة المستخدم (UX Testing & QA)",
    potentialUsd: "$10 لكل جلسة قصيرة (15–20 دقيقة)",
    platforms: "UserTesting · Trymata · TestingTime · UserCrowd · uTest",
    whatYouDo:
      "تسجيل شاشة وصوت قصير أثناء استخدام موقع أو تطبيق جديد وتدوين مواطن الارتباك أو الأخطاء البرمجية (Bugs) بوضوح.",
    proChecklist: [
      "تحقق من الميكروفون وهدوء الغرفة قبل كل جلسة.",
      "فكّر بصوت عالٍ: ماذا تتوقع أن يحدث قبل الضغط على كل زر؟",
      "قسّم ملاحظاتك دائماً إلى: (أخطاء تقنية · نقاط ارتباك · اقتراحات تحسين).",
    ],
    cautionNote: "يتطلب غالباً إنجليزية واضحة للجلسات الصوتية وموافقة سريعة على أسئلة التأهيل.",
  },
  {
    id: "qm_data_entry",
    title: "2. تفريغ الصوتيات، تحويل الجداول إلى تقارير KPIs، وإدخال البيانات",
    potentialUsd: "$15 – $50 لكل مهمة أو ملف",
    platforms: "خمسات · مستقل · Upwork · Fiverr · Rev · TranscribeMe",
    whatYouDo:
      "تنظيف ملفات البيانات الفوضوية وتحويلها إلى لوحة متابعة جاهزة بمعادلات TRIM وIFERROR وSUMIFS ورسوم بيانية، أو تفريغ الصوتيات بدقة.",
    proChecklist: [
      "للجداول والتقارير: خذ نسخة احتياطية (Raw_Backup) ثم طبّق TRIM وRemove Duplicates وSUMIFS وIFERROR لاستخراج تقرير PDF/Sheet مرتب.",
      "لتفريغ الصوت: قسّم الفقرات مع الترقيم وضع علامة [غير واضح] عند أي مقطع غير مسموع بدلاً من التخمين.",
      "تحقق من الأرقام والتواريخ والأسماء بـ Ctrl+F قبل التسليم النهائي.",
    ],
    cautionNote: "الأدوات لا تدفع بذاتها؛ أنت تبيع النتيجة النظيفة والأرقام الدقيقة التي تساعد صاحب العمل على اتخاذ القرار.",
  },
  {
    id: "qm_social_dm",
    title: "3. مساعدة حسابات التواصل الاجتماعي والرد على الرسائل (DM Support)",
    potentialUsd: "$50 – $100 أسبوعياً / شهرياً لحسابات صغيرة",
    platforms: "حسابات المتاجر والعيادات المحلية · مستقل · خمسات",
    whatYouDo:
      "جدولة 3–5 منشورات أسبوعياً، الرد على الأسئلة الشائعة بنماذج موحدة محترفة، وتجميع استفسارات الطلبات الجادة في جدول للمالك.",
    proChecklist: [
      "اطلب ملف الأسئلة الشائعة (الأسعار، التوصيل، ساعات العمل) قبل البدء.",
      "لا تعد بالخصومات أو سياسات الاسترجاع إلا وفق قواعد مكتوبة من صاحب النشاط.",
      "استخدم بنية رد ثابتة: (ترحيب دافئ · إجابة مختصرة واضحة · خطوة تالية واضحة).",
    ],
    cautionNote: "تأكد من الصلاحيات المحدودة لإدارة الرسائل وعدم مشاركة كلمات المرور الشخصية.",
  },
  {
    id: "qm_micro_products",
    title: "4. المنتجات الرقمية وحزم الموجهات (Prompt Packs) والطباعة عند الطلب (POD)",
    potentialUsd: "$5 – $19 للوحدة (تراكمي بمجرد الرفع)",
    platforms: "Payhip · Gumroad · Etsy · Redbubble · TeePublic · Zazzle · Society6",
    whatYouDo:
      "بيع حزم موجهات (Prompt Packs & Workflows) مجربة في PDF/Markdown/Notion، أو قوالب 1080x1350، أو تصاميم PNG شفافة 4500x5400px.",
    proChecklist: [
      "لحزم الموجهات (Prompt Packs): اختبر كل موجه على أمثلة حقيقية وحدد المدخلات والشروط والمخرج لمنع الحشو.",
      "لتصاميم الطباعة POD: صدّر PNG بخلفية شفافة مقاس 4500x5400 بكسل ودقة 300 DPI دون أي علامات تجارية محمية.",
      "لقوالب السوشيال ميديا: اعتمد مقاس 1080x1350 واضح القراءة على شاشة الهاتف مع 15 وسماً دقيقاً عند النشر.",
    ],
    cautionNote: "اختبر جودة المنتج أو الموجه عملياً قبل رفعه، وتجنب الشعارات والرموز المحمية بحقوق النشر.",
  },
  {
    id: "qm_va_community",
    title: "5. المساعد الافتراضي (VA)، إدارة المجتمعات، والترجمة التقنية (JSON/PO)",
    potentialUsd: "$25 – $120 حسب المهمة أو الاشتراك الشهري",
    platforms: "Upwork · Contra · مستقل · Smartcat · مجتمعات الدورات وDiscord",
    whatYouDo:
      "تنظيم المواعيد والبريد، إدارة غرف طلاب الدورات الرقمية، أو تعريب ملفات JSON/Strings للتطبيقات دون كسر المتغيرات البرمجية.",
    proChecklist: [
      "في الترجمة التقنية (Localization): احتفظ حرفياً بمتغيرات مثل {name} و%s و<a> دون ترجمتها أو مسحها.",
      "في إدارة المجتمعات ($60–$120/شهر): جهّز قواعد الترحيب، أرشف الأسئلة المتكررة، وأزل السبام فورياً.",
      "التزم بموعد تقرير أسبوعي قصير من 4 نقاط يثبت قيمتك للمالك.",
    ],
    cautionNote: "اختبر ملف JSON بعد التعريب في مدقق بنية للتأكد من سلامة الأقواس والفواصل.",
  },
];

export const ANTI_TUTORIAL_5_STEPS = [
  {
    id: "mvs_1",
    stepNumber: 1,
    title: "اختيار مخرج واحد محدد بوضوح (النتيجة قبل الأداة)",
    description:
      "توقف عن قول «أريد تعلم التصميم أو بايثون عموماً»، وحدد مخرجاً واحداً يشتريه الناس: «تجهيز 10 بوستات لمتجر»، أو «ربط نموذج Google بواتساب».",
  },
  {
    id: "mvs_2",
    stepNumber: 2,
    title: "تحديد 3–4 وحدات صغرى فقط لازمة للتسليم",
    description:
      "بدلاً من دورة 40 ساعة، خذ فقط الأجزاء التي ينتج عنها المخرج (مثلاً في التصميم: المقاسات + التسلسل البصري + التصدير للويب/الطباعة).",
  },
  {
    id: "mvs_3",
    stepNumber: 3,
    title: "تطبيق قاعدة 30% تعلّم / 70% إنتاج عملي",
    description:
      "مقابل كل 30 دقيقة قراءة أو شرح، اقضِ 70 دقيقة في بناء عينة حقيقية على جهازك بيدك فوراً.",
  },
  {
    id: "mvs_4",
    stepNumber: 4,
    title: "سبرينت الـ 7 أيام: أسبوع واحد = مهارة واحدة + عينتان حقيقيتان",
    description:
      "الأيام 1–2 تأسيس وتشغيل سريع · الأيام 3–4 أول عينة تدريبية · الأيام 5–6 عينة ثانية ببيانات واقعية · اليوم 7 توثيق ونشر عرض الخدمة.",
  },
  {
    id: "mvs_5",
    stepNumber: 5,
    title: "الانتقال المباشر للسوق والنشر خلال 48 ساعة",
    description:
      "انشر أول خدمة أو نموذج فعلي فور انتهاء السبرينت وتعلّم الاحتياج الإضافي فقط عند طلبه من عميل حقيقي.",
  },
];

export const LAUNCH_48_HOURS_CHECKLIST = [
  {
    id: "l48_1",
    hour: "الساعة 1 – 6",
    task: "اختر تخصصاً واحداً فقط وأنشئ 2–3 عينات حقيقية (ملف Excel، تقرير تدقيق موقع، 3 صفحات PDF، أو رابط صفحة هبوط).",
  },
  {
    id: "l48_2",
    hour: "الساعة 7 – 16",
    task: "جهّز حساباً نظيفاً في منصتين موثوقتين (مثل خمسات/مستقل + Payhip/Preply) مع إتمام بنود جاهزية الحساب الـ 4.",
  },
  {
    id: "l48_3",
    hour: "الساعة 17 – 32",
    task: "انشر عرض خدمة واضح السعر والنطاق + أرسل 5 عروض مخصصة لمشاريع مصغرة حديثة دون نسخ ولصق آلي.",
  },
  {
    id: "l48_4",
    hour: "الساعة 33 – 48",
    task: "شارك عينتك مع 10 معارف أو أنشطة محلية تحتاج الخدمة فعلاً برسالة مختصرة تحدد الفائدة والسعر ومدة التسليم.",
  },
];

export const PROFILE_READINESS_ITEMS = [
  "صورة شخصية حقيقية واضحة وبسيطة بخلفية هادئة.",
  "نبذة من 3 أسطر تركز على «ما المشكلة التي أحلّها للعميل؟» وليس السيرة المدرسية.",
  "عرض من 2 إلى 3 عينات حقيقية من عملك مع شرح مختصر للخطوات والأداة المستخدمة.",
  "التأكد من جاهزية طريقة الدفع والسحب (PayPal / Wise / Payoneer / حساب بنكي) وتطابق الاسم مع الهوية.",
];

export const PLATFORM_AI_PROMPTS_6: PlatformAiPrompt[] = [
  {
    id: "prompt_ai_eval",
    categoryTitle: "1. منصات المهام وتدريب الذكاء الاصطناعي",
    platforms: "Mindrift · Toloka · Clickworker · Outlier",
    companionTools: "معجم المعاني (almaany.com) والمراجعة اليدوية",
    steps: [
      "أنشئي الحساب وأكملي البيانات اللغوية والمهارية واختبارات التأهيل بدقة.",
      "اقرئي قواعد التقييم (Guidelines) كاملة قبل اختيار أي إجابة أو كتابة ملاحظة.",
      "تحققي من الدقة الواقعية، الالتزام بالتعليمات، وسلامة اللغة قبل الإرسال.",
    ],
    promptTitle: "برومبت مساعد للمقارنة والتحقق في 4 نقاط",
    promptText:
      "لدي إجابتان لنفس السؤال، والقاعدة الأساسية المطلوبة هي: [اكتبي الشرط الأساسي من التعليمات].\nالإجابة الأولى: [الصقي الإجابة A]\nالإجابة الثانية: [الصقي الإجابة B]\nلخّص الفروق العملية بين الإجابتين في 4 نقاط قصيرة (الدقة، الالتزام بالتعليمات، الوضوح اللغوي، والاختصار) دون حشو، لأعتمد تقييمي النهائي بعد المراجعة اليدوية.",
  },
  {
    id: "prompt_ux_audit",
    categoryTitle: "2. منصات اختبار تجربة المستخدم والدراسات",
    platforms: "UserTesting · Trymata · UserCrowd · Prolific",
    companionTools: "أدوات المطور (F12) · Google PageSpeed Insights",
    steps: [
      "حدّثي ملفك التعريفي وأجيبي عن أسئلة الفرز (Screeners) بوضوح وصدق.",
      "أثناء اختبار موقع/تطبيق: تحدثي بصوت واضح مع شرح خطواتك وتوقعاتك وأي خلل يظهر.",
      "في الدراسات والاستبيانات: التزمي بالتعليمات والوقت المحدد وأجيبي بتركيز حتى الإرسال.",
    ],
    promptTitle: "برومبت ترتيب ملاحظات التجربة إلى 3 قوائم",
    promptText:
      "رتّب ملاحظاتي الخام من تجربة استخدام موقع/تطبيق إلى 3 قوائم واضحة:\n1) أخطاء تقنية أو أزرار/روابط لا تعمل.\n2) نقاط ارتباك في الواجهة أو النصوص أو الخطوات.\n3) مقترحات تحسين مختصرة.\nالملاحظات: [الصقي ملاحظاتك]",
  },
  {
    id: "prompt_python_web",
    categoryTitle: "3. منصات الخدمات المصغرة والمشاريع الحرة",
    platforms: "خمسات · مستقل · Fiverr · Upwork",
    companionTools: "Python · Google Sheets · Photopea · DeepWiki",
    steps: [
      "حددي خدمة بمخرج واضح (تنظيف CSV/Excel، سكربت Python، أتمتة Sheets، أو تدقيق صفحة).",
      "التزمي بالحدود والمدة المتفق عليها مع العميل ونفّذي العمل في ملفات مرتبة.",
      "اختبري النتيجة فعلياً قبل التسليم وأرفقي ملخصاً قصيراً لطريقة التشغيل أو الفتح.",
    ],
    promptTitle: "برومبت بناء سكربت أو أداة قابلة للتشغيل والاختبار",
    promptText:
      "اكتب لي كود/سكربت [Python أو Google Apps Script أو HTML/CSS/JS] نظيفاً ومعلّقاً بوضوح ينفّذ: [اكتبي المهمة بدقة، مثل: تنظيف عمود الأسعار وإزالة الصفوف المكررة وحساب المجموع في ملف جديد]، مع إضافة اختبار عملي للتحقق من النتائج.",
  },
  {
    id: "prompt_digital_calc",
    categoryTitle: "4. منصات المنتجات الرقمية والقوالب وحزم الموجهات",
    platforms: "Payhip · Gumroad · Etsy · Podia",
    companionTools: "GitHub Pages / Cloudflare Pages · Photopea",
    steps: [
      "جهّزي منتجاً مكتملاً (صفحة HTML، حاسبة Excel، حزمة Prompt Pack، أو دليل منظم) مع README.",
      "ارفعي الملف مع صور معاينة واضحة وسعر محدد ووصف يشرح فائدة المنتج للمشتري.",
      "افحصي رابط المنتج وتجربة التحميل بعد الشراء للتأكد من سلاستها.",
    ],
    promptTitle: "برومبت بناء صفحة أداة ويب أو حاسبة في ملف واحد",
    promptText:
      "أنشئ لي ملف صفحة ويب متكاملة (HTML + CSS + JS في ملف واحد) لـ [اكتبي فكرة القالب أو الحاسبة، مثل: حاسبة تكاليف ونقطة تعادل لمشروع صغير] بتصميم نظيف متجاوب للهاتف والكمبيوتر وحقول إدخال واضحة ونتائج فورية.",
  },
  {
    id: "prompt_data_transcribe",
    categoryTitle: "5. مهام التفريغ الصوتي وتنسيق الجداول وكتابة الأوصاف",
    platforms: "خمسات · مستقل · Fiverr · Upwork",
    companionTools: "Google Sheets / Excel (TRIM, IFERROR, SUMIFS)",
    steps: [
      "للجداول: احتفظي بنسخة خام، طبّقي TRIM وRemove Duplicates وراجعي القيم الفارغة.",
      "لتفريغ الصوت: استمعي بوضوح وضعي علامة [غير واضح] عند أي مقطع غير مسموع بدل التخمين.",
      "للأوصاف: رتّبي المزايا والمواصفات بوضوح واختصار مع الحفاظ التام على الأرقام.",
    ],
    promptTitle: "برومبت صياغة وصف منتج/خدمة من نقاط خام",
    promptText:
      "رتّب وصغ النقاط الخام التالية في وصف منتج/خدمة منظم ومباشر باللغة [العربية / الإنجليزية]، يتضمن: نبذة مختصرة، أبرز المزايا في نقاط، وما الذي يحصل عليه العميل بالتحديد، مع الحفاظ على جميع الأرقام والتفاصيل كما هي دون إضافة معلومات من عندك:\n[الصقي النقاط الخام هنا]",
  },
  {
    id: "prompt_social_carousel",
    categoryTitle: "6. تصميم قوالب المنشورات والعروض التقديمية",
    platforms: "Payhip · Gumroad · خمسات · Fiverr",
    companionTools: "Photopea (photopea.com) · Inkscape (inkscape.org)",
    steps: [
      "اختاري مقاساً مناسباً للهدف (مثل 1080x1350 لمنشورات السوشيال ميديا أو شرائح عرض واضحة).",
      "نسّقي الألوان والخطوط لتبقى النصوص سهلة القراءة على شاشة الهاتف مع هوامش مريحة.",
      "صدّري الملفات بصيغة PNG / JPG / PDF وتأكدي من خلوها من الأخطاء الإملائية.",
    ],
    promptTitle: "برومبت توليد نصوص قصيرة لمنشورات السوشيال أو الشرائح",
    promptText:
      "اكتب لي نصوصاً قصيرة ومرتبة لـ [عدد] منشورات أو شرائح حول موضوع: [اكتبي الموضوع].\nلكل منشور/شريحة أعطني: عنواناً قصيراً (حتى 6 كلمات)، ونصاً أساسياً مختصراً (سطرين أو ثلاث نقاط قصيرة)، ودعوة واضحة للخطوة التالية.",
  },
];

export const FOUR_LEARNING_TRACKS_MINIMAL = [
  {
    track: "مسار التصميم ومنتجات PDF (بدون برامج معقدة)",
    targetGoal: "إخراج 3 بطاقات + حزمة قوالب سوشيال ميديا أو كتيب PDF من 12 صفحة",
    day1to2: "تعلّم المقاسات الأساسية، اختيار خطين فقط، وقاعدة التباين الواضح في Photopea / Canva.",
    day3to5: "تنفيذ 3 تصاميم حقيقية لمتجر افتراضي وحفظها كقوالب قابلة للتعديل.",
    day6to7: "تغليف الملفات + صور معاينة، ورفعها في خمسات وPayhip.",
  },
  {
    track: "مسار الأتمتة وGoogle Sheets / Python",
    targetGoal: "ربط نموذج الطلبات بالبريد والتقارير + سكربت تنظيف CSV",
    day1to2: "تطبيق دالة IFERROR وTRIM وتجربة محرر Apps Script في جدول تجريبي.",
    day3to5: "تشغيل سكربت onEdit للإيميل التلقائي وسكربت الملخص، واختبار حالة Paid وPending.",
    day6to7: "تصوير فيديو 40 ثانية يشرح الأداة ونشر العرض على مستقل وخمسات.",
  },
  {
    track: "مسار تعليم العربية والتدقيق اللغوي",
    targetGoal: "ملف معلم متكامل + 3 دروس تجريبية PDF + عينة تدقيق قبل/بعد",
    day1to2: "كتابة خطة أول 3 دروس للمبتدئين وتسجيل فيديو تعريفي لمدة 70 ثانية.",
    day3to5: "تدقيق نص من 1000 كلمة باستخدام Track Changes وحفظ لقطة شاشة للتوضيح.",
    day6to7: "إكمال التسجيل في Preply / iTalki ونشر خدمة التدقيق على خمسات.",
  },
  {
    track: "مسار تدقيق المواقع والمحتوى والبيانات",
    targetGoal: "نموذج تقرير تدقيق من 5 صفحات + قاعدة بيانات منظفة بـ Excel",
    day1to2: "اختبار موقعين فعليين بـ PageSpeed Insights وF12 وتدوين العيوب.",
    day3to5: "تحويل الملاحظات إلى تقرير من 5 صفحات جاهز للإرسال.",
    day6to7: "تجهيز باقة تدقيق سريعة ($15–$25) والتواصل مع 10 متاجر محلية.",
  },
];

export interface SellableServicePack {
  id: string;
  order: number;
  title: string;
  platforms: string;
  priceRange: string;
  mechanism: string;
  skills: string;
  aiAndTools: string;
  copyableTemplate: string;
}

export const SELLABLE_SERVICE_PACKS_5: SellableServicePack[] = [
  {
    id: "pack_trackers",
    order: 1,
    title: "إعداد جداول ومخططات عمل ومشاريع منظمة (Project Trackers & Schedules)",
    platforms: "Fiverr · Upwork · مستقل · خمسات",
    priceRange: "$15 – $45 لكل جدول",
    mechanism:
      "استلام متطلبات مشروع أو خطة دراسة أو جدول مهام/طلبات، وبناء جدول منظم في Excel أو Google Sheets يتضمن المراحل، المسؤوليات، الحالات، المواعيد، ونسبة الإنجاز التلقائية.",
    skills: "تقسيم الأعمال إلى بنود قابلة للقياس وربط الحالات بالنسب والتواريخ بوضوح.",
    aiAndTools:
      "Google Sheets / Excel لبناء القوائم المنسدلة (Data Validation) ودوال COUNTIF وIFERROR، مع Gemini لصياغة أسماء المراحل والمهام والهيكل الأولي.",
    copyableTemplate:
      "أعمدة الجدول القياسي: المهمة | المرحلة | المسؤول | تاريخ البداية | الموعد النهائي | الحالة (قائمة منسدلة: لم يبدأ / قيد التنفيذ / مكتمل) | نسبة الإنجاز التلقائية عبر COUNTIF.",
  },
  {
    id: "pack_calculators",
    order: 2,
    title: "حزم نماذج حسابية ومالية وتشغيلية جاهزة (Calculators & Templates)",
    platforms: "Gumroad · Payhip",
    priceRange: "$7 – $19 لكل حزمة",
    mechanism:
      "تجهيز ملفات حسابية لحالات متكررة (تكلفة منتج، هامش ربح، نقطة تعادل، ميزانية شهرية، أو متابعة مخزون ومشتريات) مع خانات إدخال واضحة وصفحة شرح مختصرة وبيعها رقمياً.",
    skills: "ضمان دقة الصيغ الحسابية وحمايتها من الأخطاء الشائعة وتصميم واجهة مريحة للعين.",
    aiAndTools:
      "Gemini أو Google AI Studio لاقتراح المعادلات، Excel / Sheets لاختبار الأرقام، وPhotopea لتصميم صورة الغلاف.",
    copyableTemplate:
      "محتوى الحزمة الجاهزة: 1) ورقة Read_Me بالخطوات، 2) خلايا المدخلات المظللة بوضوح، 3) النتائج والمؤشرات المحمية بـ IFERROR، 4) رسم بياني ملخص.",
  },
  {
    id: "pack_text_to_web",
    order: 3,
    title: "تحويل النصوص والمستندات الخام إلى صفحات ويب بسيطة أو تقارير مرتبة",
    platforms: "Upwork · Fiverr · مستقل",
    priceRange: "$15 – $40 لكل صفحة أو تقرير",
    mechanism:
      "استلام محتوى نصي خام (Word أو نقاط متفرقة لصفحة تعريفية أو دليل أو تقرير) وتنسيقه في صفحة HTML/CSS/JS ثابتة نظيفة أو ملف PDF منسق مع رابط معاينة.",
    skills: "ترتيب التسلسل البصري للعناوين والفقرات والبطاقات واختبار العرض على الهاتف والكمبيوتر.",
    aiAndTools:
      "Google AI Studio وGemini لتوليد بنية الصفحة وتنسيق النصوص، وGitHub Pages / Cloudflare Pages لنشر معاينة تجريبية سريعة.",
    copyableTemplate:
      "ملخص التسليم للعميل: 1) ملفات HTML/CSS نظيفة في مجلد واحد، 2) رابط معاينة حية تم فحصه على الجوال (375px) والحاسوب، 3) ملف README مختصر لتعديل النصوص مستقبلاً.",
  },
  {
    id: "pack_briefs",
    order: 4,
    title: "إعداد حقائب تعريفية وعروض مختصرة للمشاريع والخدمات (Profile & Pitch PDF)",
    platforms: "LinkedIn · Behance · مستقل",
    priceRange: "$20 – $50 لكل حقيبة",
    mechanism:
      "استلام بيانات مشروع أو نشاط مهني وصياغتها وتنسيقها في ملف تعريفي منظم PDF أو شرائح عرض تجيب بوضوح: ماذا يقدم؟ لمن يوجه؟ ما مزاياه؟ وكيف يطلب العميل؟",
    skills: "الوضوح والاختصار وإبراز الفائدة العملية دون حشو أو مبالغة.",
    aiAndTools:
      "Gemini لإعادة ترتيب النقاط وصياغة العناوين المختصرة، وPhotopea وInkscape لتجهيز العناصر البصرية والأغلفة وتصدير PDF واضح.",
    copyableTemplate:
      "هيكل الملف التعريفي (6 شرائح/صفحات): 1) الغلاف والفكرة في سطر، 2) المشكلة والحل، 3) الباقات والخدمات، 4) خطوات العمل (3 خطوات)، 5) عينات أو نتائج، 6) التواصل والطلب.",
  },
  {
    id: "pack_qa_checklists",
    order: 5,
    title: "إعداد قوائم مراجعة وتدقيق جودة قبل النشر أو التسليم (Pre-Launch QA Checklists)",
    platforms: "Fiverr · خمسات · Upwork",
    priceRange: "$15 – $30 لكل قائمة وتقرير فحص",
    mechanism:
      "بناء قائمة فحص عملية ومخصصة لموقع أو متجر أو ملف قبل إطلاقه (الروابط، الصور، النصوص، التوافق مع الهاتف، وضوح الأزرار، والبيانات) في ملف تفاعلي أو جدول متابعة.",
    skills: "التفكير المنهجي في نقاط الفشل الشائعة وتحويلها إلى خطوات فحص سهلة التطبيق.",
    aiAndTools:
      "Gemini لتوسيع بنود الفحص وتنظيمها حسب الأولوية، وGoogle PageSpeed Insights وأدوات المطور (F12) كمرجع فحص فعلي.",
    copyableTemplate:
      "قائمة فحص ما قبل النشر: [ ] جميع الروابط والأزرار تعمل بدون 404 | [ ] لا يوجد تمدد أفقي على عرض 375px | [ ] الصور مضغوطة وتظهر بدقة | [ ] الأسعار وشروط التواصل واضحة | [ ] سرعة الجوال مقبولة.",
  },
];

export const TIKTOK_AND_REPOSTING_GUIDE = {
  creatorRewardsRequirements: [
    "الدول المؤهلة: متاح فقط للحسابات المسجلة والمقيمة في دول محددة (مثل أمريكا، بريطانيا، ألمانيا، فرنسا، اليابان، كوريا الجنوبية، المكسيك، البرازيل)، واستخدام VPN لا يحل مشكلة الأهلية.",
    "شروط الحساب: حساب شخصي (Personal Account) سليم، العمر 18+ (19+ في كوريا الجنوبية)، 10,000 متابع على الأقل، و100,000 مشاهدة خلال آخر 30 يوماً.",
    "شروط الفيديو: أصلي بالكامل وبجودة 1080p فأعلى، مدته تزيد عن دقيقة واحدة، ويحقق 1,000+ مشاهدة مؤهلة من For You (يُستبعد Duet وStitch ومنشورات الصور والإعلانات).",
  ],
  alternativePaths: [
    "التسويق بالروابط والمنتجات: توجيه جمهور تيك توك لمنتجك الرقمي على Payhip/Gumroad أو خدماتك على خمسات وFiverr.",
    "حملات إعادة النشر (Content Rewards — contentrewards.com): تحميل مقاطع الحملة، نشرها وفق التعليمات (الصوت/الوسوم)، وإرسال الرابط للكسب لكل 1,000 مشاهدة.",
    "إنستغرام وفيسبوك بواقعية: لا يوجد برنامج دفع عام مفتوح للمشاهدات للجميع على إنستغرام (الاعتماد على حملات Reposting أو الصفقات المباشرة)، وفيسبوك يخضع لأهلية Meta وحقوق النشر الصارمة.",
  ],
  scriptPrompt: `اكتب لي سكريبت فيديو قصير مدته 65–75 ثانية لتيك توك حول موضوع: [اكتب الموضوع أو الخدمة أو المنتج الرقمي].
قسّم النص إلى 3 أجزاء واضحة دون حشو:
1) خطاف افتتاحي (Hook) لأول 3 ثوانٍ يجذب الانتباه فوراً.
2) 3 نقاط عملية سريعة وواضحة تمثل صلب الفائدة.
3) خلاصة مع دعوة واضحة للخطوة التالية (مثل تحميل الدليل من الرابط أو طلب الخدمة).`,
  repostCampaignPrompt: `لدي مقطع من حملة إعادة نشر (Content Rewards) حول: [وصف المقطع أو الفنان/العلامة]، وشروط الحملة هي: [ضع الصوت أو الإشارات المطلوبة].
اقترح لي:
1) 3 عناوين نصية قصيرة توضع على أول 3 ثوانٍ من الفيديو (Hook) عبر Photopea.
2) وصفاً (Caption) قصيراً متوافقاً مع الشروط ويزيد التفاعل دون مبالغة.
3) 5 وسوم (Hashtags) دقيقة للموضوع.`,
};

export interface DirectFreelanceMethod {
  id: string;
  order: number;
  group: "تحرير ومحتوى وتقنية" | "كتالوجات وملخصات وتنظيم بيانات";
  title: string;
  mechanism: string;
  aiAndTools: string;
  copyablePromptOrStructure: string;
}

export const DIRECT_FREELANCE_METHODS_10: DirectFreelanceMethod[] = [
  {
    id: "df_proofreading",
    order: 1,
    group: "تحرير ومحتوى وتقنية",
    title: "التدقيق اللغوي وإعادة الصياغة للمحتوى العربي والإنجليزي",
    mechanism:
      "استلام مقالات، أبحاث، أوصاف منتجات، أو نصوص مواقع، وتنقيحها إملائياً ونحوياً وتحسين سلاسة الجمل دون تغيير المعنى مقابل أجر لكل كلمة أو صفحة.",
    aiAndTools:
      "Gemini لاقتراح بدائل صياغة للجمل المعقدة وإبراز مواطن الركاكة، مع المراجعة اليدوية ومطابقة المصطلحات عبر معجم المعاني (almaany.com).",
    copyablePromptOrStructure:
      "اقترح 2 بديل صياغة أكثر سلاسة ووضوحاً للفقرة التالية دون تغيير أي معنى علمي أو رقم، مع الحفاظ على النبرة الرسمية: [الصقي النص]",
  },
  {
    id: "df_presentations",
    order: 2,
    group: "تحرير ومحتوى وتقنية",
    title: "إعداد العروض التقديمية والتقارير المنظمة (Presentations & Structured Reports)",
    mechanism:
      "تحويل محتوى خام (نقاط اجتماع، ملخص دراسة، أو خطة مشروع) إلى شرائح عرض مرتبة أو تقرير PDF واضح التسلسل البصري مقابل أجر للمهمة.",
    aiAndTools:
      "Gemini لتقسيم النص إلى عناوين شرائح ونقاط مركزة، Photopea أو Inkscape للأغلفة والرسوم، وGoogle Slides / Excel لترتيب المحتوى والرسوم البيانية.",
    copyablePromptOrStructure:
      "قسّم النص التالي إلى خطة عرض تقديمي من [10] شرائح: لكل شريحة أعطني عنواناً قصيراً (5 كلمات)، 3 نقاط مركزة، واقتراحاً لعنصر بصري أو رسم بياني مناسب: [الصقي النص]",
  },
  {
    id: "df_content_schedule",
    order: 3,
    group: "تحرير ومحتوى وتقنية",
    title: "إدارة أو جدولة المحتوى وصياغة التقارير الدورية للعملاء",
    mechanism:
      "تجهيز مسودات منشورات شهرية، جداول نشر، أو تقارير أسبوعية مختصرة لحسابات أو متاجر بناءً على مدخلات العميل، وتسليمها بمواعيد منتظمة.",
    aiAndTools:
      "Gemini لتوليد مسودات عناوين ونصوص قصيرة منظمة، وGoogle Sheets لبناء جدول متابعة يضم: (التاريخ | المنصة | الفكرة | الحالة | الرابط).",
    copyablePromptOrStructure:
      "أعمدة جدول المتابعة: التاريخ | المنصة | الموضوع/الفكرة | مسودة النص | الحالة (مسودة / جاهز / منشور) | الرابط.",
  },
  {
    id: "df_web_calculators",
    order: 4,
    group: "تحرير ومحتوى وتقنية",
    title: "بناء وتخصيص أدوات ويب أو نماذج حاسبة صغيرة للعملاء",
    mechanism:
      "بناء حاسبة بسيطة، نموذج تفاعلي، أو صفحة تعريفية خفيفة لمشروع أو خدمة، واختبارها ثم تسليم الملفات أو نشرها مجاناً على GitHub Pages أو Cloudflare Pages.",
    aiAndTools:
      "Google AI Studio لتوليد وتجربة الواجهة والكود (HTML/CSS/JS)، وأدوات المطور (F12) لفحص التجاوب مع الهاتف وخلو الصفحة من الأخطاء قبل التسليم.",
    copyablePromptOrStructure:
      "أنشئ أداة ويب تفاعلية في ملف HTML واحد لـ [وصف الحاسبة/النموذج] بواجهة عربية RTL متجاوبة للهاتف (375px) والحاسوب مع نتائج فورية وزر نسخ/تصدير.",
  },
  {
    id: "df_sops_guides",
    order: 5,
    group: "تحرير ومحتوى وتقنية",
    title: "إعداد أدلة الاستخدام والملخصات العملية (SOPs & Quick Guides)",
    mechanism:
      "كتابة أدلة مختصرة وواضحة تشرح كيفية استخدام أداة أو إتمام إجراء متكرر خطوة بخطوة (رفع منتج، فحص ملف، أو ملخص مرجعي) وتحويلها لملف PDF أو Markdown أو Google Docs.",
    aiAndTools:
      "Gemini لترتيب التسلسل المنطقي للخطوات وعناوين فرعية واضحة، مع تجربة كل خطوة عملياً وتنسيق لقطات شاشة عبر Photopea.",
    copyablePromptOrStructure:
      "هيكل دليل التشغيل (SOP): 1) الهدف من الإجراء، 2) المتطلبات المسبقة، 3) الخطوات المرقمة (1..5)، 4) الأخطاء الشائعة وكيفية تجنبها، 5) قائمة التحقق السريعة.",
  },
  {
    id: "df_short_scripts",
    order: 6,
    group: "كتالوجات وملخصات وتنظيم بيانات",
    title: "كتابة السيناريوهات القصيرة وتقسيم المحتوى لمقاطع الفيديو (Short Video Scripts)",
    mechanism:
      "تحويل فكرة أو موضوع إلى نص قصير جاهز للتصوير أو التعليق الصوتي (مقدمة خاطفة، نقاط واضحة، وخاتمة مباشرة) أو تقسيم مادة طويلة إلى مقاطع قصيرة بالقطعة أو الباقة.",
    aiAndTools:
      "Gemini لتوليد عدة زوايا افتتاحية وصياغة مسودة سريعة للنص، ثم تعديل الإيقاع واللغة لتناسب أسلوب المتحدث الفعلي قبل التسليم.",
    copyablePromptOrStructure:
      "اقترح 3 زوايا افتتاحية مختلفة (Hooks) لفيديو 45 ثانية حول [الموضوع]، ثم اكتب سيناريو منسقاً بلهجة قريبة للمتحدث: مقدمة، 3 نقاط عملية، وخاتمة واضحة.",
  },
  {
    id: "df_product_catalogs",
    order: 7,
    group: "كتالوجات وملخصات وتنظيم بيانات",
    title: "إعداد وتحرير قوائم المنتجات والكتالوجات للمتاجر الإلكترونية (Product Listings)",
    mechanism:
      "تنظيم بيانات منتجات المتجر (الأسماء، المواصفات، الأسعار، المقاسات، الصور) في جدول جاهز للرفع وكتابة أوصاف واضحة ومرتبة لكل منتج.",
    aiAndTools:
      "Google Sheets / Excel لتوحيد صيغ الأرقام والأسعار والحقول، وGemini لصياغة أوصاف دقيقة بناءً على المواصفات الفعلية دون إضافة ادعاءات غير موجودة.",
    copyablePromptOrStructure:
      "صغ وصف منتج منظماً من سطرين + 4 نقاط للمواصفات بناءً فقط على البيانات التالية دون إضافة أي ميزة غير مذكورة: [الصقي مواصفات المنتج].",
  },
  {
    id: "df_book_summaries",
    order: 8,
    group: "كتالوجات وملخصات وتنظيم بيانات",
    title: "إعداد ملخصات الكتب والمراجع والمحاضرات (Structured Study Notes)",
    mechanism:
      "استخراج الأفكار الرئيسية والمفاهيم والتعريفات والخطوات الأساسية من كتاب أو فصل أو ملف محاضرات في ملخص منظم بصيغة PDF أو DOCX أو Google Docs.",
    aiAndTools:
      "Gemini لتلخيص فقرات طويلة واقتراح عناوين فرعية منظمة، مع القراءة والمراجعة الشخصية للنص الأصلي لمنع سقوط أي نقطة جوهرية أو تحريف للمعنى.",
    copyablePromptOrStructure:
      "استخرج من النص التالي: 1) الفكرة المحورية، 2) أهم التعريفات والمفاهيم في نقاط، 3) الخطوات أو التطبيقات العملية المذكورة حرفياً: [الصقي النص].",
  },
  {
    id: "df_inbox_files",
    order: 9,
    group: "كتالوجات وملخصات وتنظيم بيانات",
    title: "تنظيم وإدارة صناديق البريد والملفات والروابط والموارد (Inbox & File Organization)",
    mechanism:
      "تصنيف مجلدات مبعثرة أو روابط محفوظة أو ملفات عمل متراكمة وتسميتها بوضوح وبناء فهرس يسهل الوصول إليه مقابل أجر للمهمة أو بالساعة.",
    aiAndTools:
      "Google Sheets لبناء فهرس مرتب يضم: (الاسم | النوع | الرابط/المسار | التصنيف)، وGemini لاقتراح تسميات موحدة ومختصرة للملفات والمجلدات.",
    copyablePromptOrStructure:
      "أعمدة فهرس الموارد والملفات: الاسم الموحد | التصنيف الرئيسي | النوع (ملف / رابط / أداة) | المسار أو الرابط | ملاحظات التحديث.",
  },
  {
    id: "df_forms_surveys",
    order: 10,
    group: "كتالوجات وملخصات وتنظيم بيانات",
    title: "إعداد نماذج الاستبيانات والنماذج التفاعلية وتفريغ ردودها (Survey Setup & Analysis)",
    mechanism:
      "بناء استبيان واضح الأسئلة والاختيارات، ثم تفريغ الردود وتنظيفها وحساب النسب والمعدلات الأساسية وعرض أبرز النتائج في جدول أو ملخص واضح.",
    aiAndTools:
      "Google Sheets / Excel لحساب النسب والتكرارات والملخصات الرقمية، وGemini لصياغة أسئلة حيادية غير منحازة وتصنيف الملاحظات النصية المفتوحة في فئات واضحة.",
    copyablePromptOrStructure:
      "اقترح 8 أسئلة استبيان حيادية وغير منحازة لقياس [الهدف] مع تحديد نوع كل سؤال (اختيار متعدد / مقياس 1-5 / إجابة قصيرة) وفئات تحليل الملاحظات المفتوحة.",
  },
];



