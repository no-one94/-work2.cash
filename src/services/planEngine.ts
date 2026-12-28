import type {
  GeneratedDay,
  GeneratedPlanResponse,
  GeneratedStep,
  PlanConfigInput,
  StoredPlan,
  StoredStep,
} from "../types/plan";
import {
  buildScamShieldFallbackReply,
  detectScamShieldKeywords,
} from "../utils/scamShield";

function roundUsd(value: number): number {
  return Math.round(value * 10) / 10;
}

function pickSkillFocus(skills: string[]): {
  primarySkillLabel: string;
  gigTitleAr: string;
  gigTitleEn: string;
  gigDescAr: string;
  proposalAr: string;
} {
  if (skills.includes("بناء مواقع ويب وحاسبات تفاعلية")) {
    return {
      primarySkillLabel: "بناء مواقع الويب والحاسبات التفاعلية",
      gigTitleAr: "تصميم ونشر صفحة هبوط متجاوبة أو حاسبة ويب تفاعلية مع تقرير PDF خلال 48 ساعة",
      gigTitleEn: "Build and deploy a responsive landing page or interactive web calculator in 48h",
      gigDescAr:
        "أصمم وأطوّر لك صفحة هبوط أو حاسبة ويب تفاعلية (لعيادة، متجر، أو مكتب هندسي) تعمل بسرعة على الهاتف والكمبيوتر مع نشرها على استضافة سريعة مثل Cloudflare Pages أو GitHub Pages وتوضيح ما يشمله السعر بدقة.",
      proposalAr:
        "مرحباً، اطلعت على متطلبات مشروعك بدقة ويمكنني تنفيذ نسخة أولية حية على رابط تجريبي تختبرها على الجوال والكمبيوتر، مع كتابة كود نظيف وواجهة سريعة التحميل وتوضيح كامل لما يشمله التسليم. جاهز للبدء فوراً.",
    };
  }
  if (skills.includes("هوية بصرية وبطاقة رقمية")) {
    return {
      primarySkillLabel: "الهوية البصرية والبطاقات الرقمية والمحتوى",
      gigTitleAr: "حزمة انطلاق: شعار SVG + بطاقة أعمال رقمية تفاعلية + 3 قوالب سوشيال خلال 48 ساعة",
      gigTitleEn: "Brand starter pack: vector logo, digital business card, and bilingual social posts",
      gigDescAr:
        "أجهّز لمشروعك أو عيادتك باقة انطلاقة كاملة تشمل شعار فيكتور قابل للتكبير (SVG/PNG)، بطاقة أعمال رقمية بأزرار واتساب وخريطة، و3 قوالب منشورات قابلة للتعديل عبر Photopea وInkscape.",
      proposalAr:
        "أهلاً بك، يمكنني تصميم هويتك أو بطاقتك الرقمية مع 3 قوالب موحدة بأسلوب احترافي خلال 48 ساعة مع تسليم الملفات المصدرية القابلة للتعديل وإتاحة تعديلين مجانيين. يسعدني إرسال نموذج معاينة لبدء التنفيذ.",
    };
  }
  if (skills.includes("توثيق فني ورقمنة ملفات")) {
    return {
      primarySkillLabel: "التوثيق الفني ورقمنة وتنظيم الملفات",
      gigTitleAr: "رقمنة وتنظيم الأدلة والوثائق والبحوث في ملف Word/PDF مفهرس ودقيق خلال 24 ساعة",
      gigTitleEn: "Professional document digitization, technical formatting, and structured Word/PDF",
      gigDescAr:
        "أحوّل الملفات المبعثرة والمصورة والأدلة التنظيمية أو الأوراق العلمية إلى مستندات منسقة بعناية مع فهرس آلي وجداول منظمة ومراجعة دقيقة للأرقام والمصطلحات.",
      proposalAr:
        "مرحباً، أستطيع رقمنة وتنظيم ملفاتك المطلوبة في مستند احترافي منسق ومفهرس بدقة عالية مع مراجعة كل رقم وجدول يدوياً والحفاظ التام على سرية البيانات. جاهز لتقديم عينة من أول صفحة.",
    };
  }
  if (skills.includes("تصميم Canva بسيط")) {
    return {
      primarySkillLabel: "تصميم Canva والسوشيال ميديا",
      gigTitleAr: "تصميم 5 منشورات احترافية لمنصات التواصل أو سيرة ذاتية عبر Canva خلال 24 ساعة",
      gigTitleEn: "Design 5 clean Canva social media posts or an ATS resume in 24 hours",
      gigDescAr:
        "أصمم لك 5 منشورات متناسقة وجاهزة للنشر (أو سيرة ذاتية حديثة PDF) بألوان هويتك التجارية مع تعديلين مجانيين وتسليم سريع خلال 24 ساعة.",
      proposalAr:
        "مرحباً، قرأت تفاصيل طلبك بدقة ويمكنني تنفيذ التصاميم المطلوبة عبر Canva بجودة عالية ومقاسات مناسبة للنشر خلال 24 ساعة فقط، مع تسليم ملف قابل للتعديل ونسخة عالية الدقة. يسعدني البدء فور موافقتك.",
    };
  }
  if (skills.includes("كتابة وترجمة")) {
    return {
      primarySkillLabel: "الكتابة والترجمة والتدقيق",
      gigTitleAr: "كتابة مقالات متوافقة مع SEO أو ترجمة وتدقيق 1000 كلمة باحترافية خلال 24 ساعة",
      gigTitleEn: "Accurate Arabic-English translation or proofreading up to 1000 words in 24h",
      gigDescAr:
        "أقدّم كتابة محتوى عربي سليم لغوياً أو ترجمة بشرية دقيقة بين العربية والإنجليزية خالية من الترجمة الحرفية، مع تنسيق واضح وتسليم خلال 24 ساعة.",
      proposalAr:
        "أهلاً بك، أستطيع تنفيذ مشروعك بالصياغة العربية السليمة (أو الترجمة الدقيقة بدون أخطاء آلية) وتسليمه منسقاً ومراجعاً لغوياً في أقل من 24 ساعة. أرحب بإرسال عينة قصيرة قبل البدء.",
    };
  }
  if (skills.includes("تفريغ صوتي وإدخال بيانات")) {
    return {
      primarySkillLabel: "التفريغ الصوتي وإدخال البيانات",
      gigTitleAr: "تفريغ 30 دقيقة صوت أو فيديو إلى ملف Word منسق بدقة 100% خلال 24 ساعة",
      gigTitleEn: "Fast and accurate data entry, PDF to Word/Excel conversion in 24h",
      gigDescAr:
        "أحوّل الملفات الصوتية أو ملفات PDF والصور إلى مستندات Word أو جداول Excel منظمة وخالية من الأخطاء الإملائية مع تسليم سريع خلال يوم واحد.",
      proposalAr:
        "مرحباً، لدي دقة عالية وسرعة في تفريغ الملفات الصوتية وتحويل بيانات PDF إلى Word/Excel مع مراجعة كل سطر يدوياً قبل التسليم. جاهز للبدء فوراً وتسليم العمل خلال 24 ساعة.",
    };
  }
  if (skills.includes("تدريس العربية")) {
    return {
      primarySkillLabel: "تدريس اللغة العربية أونلاين",
      gigTitleAr: "جلسات محادثة وتأسيس في اللغة العربية للناطقين بغيرها",
      gigTitleEn: "Friendly Native Arabic Tutor for Conversation & Daily Fluency",
      gigDescAr:
        "أقدّم دروساً عملية وتفاعلية في المحادثة العربية الفصحى أو اللهجات والقرآن الكريم بخطة مخصصة لمستوى الطالب.",
      proposalAr:
        "Hi! I am a native Arabic speaker and I help beginners and intermediate learners speak Arabic confidently from day one using clear examples and structured conversation practice.",
    };
  }
  return {
    primarySkillLabel: "مهام سريعة وخدمات رقمية للمبتدئين",
    gigTitleAr: "تنفيذ مهام إدخال بيانات، تنسيق عروض تقديمية، أو تحويل ملفات خلال 24 ساعة",
    gigTitleEn: "Fast PDF formatting, data entry, or virtual assistance in 24h",
    gigDescAr:
      "أساعدك في إنجاز المهام المكتبية والرقمية السريعة (تنسيق ملفات Word/PowerPoint، تفريغ نصوص، تنظيم بيانات، وتجهيز جداول) بدقة عالية وتسليم في نفس اليوم.",
    proposalAr:
      "مرحباً، اطلعت على احتياجك ويمكنني البدء فوراً في تنسيق وإنجاز المهمة المطلوبة بدقة كاملة وتسليمها لك خلال 24 ساعة مع قابلية التعديل مجاناً حتى ترضى تماماً عن النتيجة.",
  };
}

export function buildPersonalized3DayPlan(config: PlanConfigInput): GeneratedPlanResponse {
  const target = Math.min(5000, Math.max(5, Number(config.targetAmount) || 100));
  const capital = Math.min(5, Math.max(0, Number(config.capitalBudget) || 0));
  const isPhoneOnly = config.device.includes("هاتف");
  const hasMic = config.device.includes("ميكروفون");
  const isEnglishGood = !config.languageLevel.includes("أساسي");
  const skillPack = pickSkillFocus(config.skills);

  const day1Target = roundUsd(target * 0.25);
  const day2Target = roundUsd(target * 0.4);
  const day3Target = roundUsd(Math.max(0, target - day1Target - day2Target));

  const useTesting = !isPhoneOnly && isEnglishGood;
  const useCapAsset = capital >= 1;
  const capForStep = useCapAsset ? Math.min(capital, 2) : 0;

  const day1Steps: GeneratedStep[] = [
    {
      id: "d1_s1",
      title: "إعداد وتجهيز الحساب على خمسات وكفيل + نشر أول خدمة سريعة",
      platformName: "خمسات / كفيل",
      platformUrl: "https://khamsat.com",
      estimatedMinutes: 45,
      expectedEarningUsd: roundUsd(day1Target * 0.4),
      capitalCostUsd: 0,
      instructions:
        `افتح حساباً في خمسات وكفيل ووثّق البريد والهاتف. انشر خدمة بتسليم 24 ساعة في مجال (${skillPack.primarySkillLabel})، ثم افتح قسم «طلبات الخدمات غير الموجودة» في خمسات والمشاريع الصغيرة في كفيل وقدّم على أول 5 طلبات مناسبة.`,
      quickTemplate: `عنوان الخدمة:\n${skillPack.gigTitleAr}\n\nوصف الخدمة:\n${skillPack.gigDescAr}`,
      verificationTip:
        "استخدم صورة غلاف نظيفة وخالية من النصوص المزدحمة أو شعارات خارجية حتى لا تُرفض الخدمة أثناء المراجعة. كفيل يتيح السحب بدءاً من $1 بينما خمسات بدءاً من $10 عبر PayPal.",
    },
    {
      id: "d1_s2",
      title: useTesting
        ? "التسجيل في Prolific وإكمال ملف About You بالكامل (سحب من £6/$6)"
        : "التسجيل والتأهيل في Clickworker (UHRS) للعمل على المهام المصغرة",
      platformName: useTesting ? "Prolific" : "Clickworker & UHRS",
      platformUrl: useTesting ? "https://www.prolific.com" : "https://www.clickworker.com",
      estimatedMinutes: 50,
      expectedEarningUsd: roundUsd(day1Target * 0.35),
      capitalCostUsd: 0,
      instructions: useTesting
        ? "سجّل في Prolific واملأ قسم About You بنسبة 100% بصدق لفتح الدراسات الجامعية المدفوعة. إذا كان لديك ميكروفون، سجّل أيضاً في UserTesting وأكمل اختبار الممارسة الصوتي في غرفة هادئة."
        : "سجّل في Clickworker وأكمل بيانات الدفع ورقم الهاتف، ثم ادخل التقييم التأهيلي لمنصة UHRS واقرأ الإرشادات بدقة لفتح مهام تصنيف البيانات والبحث باللغتين العربية والإنجليزية.",
      quickTemplate:
        "ملاحظة للبدء:\nاقرأ كل سؤال تحقق من الانتباه (Attention Check) مرتين قبل الاختيار، لأن الحفاظ على دقة عالية من اليوم الأول يحمي حسابك من التقييد.",
      verificationTip:
        "تجنب استخدام VPN تماماً. تذكّر بصدق أن مهام UHRS تمر بفترة انتظار قد تصل إلى 39 يوماً قبل السحب (حد €10 PayPal)، بينما Prolific يسحب من £6/$6 فور موافقة الباحث.",
    },
    {
      id: "d1_s3",
      title: "تجهيز 3 نماذج أعمال عبر Canva وإطلاق أول 4 عروض في مستقل",
      platformName: "مستقل (Mostaql)",
      platformUrl: "https://mostaql.com",
      estimatedMinutes: 45,
      expectedEarningUsd: roundUsd(day1Target * 0.25),
      capitalCostUsd: 0,
      instructions:
        "أنشئ حساباً في مستقل وأضف 3 عينات عملية في معرض الأعمال (يمكنك تصميمها مجاناً على Photopea أو Canva أو البدائل مفتوحة المصدر المستقرة مثل GIMP وInkscape وKdenlive). ابحث عن المشاريع الصغيرة ذات الميزانية $25–$50 والمدة 1–3 أيام وقدّم 4 عروض مخصصة توضّح بوضوح ما يشمله السعر وما لا يشمله.",
      quickTemplate: `نموذج عرض احترافي:\n${skillPack.proposalAr}`,
      verificationTip:
        "تجنب العروض المنسوخة؛ اذكر في أول سطر تفصيلاً محدداً من مشروع العميل. الحد الأدنى للسحب في مستقل هو $25 عبر PayPal بعد 14 يوم عمل من تسليم المشروع.",
    },
  ];

  const day2Steps: GeneratedStep[] = [
    {
      id: "d2_s1",
      title: "مضاعفة التقديم على الطلبات العاجلة في خمسات وكفيل ومستقل",
      platformName: "خمسات + كفيل + مستقل",
      platformUrl: "https://khamsat.com/community/requests",
      estimatedMinutes: 90,
      expectedEarningUsd: roundUsd(day2Target * 0.45),
      capitalCostUsd: 0,
      instructions:
        "راقب «طلبات الخدمات غير الموجودة» في خمسات ومشاريع كفيل ومستقل الجديدة كل 30 دقيقة، وقدّم عروضاً على 8–10 طلبات حديثة النشر خلال أول دقائق، مع عرض تسليم سريع خلال 24 ساعة.",
      quickTemplate: `رسالة رد سريعة للعميل:\n${skillPack.proposalAr}\nملاحظة: يمكنني إرسال مسودة أولى للمراجعة خلال ساعات قليلة من بدء الطلب.`,
      verificationTip:
        "أسرع 5 متقدمين بعروض مخصصة هم الأكثر فوزاً بالطلبات العاجلة.",
    },
    {
      id: "d2_s2",
      title: hasMic && isEnglishGood
        ? "تنفيذ اختبارات UserTesting ($10 للاختبار) والتقديم في Respondent.io"
        : "تنفيذ خدمات صغيرة على Fiverr أو التدريس على Preply",
      platformName: hasMic && isEnglishGood ? "UserTesting / Respondent" : "Fiverr / Preply",
      platformUrl: hasMic && isEnglishGood ? "https://www.usertesting.com" : "https://www.fiverr.com",
      estimatedMinutes: 120,
      expectedEarningUsd: roundUsd(day2Target * 0.35),
      capitalCostUsd: 0,
      instructions: hasMic && isEnglishGood
        ? "اترك تبويب UserTesting وProlific مفتوحاً وأجب على أسئلة التأهيل فور ظهورها، وقدّم على 3 دراسات في Respondent.io تطابق تخصصك الحقيقي (تدفع عبر Tremendous خلال 7–10 أيام عمل بعد التأكيد بعمولة 5%)."
        : "انشر خدمة متخصصة صغيرة على Fiverr بسعر $5–$15 بتسليم 24 ساعة، أو أنشئ ملف معلم لغة عربية على Preply (سحب من $10 وتأكيد فوري للدروس داخل المنصة).",
      quickTemplate: `Fiverr Gig Title:\n${skillPack.gigTitleEn}\n\nQuick Bio:\nReliable specialist delivering clean, accurate work within 24 hours with clear communication.`,
      verificationTip:
        "لا تقبل أي تواصل أو دفع خارج المنصة لحماية حقك المالي من الاحتيال.",
    },
    {
      id: "d2_s3",
      title: useCapAsset
        ? `استثمار ذكي ضمن ميزانيتك ($${capForStep}) لإدراج منتج رقمي عبر Canva / Photopea`
        : "إطلاق منتج رقمي مجاني ($0) عبر Payhip + Canva/Photopea (سحب بلا حد أدنى)",
      platformName: useCapAsset ? "Etsy / Payhip + Photopea" : "Payhip + Canva / Photopea",
      platformUrl: "https://payhip.com",
      estimatedMinutes: 60,
      expectedEarningUsd: roundUsd(day2Target * 0.2),
      capitalCostUsd: capForStep,
      instructions: useCapAsset
        ? `استخدم Canva أو Photopea مجاناً لتصميم حزمة مطلوبة (مثل 5 قوالب سيرة ذاتية احترافية أو منظم ميزانية PDF). ارفعها على Payhip مجاناً (بعمولة 5% فقط وبدون حد أدنى للسحب) أو على Etsy برسوم إدراج $0.20 للمنتج (ضمن حدود $${capForStep}).`
        : "صمّم منتجاً رقمياً سريعاً عبر Canva أو Photopea مجاناً (مثل قوالب سيرة ذاتية أو جدول مصاريف PDF) وارفعه على Payhip برأس مال $0 بسعر $7–$15؛ فميزة Payhip أن الأرباح تصل فوراً إلى PayPal أو Stripe بدون انتظار بلوغ $100.",
      quickTemplate:
        "نص منشور تسويقي شفاف للمنتج:\nجهّزت حزمة قوالب عملية قابلة للتعديل فوراً تساعدك على تجهيز سيرتك الذاتية خلال 15 دقيقة بدون خبرة تصميم. السعر: $9 · يشمل: 5 قوالب جاهزة PDF/Canva · لا يشمل: التعديل الشخصي المخصص (متاح كخدمة مستقلة).",
      verificationTip:
        "تجنب تسعير منتجك بأقل من $5 على Payhip لأن رسوم بوابة الدفع (~2.9% + $0.30) تضاف إلى عمولة 5%. لعملائك في العالم العربي، يمكنك أيضاً بيع نفس الحزمة مباشرة كخدمة على خمسات وكفيل.",
    },
  ];

  const day3Steps: GeneratedStep[] = [
    {
      id: "d3_s1",
      title: "تسليم جميع الطلبات المفتوحة بجودة عالية وتأكيد تقييم 5 نجوم",
      platformName: "خمسات / كفيل / مستقل",
      platformUrl: "https://kafiil.com",
      estimatedMinutes: 90,
      expectedEarningUsd: roundUsd(day3Target * 0.45),
      capitalCostUsd: 0,
      instructions:
        "راجع كل عمل أنجزته في اليوم الأول والثاني وسلّمه بصيغة نظيفة ومنظمة مع رسالة شكر مهذبة تطلب من العميل مراجعة العمل وتأكيد الاستلام.",
      quickTemplate:
        "رسالة تسليم احترافية:\nأهلاً بك، تم إنجاز العمل ومراجعته بالكامل وهو مرفق الآن بصيغته النهائية. يسعدني جداً إجراء أي تعديل بسيط تحتاجه، وفي حال نال العمل إعجابك أتمنى تأكيد الاستلام وترك تقييمك.",
      verificationTip:
        "التسليم المبكر مع رسالة واضحة يسرّع تأكيد المشتري للطلب وبدء عداد إتاحة الأرباح للسحب.",
    },
    {
      id: "d3_s2",
      title: "جولة ختامية للمهام والطلبات السريعة لإكمال المبلغ المتبقي",
      platformName: useTesting ? "Prolific / UserTesting" : "كفيل / Clickworker",
      platformUrl: useTesting ? "https://www.prolific.com" : "https://kafiil.com",
      estimatedMinutes: 90,
      expectedEarningUsd: roundUsd(day3Target * 0.35),
      capitalCostUsd: 0,
      instructions:
        `احسب المبلغ المتبقي لك من هدف الـ $${target} في «سجل الأرباح»، وركّز الساعات المتبقية من اليوم الثالث على القنوات التي بدأت تعطي نتائج فعلية لك في اليومين الأول والثاني.`,
      quickTemplate:
        "خطة التركيز الأخيرة:\nإذا تبقى لك مثلاً $20، اقسمها إلى 4 طلبات مصغرة بقيمة $5 أو عرض عمل حر سريع بقيمة $20–$25 مع متابعة الطلبات كل نصف ساعة.",
      verificationTip:
        "لا تشتت نفسك بفتح حسابات جديدة في 10 مواقع مختلفة في اليوم الثالث؛ ضاعف التركيز على الموقعين اللذين حققا لك تقدماً فعلياً.",
    },
    {
      id: "d3_s3",
      title: `مراجعة جدول التسوية والسحب عبر ${config.payoutMethod}`,
      platformName: config.payoutMethod,
      platformUrl: "https://www.paypal.com",
      estimatedMinutes: 30,
      expectedEarningUsd: roundUsd(day3Target * 0.2),
      capitalCostUsd: 0,
      instructions:
        `تحقق من حالة الأرباح في كل منصة (متاح للسحب أم قيد فترة الأمان)، وتأكد من بلوغ الحد الأدنى ($1 في كفيل، £6/$6 في Prolific، $10 في خمسات وPreply، $25 في مستقل) وربط حساب ${config.payoutMethod} بالاسم المطابق لهويتك.`,
      quickTemplate:
        "قائمة التحقق الواقعية قبل السحب:\n1. تطابق الاسم في الحساب البنكي/المحفظة مع الاسم الموثق.\n2. التمييز بين الأرباح المكتسبة والمؤكدة مقابل الأرصدة التي تنتظر فترة الأمان.\n3. تسجيل كل مبلغ في «سجل الأرباح» هنا.",
      verificationTip:
        "الشفافية الكاملة: يمكنك الفوز بالطلبات وإنجاز العمل لقيمة الهدف خلال 3 أيام، أما وصول الكاش الفعلي إلى محفظتك فيتبع فترة أمان كل منصة (فوري/24ساعة في Prolific بعد أول 4 سحوبات، أسبوعي في Outlier، و14 يوم عمل في خمسات ومستقل).",
    },
  ];

  const days: GeneratedDay[] = [
    {
      dayNumber: 1,
      title: "اليوم الأول: التأسيس وأول مهام سريعة",
      focus: "تجهيز الحسابات، اجتياز التأهيل، وإطلاق أول عروض سريعة",
      dailyTargetUsd: day1Target,
      steps: day1Steps,
    },
    {
      dayNumber: 2,
      title: "اليوم الثاني: التكثيف وتنفيذ الطلبات",
      focus: "مضاعفة التقديم على الطلبات العاجلة وتنفيذ المهام الأعلى عائداً",
      dailyTargetUsd: day2Target,
      steps: day2Steps,
    },
    {
      dayNumber: 3,
      title: "اليوم الثالث: التسليم والإغلاق والسحب",
      focus: "إغلاق المهام المتبقية، تسليم الطلبات، ومراجعة مواعيد السحب",
      dailyTargetUsd: day3Target,
      steps: day3Steps,
    },
  ];

  return {
    planTitle: `خطة 3 أيام لتحقيق $${target} (${config.expenseLabel || "مصاريف الشهر"})`,
    summary: `تم توزيع هدفك ($${target}) على 3 أيام بمعدل يومي يقارب $${roundUsd(target / 3)} وبحد أقصى لرأس المال $${capital} دولار فقط، مع اختيار منصات موثوقة تناسب جهازك (${config.device}) ومجالك (${skillPack.primarySkillLabel}). توضيح واقعي مهم: تتيح لك الخطة الفوز بالطلبات وإنجاز المهام خلال 3 أيام، مع ضرورة الانتباه لمواعيد تحرير الأرصدة (مثل 14 يوم عمل في خمسات ومستقل، و7–39 يوماً في UHRS، مقابل سحب أسرع في Prolific وPreply وOutlier AI).`,
    safetyReminder:
      "تجنب تماماً أي منصة أو شخص يطلب تحويل رسوم تفعيل أو شحن رصيد أعلى من 5 دولارات أو يطلب بيانات بطاقتك/رمز التحقق OTP. التزم دائماً بالتواصل والدفع داخل المنصات الموثوقة.",
    recommendedPlatforms: [
      {
        name: "خمسات / كفيل",
        url: "https://khamsat.com",
        roleInPlan: "بيع خدمات سريعة وتنفيذ طلبات المشتريين الفورية",
        capitalNeededUsd: 0,
        expectedShareUsd: roundUsd(target * 0.4),
      },
      {
        name: useTesting ? "Prolific / UserTesting" : "Clickworker UHRS",
        url: useTesting ? "https://www.prolific.com" : "https://www.clickworker.com",
        roleInPlan: "مهام واختبارات مباشرة دون انتظار قبول عميل",
        capitalNeededUsd: 0,
        expectedShareUsd: roundUsd(target * 0.3),
      },
      {
        name: "مستقل (Mostaql)",
        url: "https://mostaql.com",
        roleInPlan: "الفوز بمشروع صغير سريع بقيمة $25-$50 خلال 3 أيام",
        capitalNeededUsd: 0,
        expectedShareUsd: roundUsd(target * 0.3),
      },
    ],
    days,
  };
}

export function generateCoachGuidanceReply(
  plan: StoredPlan,
  pinnedStep: StoredStep | null,
  question: string,
  completedStepsCount: number,
  totalStepsCount: number,
  earnedSum: number
): string {
  const q = question.trim();
  if (detectScamShieldKeywords(q).triggered) {
    return buildScamShieldFallbackReply(q);
  }

  const remaining = Math.max(0, roundUsd(plan.targetAmount - earnedSum));
  const stepContext = pinnedStep
    ? `بخصوص خطوة «${pinnedStep.title}» على منصة ${pinnedStep.platformName}:`
    : `بخصوص خطتك الحالية ($${plan.targetAmount} — أتممت ${completedStepsCount} من ${totalStepsCount} خطوة، والمتبقي $${remaining}):`;

  if (q.includes("عرض") || q.includes("رسالة") || q.includes("وصف")) {
    return `${stepContext}

إليك نص عرض احترافي جاهز للنسخ والتعديل باسمك خلال ثوانٍ:

«مرحباً، اطلعت على تفاصيل طلبك بعناية، ويمكنني تنفيذه بدقة عالية وتسليمه لك خلال 24 ساعة فقط. ألتزم بالتنسيق المرتب والمراجعة اليدوية قبل التسليم، مع إتاحة تعديل مجاني لضمان رضاك التام. يسعدني البدء فوراً عند تأكيدك.»

نصيحة إضافية: أضف في نهاية العرض جملة تذكر فيها أول تفصيل مهم من وصف العميل ليعرف أن رسالتك مكتوبة له خصيصاً وليس عرضاً آلياً.`;
  }

  if (q.includes("بلد") || q.includes("غير متاح") || q.includes("بديل") || q.includes("محظور")) {
    return `${stepContext}

إذا لم تتوفر المنصة في بلدك، انتقل فوراً إلى أحد هذه البدائل الحقيقية المتاحة في معظم الدول العربية بدون رأس مال:
1. كفيل (https://kafiil.com) — بديل عربي للخدمات المصغرة والمشاريع، بحد أدنى للسحب $1.
2. خمسات (https://khamsat.com) أو مستقل (https://mostaql.com) — يعملان في معظم الدول العربية.
3. Clickworker UHRS (https://www.clickworker.com) — لمهام تقييم البيانات باللغة العربية والإنجليزية (مع العلم بفترة انتظار 7–39 يوماً قبل السحب).
4. Fiverr (https://www.fiverr.com) أو Preply (https://preply.com) — متاحان في أغلب الدول مع Payoneer وPayPal.`;
  }

  if (q.includes("اختبار") || q.includes("تأهيل") || q.includes("رفض") || q.includes("قبول")) {
    return `${stepContext}

لاختيار واجتياز اختبارات القبول من أول مرة دون حظر أو رفض:
1. اقرأ إرشادات المهمة كاملة قبل الضغط على زر البدء؛ أغلب حالات الرفض سببها التسرع في أول 3 أسئلة.
2. أجب بتركيز على أسئلة التحقق المخفية (Attention Checks) ولا تستخدم ترجمة آلية حرفية في اختبارات اللغة.
3. تأكد من إغلاق أي VPN أو بروكسي، واستخدم اسماً حقيقياً مطابقاً لحساب السحب الخاص بك.
4. في اختبارات الصوت (مثل UserTesting)، اجلس في غرفة هادئة وتحدث بصوت واضح يصف كل نقرة تقوم بها.`;
  }

  if (q.includes("سحب") || q.includes("رسوم") || q.includes("دفع") || q.includes("بايبال") || q.includes("paypal")) {
    return `${stepContext}

البيانات الحقيقية للسحب عبر (${plan.payoutMethod}) وفي المنصات الموثوقة:
1. كفيل: يبدأ السحب من $1 (مع مراعاة رسوم PayPal تحت $10).
2. Prolific: يبدأ من £6 أو $6 (أول 4 سحوبات بينها 72 ساعة انتظار، ثم سحب كل 24 ساعة).
3. خمسات ومستقل: الحد الأدنى لـ PayPal هو $10 (خمسات) و$25 (مستقل) بعد فترة تعليق أمان 14 يوم عمل.
4. Preply: الحد الأدنى $10 عبر Wise / Payoneer / PayPal خلال 1–3 أيام عمل.
5. Outlier AI: تحويل أسبوعي كل ثلاثاء.
6. تأكد دائماً من تطابق اسمك الكامل في المنصة ووسيلة السحب لتفادي تعليق الرصيد.`;
  }

  if (
    q.includes("شهادة") ||
    q.includes("تعل") ||
    q.includes("تسويق") ||
    q.includes("اكسل") ||
    q.includes("excel") ||
    q.includes("مبتدئ") ||
    q.includes("خبرة")
  ) {
    return `${stepContext}

قبل تقديم عروض في مهارة تنقصك، ارفع عامل الثقة لديك بشهادة مجانية 100% خلال ساعات قليلة ثم عد لتنفيذ الخطوة:
1. للتسويق الرقمي وإدارة الحملات: شهادة Google Skillshop / أساسيات التسويق (https://skillshop.withgoogle.com) أو HubSpot Academy (https://academy.hubspot.com).
2. لإدخال البيانات وExcel والمهارات الإدارية: مسارات منصة إدراك المجانية (https://www.edraak.org) أو دورات Alison.
3. لتطوير الويب والبرمجة: شهادات freeCodeCamp المجانية (https://www.freecodecamp.org) أو Microsoft Learn.
4. نصيحة: افتح تبويب «مسار المهارات > بنك الأفكار والشهادات» داخل الموقع لنسخ رابط المسار المناسب ثم استخدم «محلل الملف الشخصي» في الاستوديوهات لإدراج الشهادة في نبذتك.`;
  }

  return `${stepContext}

إليك خطواتك العملية المباشرة الآن للتحرك للأمام:
1. ${pinnedStep ? `ابدأ بتطبيق التعليمات الأساسية في هذه الخطوة (${pinnedStep.estimatedMinutes} دقيقة تقريباً) واستخدم النص الجاهز للنسخ الموجود أسفلها.` : "ابدأ بأقصر خطوة متبقية في يومك الحالي لتكسر حاجز البداية فوراً."}
2. خصّص 45 دقيقة متواصلة بدون مشتتات لتنفيذ 3 إلى 5 محاولات أو مهام حقيقية بدلاً من التنقل بين أكثر من موقع.
3. فور قبول أول مهمة أو إتمام أول طلب، سجّل المبلغ في «سجل الأرباح» لترى تقدمك في الرسم البياني والمتبقي بدقة من هدف الـ $${plan.targetAmount} (المتبقي الآن: $${remaining}).

إذا واجهت عقبة محددة داخل الموقع، اكتبها لي وسأعطيك الحل العملي فوراً.`;
}
