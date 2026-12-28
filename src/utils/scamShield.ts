export const SCAM_SHIELD_KEYWORDS: string[] = [
  "رسوم تفعيل",
  "رسوم التفعيل",
  "رسوم تسجيل",
  "رسوم التسجيل",
  "رسوم مسبقة",
  "رسوم لفتح السحب",
  "رسوم قبل السحب",
  "رسوم فتح حساب",
  "ادفع رسوم",
  "دفع رسوم",
  "تفعيل السحب",
  "تفعيل للسحب",
  "دفع لتفعيل",
  "تفعيل حساب مدفوع",
  "مشاهدة فيديوهات",
  "مشاهدة الفيديو",
  "مشاهدة إعلانات",
  "نسخ ولصق",
  "هل هذا موقع حقيقي",
  "هل الموقع حقيقي",
  "احتيال",
  "نصب",
  "نصّاب",
  "دفع مسبق",
  "ربح من مشاهدة",
  "ربح من مشاركة رابط",
  "الربح من مشاركة رابط",
  "الربح من مشاركة الروابط",
  "مقابل مشاركة رابط",
  "مقابل مشاركة الروابط",
  "مشاهدات الرابط",
  "مشاهدة الرابط",
  "النقر على إعلانات",
  "ضغط إعلانات",
  "ترقية حساب",
  "شحن رصيد",
  "إيداع مبلغ",
  "scam",
  "ponzi",
  "pyramid scheme",
  "activation fee",
  "registration fee",
  "watch videos",
  "copy paste",
  "is this real",
  "legit",
  "pay to withdraw",
  "upfront fee",
  "ulio",
  "dropmax",
  "capafy",
  "linktutor",
  "remotely",
  "productive playhouse",
  "blackpig",
  "ashna",
  "melonapi",
  "zakadeep",
  "nous",
  "lemo",
  "45 ثانية",
  "2000$",
];

function matchesKeyword(normalizedText: string, keyword: string): boolean {
  const kw = keyword.toLowerCase();
  // Use word boundaries for short ASCII tokens to avoid substring false positives
  if (/^[a-z0-9]+$/.test(kw) && kw.length <= 6) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${escaped}\\b`, "i").test(normalizedText);
  }
  return normalizedText.includes(kw);
}

export const GOLDEN_SCAM_RULES: Array<{ title: string; rule: string }> = [
  {
    title: "القاعدة 1: الدفع المسبق أو رسوم التفعيل",
    rule: "أي موقع يطلب رسوم تسجيل أو تفعيل حساب أو شحن رصيد لسحب أرباحك هو موقع نصّاب 100%.",
  },
  {
    title: "القاعدة 2: العوائد غير الواقعية",
    rule: "مواقع «اربح 10$–50$ يومياً بمجرد مشاهدة الفيديوهات أو النقر على الإعلانات أو النسخ واللصق» كاذبة؛ القيمة الحقيقية لهذه المهام إن وُجدت لا تتعدى سنتات ضئيلة (دخل جيب فقط).",
  },
  {
    title: "القاعدة 3: الاحتيال الهرمي ومشاركة الروابط",
    rule: "المواقع التي تعد بالربح فقط مقابل مشاركة الروابط أو دعوة الأصدقاء دون منتج أو فعل حقيقي (تسجيل مكتمل/شراء) هي مخططات هرمية (Ponzi/Pyramid) تغلق لاحقاً ولا تدفع.",
  },
];

export function detectScamShieldKeywords(text: string): {
  triggered: boolean;
  matchedKeywords: string[];
} {
  const normalized = text.trim().toLowerCase();
  if (!normalized) {
    return { triggered: false, matchedKeywords: [] };
  }

  const matched = SCAM_SHIELD_KEYWORDS.filter((kw) => matchesKeyword(normalized, kw));

  return {
    triggered: matched.length > 0,
    matchedKeywords: matched,
  };
}

export function buildScamShieldFallbackReply(question: string): string {
  const q = question.toLowerCase();
  const hasFee =
    q.includes("رسوم") ||
    q.includes("تفعيل") ||
    q.includes("دفع") ||
    q.includes("إيداع") ||
    q.includes("شحن") ||
    q.includes("ترقية") ||
    q.includes("fee") ||
    q.includes("withdraw");
  const hasWatchOrCopy =
    q.includes("مشاهدة") ||
    q.includes("فيديو") ||
    q.includes("نسخ") ||
    q.includes("إعلان") ||
    q.includes("watch") ||
    q.includes("copy");
  const hasLinkShare =
    q.includes("مشاركة رابط") ||
    q.includes("مشاركة الروابط") ||
    q.includes("إحالة") ||
    q.includes("دعوة");
  const hasHypeOrProxy =
    q.includes("ulio") ||
    q.includes("dropmax") ||
    q.includes("capafy") ||
    q.includes("linktutor") ||
    q.includes("productive playhouse") ||
    q.includes("blackpig") ||
    q.includes("ashna") ||
    q.includes("melonapi") ||
    q.includes("zakadeep") ||
    q.includes("nous") ||
    q.includes("lemo") ||
    q.includes("45 ثانية");

  const specificFlag = hasFee
    ? "• طلب رسوم تفعيل أو دفع مسبق قبل السحب هو علامة احتيال مؤكدة بنسبة 100% — المنصات الحقيقية تقتطع عمولتها من الأرباح تلقائياً ولا تطلب منك دفع دولار واحد مقدماً."
    : hasHypeOrProxy
    ? "• المنصات التي تعرض لوحات أرباح ضخمة بلا عملاء حقيقيين (مثل Ulio AI وDropmax) أو تسوّق كورسات بغطاء وظائف (linktutor) أو وسطاء الذكاء الاصطناعي غير الرسميين (BlackPig/AshnaAI/MelonAPI) وحيل الـ VPN تشكّل خطراً مالياً أو أمنياً على بياناتك وحساباتك."
    : hasLinkShare
    ? "• الوعد بالربح مقابل «مشاهدات رابط الإحالة فقط» علامة مخطط احتيالي/هرمي؛ المواقع الحقيقية (Affiliate) تدفع فقط عند إتمام إجراء حقيقي مثل تسجيل مؤكد أو شراء."
    : hasWatchOrCopy
    ? "• الوعود بأرباح سهلة وعالية (مثل $10+ يومياً) من مجرد مشاهدة فيديوهات أو نسخ ولصق أو النقر على إعلانات غير منطقية اقتصادياً؛ لأن المعلنين لا يدفعون هذه المبالغ لمجرد مشاهدات سلبية."
    : "• أي عرض يعد بأرباح سريعة ومضمونة دون مهارة أو قيمة فعلية، أو يطلب ترقية حساب مدفوعة، يحمل مؤشرات نصب عالية جداً.";

  return `⚠️ تنبيه أمان (درع الحماية): لا تتعامل مع هذا العرض أو الموقع ولا تدفع له أي مبلغ، ولا تشارك معه بياناتك البنكية أو رمز التحقق (OTP).

تحليل العلامات الحمراء حسب القواعد الذهبية الثلاث:
${specificFlag}
1. قاعدة الدفع المسبق: أي موقع يطلب رسوم تفعيل أو إيداعاً لفتح السحب احتيالي 100%.
2. قاعدة العوائد غير الواقعية: المهام البسيطة جداً (مشاهدة فيديو/إعلانات/نسخ ولصق) لا تدر 10$–50$ يومياً؛ الموثوق منها يدفع سنتات أو دولارات قليلة جداً كدخل جيب إضافي فقط.
3. قاعدة مشاركة الروابط والهرمية: البرامج الحقيقية تدفع مقابل إجراءات حقيقية وليس مقابل النقرات الوهمية أو دعوات فارغة.

مبدأ منصة «ساعدني»: الدخل الحقيقي والمستدام يُبنى بمهارات مجانية وقيمة فعلية، برأس مال $0 وبأمان تام.

البديل الحقيقي الموصى به الآن:
• إذا كنت تبحث عن دخل جيب بسيط وموثوق في وقت الفراغ فقط: جرّب «ySense» (موجود في تبويب دليل المواقع > القائمة الذهبية، وتبويب مسار المهارات > بنك الأفكار)، مع الانتباه أن عوائده منخفضة جداً وتدعم Payoneer وPayPal.
• إذا كنت تفضل الربح من الفيديو بشكل حقيقي ومستدام: انتقل إلى فكرة «صناعة محتوى Shorts/Reels للربح من المشاهدات» في بنك الأفكار، أو تعلّم التفريغ الصوتي مجاناً عبر Alison لتقديم خدمة حقيقية على خمسات ومستقل.`;
}
