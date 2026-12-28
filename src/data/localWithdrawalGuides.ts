export type WithdrawalDifficulty = "سهل" | "متوسط" | "متقدم";

export interface LocalWithdrawalChannel {
  id: string;
  method: string;
  description: string;
  supportedPlatforms: string;
  estimatedFees: string;
  arrivalTime: string;
  difficulty: WithdrawalDifficulty;
  channelType: "wallet" | "bank" | "card" | "direct";
  steps: string[];
}

export interface CountryWithdrawalGuide {
  id: string;
  countryCode: string;
  flag: string;
  countryName: string;
  countryNameEn: string;
  summary: string;
  bestRecommendedRoute: string;
  cautionNote: string;
  channels: LocalWithdrawalChannel[];
}

export const COUNTRY_WITHDRAWAL_GUIDES: CountryWithdrawalGuide[] = [
  {
    id: "country_eg",
    countryCode: "EG",
    flag: "🇪🇬",
    countryName: "مصر",
    countryNameEn: "Egypt",
    summary:
      "مصر تدعم الربط مع PayPal وPayoneer والحسابات البنكية، مع حلول مرنة تشمل بطاقة البريد المصري (EasyPay) والمحافظ الإلكترونية (فودافون كاش / إنستا باي).",
    bestRecommendedRoute:
      "Payoneer إلى حساب بنكي مصري (QNB / CIB / بنك مصر) أو ربط PayPal ببطاقة البريد المصري (EasyPay) وتجنّب الوسطاء غير الرسميين.",
    cautionNote:
      "انتبه لفروق سعر الصرف عند التحويل التلقائي للجنيه؛ وتجنب الوسطاء المجهولين عبر فيسبوك وتيليجرام.",
    channels: [
      {
        id: "eg_payoneer_wallet",
        method: "Payoneer إلى المحافظ الإلكترونية (فودافون كاش / إنستا باي)",
        description: "ربط بطاقة Payoneer الافتراضية أو الحساب بمحفظة فودافون كاش أو إنستا باي.",
        supportedPlatforms: "Upwork · Fiverr · Outlier · Preply",
        estimatedFees: "رسوم تحويل Payoneer (~2%) + رسوم المحفظة المحلية",
        arrivalTime: "فوري إلى 24 ساعة",
        difficulty: "متوسط",
        channelType: "wallet",
        steps: [
          "افتح حساب Payoneer مجاني ببطاقة الهوية الوطنية وتأكد من مطابقة الاسم تماماً.",
          "اطلب بطاقة Payoneer الافتراضية أو اربط وسيلة الاستقبال المتاحة عبر التطبيق.",
          "اسحب الرصيد إلى محفظتك المحلية وتابع وصول الدفعة والتسوية.",
        ],
      },
      {
        id: "eg_payoneer_bank",
        method: "Upwork / Fiverr إلى Payoneer ثم بنك محلي",
        description: "سحب الأرباح من منصات العمل الحر إلى Payoneer، ثم تحويلها لحساب بنكي مصري.",
        supportedPlatforms: "Fiverr · Upwork · Outlier · Preply",
        estimatedFees: "$3 لكل سحب من بايونير للبنك (أو حتى 2%)",
        arrivalTime: "2 – 4 أيام عمل",
        difficulty: "سهل",
        channelType: "bank",
        steps: [
          "اربط حساب Payoneer داخل إعدادات السحب (Payout Methods) بمنصة العمل الحر.",
          "أضف حسابك البنكي المحلي (IBAN + SWIFT) في لوحة Payoneer.",
          "اطلب سحباً (Withdraw) بالدولار لحساب دولاري أو بالجنيه للحساب العادي.",
        ],
      },
      {
        id: "eg_paypal_easypay",
        method: "PayPal + بطاقة البريد المصري (EasyPay / Visa)",
        description: "أشهر وسيلة موثوقة ومنخفضة التكلفة لسحب أرباح خمسات ومستقل عبر البريد المصري.",
        supportedPlatforms: "خمسات · مستقل · كفيل · Prolific · UserTesting",
        estimatedFees: "تحويل شهري تلقائي بدون رسوم، أو يدوي $5",
        arrivalTime: "1 – 5 أيام عمل",
        difficulty: "سهل",
        channelType: "card",
        steps: [
          "استخرج بطاقة EasyPay من أقرب مكتب بريد مصري وأودع مبلغاً رمزياً (حوالي 250 جنيه) للتفعيل.",
          "أضف البطاقة في PayPal وأكد كود الـ 4 أرقام الظاهر في كشف خدمة عملاء البريد.",
          "فعّل التحويل التلقائي الشهري (يوم 1 من كل شهر) لتفادي رسوم الـ $5 للسحب اليدوي.",
        ],
      },
      {
        id: "eg_local_direct",
        method: "فودافون كاش / إنستا باي (للعملاء المحليين)",
        description: "تحصيل فوري ومباشر للخدمات المقدمة لعيادات أو متاجر أو شركات داخل مصر.",
        supportedPlatforms: "خدمات خرائط جوجل، التصميم، وصفحات الهبوط محلياً",
        estimatedFees: "0% – 1%",
        arrivalTime: "فوري",
        difficulty: "سهل",
        channelType: "direct",
        steps: [
          "قدّم معاينة حية أو جزءاً من العمل للعميل المحلي قبل المطالبة بالدفعة.",
          "أرسل رقم محفظتك أو عنوان InstaPay (IPA) للاستلام الفوري.",
          "سلّم الملفات النهائية فور تأكيد وصول التحويل في التطبيق.",
        ],
      },
    ],
  },
  {
    id: "country_sa",
    countryCode: "SA",
    flag: "🇸🇦",
    countryName: "المملكة العربية السعودية",
    countryNameEn: "Saudi Arabia",
    summary:
      "البنية البنكية السعودية تدعم التحويلات الدولية السريعة وربط PayPal وPayoneer والحسابات المحلية (الراجحي، الأهلي، STC Pay) بموثوقية عالية.",
    bestRecommendedRoute:
      "Payoneer للتحويل المباشر إلى حساب بنكي سعودي (IBAN) للمبالغ المتوسطة، أو ربط PayPal ببطاقة Visa/STC Pay رقمية.",
    cautionNote:
      "تأكد من تطابق اسمك بالإنجليزية في المنصة مع الاسم في الحساب البنكي السعودي لتجنب تعليق الحوالات.",
    channels: [
      {
        id: "sa_payoneer_bank",
        method: "Payoneer إلى الحساب البنكي المحلي",
        description: "تحويل مباشر من Payoneer إلى حساب بنكي سعودي (الراجحي، الأهلي، الإنماء).",
        supportedPlatforms: "Upwork · Fiverr · Outlier · Preply",
        estimatedFees: "رسوم تحويل دولية بسيطة (~1% – 2%)",
        arrivalTime: "1 – 3 أيام عمل",
        difficulty: "سهل",
        channelType: "bank",
        steps: [
          "أضف حسابك البنكي السعودي برقم الآيبان (IBAN) داخل حساب Payoneer.",
          "تأكد من تطابق الاسم بالإنجليزية مع الهوية وجواز السفر تماماً.",
          "اختر الحساب البنكي عند طلب السحب وتابع حالة التحويل في السجل.",
        ],
      },
      {
        id: "sa_paypal_stcpay",
        method: "PayPal إلى بطاقة فيزا محلية / STC Pay",
        description: "استخدام بطاقة فيزا رقمية محلية تدعم السحب أو حلول معتمدة متوافقة مع البنك.",
        supportedPlatforms: "خمسات · مستقل · كفيل · UserTesting · Payhip",
        estimatedFees: "رسوم صرف العملة (~2.5% – 3.5%) + رسوم السحب القياسية",
        arrivalTime: "1 – 5 أيام عمل",
        difficulty: "متوسط",
        channelType: "card",
        steps: [
          "تحقق مع مصرفك أو تطبيق STC Pay / UrPay من دعم البطاقة لاستقبال تحويلات PayPal.",
          "اربط البطاقة وأكد رمز التحقق (4 أرقام) من سجل العمليات.",
          "للمبالغ الكبيرة، قارن التكلفة مع السحب عبر Payoneer لاختيار الأقل رسوماً.",
        ],
      },
      {
        id: "sa_local_transfer",
        method: "التحويل البنكي السريع / STC Pay (عملاء الخليج)",
        description: "استلام مباشر بدون وسطاء عند تقديم خدمات التصميم أو خرائط جوجل للمنشآت المحلية.",
        supportedPlatforms: "المتاجر والعيادات والشركات داخل السعودية والخليج",
        estimatedFees: "0 ريال غالباً",
        arrivalTime: "فوري",
        difficulty: "سهل",
        channelType: "direct",
        steps: [
          "اتفق بوضوح على نطاق التسليم (Milestone) مع العميل قبل التنفيذ.",
          "أرسل رقم الآيبان السعودي (التحويل السريع) أو معرف STC Pay.",
          "سلّم رابط الخدمة النهائية أو بيانات الدخول بعد إشعار التحويل البنكي.",
        ],
      },
    ],
  },
  {
    id: "country_jo",
    countryCode: "JO",
    flag: "🇯🇴",
    countryName: "الأردن",
    countryNameEn: "Jordan",
    summary:
      "الأردن من أسهل الدول العربية في سحب أرباح PayPal عبر بطاقات Visa المحلية (بنك الاتحاد، العربي، الإسكان) بالإضافة لـ Payoneer وCliQ.",
    bestRecommendedRoute:
      "بطاقة Visa مسبقة الدفع أو رقمية من بنك الاتحاد أو البنك العربي مربوطة بـ PayPal، أو Payoneer لحسابك البنكي/الصراف الآلي.",
    cautionNote:
      "PayPal في الأردن يدعم السحب المباشر على بطاقات Visa بمرونة أعلى مقارنة ببعض بطاقات Mastercard.",
    channels: [
      {
        id: "jo_payoneer_bank_atm",
        method: "Payoneer إلى بنك محلي أو كاش (ATM)",
        description: "السحب المباشر لحساب بنكي أردني، أو استخدام بطاقة Payoneer في ماكينات الصراف الآلي.",
        supportedPlatforms: "Fiverr · Upwork · Preply · Outlier",
        estimatedFees: "$1 – $3 للسحب البنكي، أو رسوم ATM للسحب النقدي",
        arrivalTime: "فوري (ATM) أو 2 – 4 أيام (تحويل بنكي)",
        difficulty: "سهل",
        channelType: "bank",
        steps: [
          "سجّل في Payoneer واربط رقم الآيبان الأردني أو اطلب بطاقة Payoneer الفيزيائية.",
          "اربط حساب Payoneer بمنصة العمل الحر لتستقبل الدفعات عليه.",
          "اختر التحويل البنكي لتقليل الرسوم أو السحب من ATM عند الحاجة الفورية.",
        ],
      },
      {
        id: "jo_paypal_visa",
        method: "PayPal + بطاقة Visa (بنك الاتحاد / العربي / القاهرة عمان)",
        description: "سحب مباشر وسريع لأرباح المنصات العربية والدولية إلى بطاقة فيزا الأردنية.",
        supportedPlatforms: "خمسات · مستقل · كفيل · Prolific · UserTesting",
        estimatedFees: "$5 لكل سحب يدوي (أو مجاناً بالتحويل الشهري التلقائي)",
        arrivalTime: "2 – 4 أيام عمل",
        difficulty: "سهل",
        channelType: "card",
        steps: [
          "اطلب بطاقة Visa رقمية أو مسبقة الدفع من تطبيق بنكك وأودع $3 للتفعيل.",
          "اربط البطاقة في PayPal وأدخل رمز الـ 4 أرقام الظاهر في تطبيق البنك.",
          "اسحب الرصيد يدوياً عند الحاجة أو انتظر التحويل التلقائي بداية الشهر مجاناً.",
        ],
      },
      {
        id: "jo_cliq",
        method: "CliQ / زين كاش / دينارك (للعملاء المحليين)",
        description: "تحصيل فوري للخدمات الرقمية وخرائط جوجل للمحلات والعيادات داخل الأردن.",
        supportedPlatforms: "الخدمات المباشرة للمتاجر والشركات في الأردن",
        estimatedFees: "0 دينار غالباً",
        arrivalTime: "فوري",
        difficulty: "سهل",
        channelType: "direct",
        steps: [
          "فعّل خدمة CliQ عبر تطبيق بنكك واختر الاسم المستعار (Alias).",
          "أرسل الاسم المستعار أو رقم الهاتف للعميل بعد اعتماد المعاينة.",
          "تأكد من إشعار الوصول في التطبيق البنكي ثم سلّم المشروع.",
        ],
      },
    ],
  },
  {
    id: "country_ma",
    countryCode: "MA",
    flag: "🇲🇦",
    countryName: "المغرب",
    countryNameEn: "Morocco",
    summary:
      "بنك CIH (بطاقة Code 30 المجانية) وPayoneer وWise يوفّرون أفضل تجربة لاستقبال أرباح العمل الحر بالدولار واليورو داخل المغرب.",
    bestRecommendedRoute:
      "Payoneer إلى الحساب البنكي المغربي بالدرهم (RIB)، أو ربط بطاقة Visa من CIH Bank (Code 30) بحساب PayPal.",
    cautionNote:
      "تأكد من تفعيل سقف التجارة الإلكترونية الدولية (Dotation E-commerce) في تطبيقك البنكي إذا لزم الأمر.",
    channels: [
      {
        id: "ma_payoneer_rib",
        method: "Payoneer إلى الحساب البنكي المحلي (RIB)",
        description: "تحويل الأرباح من Payoneer مباشرة إلى الحساب البنكي المغربي بالدرهم.",
        supportedPlatforms: "Fiverr · Upwork · Clickworker · Preply",
        estimatedFees: "رسوم تحويل منخفضة من Payoneer (~2%)",
        arrivalTime: "2 – 4 أيام عمل",
        difficulty: "سهل",
        channelType: "bank",
        steps: [
          "أضف رقم الـ RIB (Relevé d'Identité Bancaire) المكون من 24 رقماً في حساب Payoneer.",
          "تأكد من تطابق اسم صاحب الحساب البنكي مع الاسم المسجل في المنصة.",
          "اطلب السحب وسيصل المبلغ محوّلاً للدرهم المغربي مباشرة.",
        ],
      },
      {
        id: "ma_wise",
        method: "استخدام خدمات التحويل الدولية (مثل Wise)",
        description: "سحب الأرباح إلى حساب Wise ثم تحويلها للحساب البنكي المغربي برسوم صرف شفافة.",
        supportedPlatforms: "Upwork · العملاء الأوروبيون والأمريكيون المباشرون",
        estimatedFees: "رسوم تحويل Wise الشفافة وسعر صرف حقيقي",
        arrivalTime: "1 – 2 يوم عمل",
        difficulty: "متوسط",
        channelType: "wallet",
        steps: [
          "افتح حساب Wise ووثّق هويتك الرسمية.",
          "استقبل أرباحك عبر تفاصيل الحساب البنكي الأوروبي/الأمريكي في Wise.",
          "حوّل الرصيد إلى حسابك البنكي المغربي عبر الـ RIB.",
        ],
      },
      {
        id: "ma_paypal_cih",
        method: "PayPal + CIH Bank (بطاقة Visa الدولية)",
        description: "سحب سريع من PayPal باستخدام بطاقة Code 30 أو E-Shopping من بنك CIH.",
        supportedPlatforms: "خمسات · مستقل · Payhip · Gumroad",
        estimatedFees: "نحو $5 سحب يدوي + فرق صرف الدرهم",
        arrivalTime: "2 – 5 أيام عمل",
        difficulty: "سهل",
        channelType: "card",
        steps: [
          "فعّل بطاقة Visa الدولية في حساب CIH وتأكد من وجود رصيد رمزي (50 درهم).",
          "اربط البطاقة في PayPal وأكد كود الـ 4 أرقام من كشف الحساب.",
          "اسحب الأرباح مباشرة إلى البطاقة خلال أيام عمل قليلة.",
        ],
      },
    ],
  },
  {
    id: "country_ae_gulf",
    countryCode: "AE",
    flag: "🇦🇪",
    countryName: "الإمارات ودول الخليج",
    countryNameEn: "UAE & Gulf",
    summary:
      "تدعم معظم المنصات العالمية والتحويلات البنكية المباشرة (IBAN / PayPal / Payoneer / Wise) بمرونة كاملة وسرعة تسوية عالية.",
    bestRecommendedRoute:
      "التحويل المباشر إلى الحساب البنكي المحلي عبر Payoneer / Wise أو بطاقة Visa مربوطة بـ PayPal.",
    cautionNote:
      "قارن بين السحب بالدولار مباشرة إلى حساب دولاري وبين التحويل التلقائي للعملة المحلية لتقليل هامش الصرف.",
    channels: [
      {
        id: "gulf_paypal_bank",
        method: "PayPal -> حساب بنكي خليجي / بطاقة Visa",
        description: "سحب مباشر لرصيد PayPal إلى الحساب البنكي المحلي أو بطاقة الخصم الفورية.",
        supportedPlatforms: "كافة المنصات العربية والعالمية (خمسات، مستقل، Payhip)",
        estimatedFees: "0% – 3% حسب العملة ونوع السحب",
        arrivalTime: "1 – 3 أيام عمل",
        difficulty: "سهل",
        channelType: "card",
        steps: [
          "أدخل تفاصيل الآيبان المحلي أو بطاقة Visa في لوحة PayPal.",
          "أكمل خطوة التحقق المصرفي لمرة واحدة.",
          "اسحب الأرباح بأمان مع متابعة كشف الحساب.",
        ],
      },
      {
        id: "gulf_payoneer_wise",
        method: "Payoneer / التحويل البنكي المباشر",
        description: "استقبال مدفوعات منصات العمل الحر العالمية والعملاء الدوليين بأقل رسوم صرف.",
        supportedPlatforms: "Upwork · Fiverr · Outlier · Preply",
        estimatedFees: "$0 – $3 + نسبة صرف منخفضة",
        arrivalTime: "1 – 2 يوم عمل",
        difficulty: "سهل",
        channelType: "bank",
        steps: [
          "أضف رقم الآيبان في حساب Payoneer أو Wise.",
          "اربط وسيلة الدفع داخل منصة العمل الحر.",
          "اسحب عند تجاوز الحد المناسب لتقليل رسوم التحويل الثابتة.",
        ],
      },
    ],
  },
];
