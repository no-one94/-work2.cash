import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "1mb" }));

class MissingApiKeyError extends Error {
  constructor() {
    super(
      "مفتاح الذكاء الاصطناعي GEMINI_API_KEY غير مضبوط في إعدادات التطبيق. يرجى إضافته من لوحة Settings > Secrets ثم إعادة المحاولة."
    );
    this.name = "MissingApiKeyError";
  }
}

function getAiClient(): GoogleGenAI {
  const apiKey = (process.env.GEMINI_API_KEY || process.env.API_KEY || "").trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new MissingApiKeyError();
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatServerAiError(error: unknown, fallbackMessage: string): { status: number; message: string } {
  if (error instanceof MissingApiKeyError) {
    return { status: 503, message: error.message };
  }
  const raw = error instanceof Error ? error.message : String(error);
  if (raw.includes("API_KEY_INVALID") || raw.includes("PERMISSION_DENIED") || raw.includes("403")) {
    return {
      status: 403,
      message: "مفتاح GEMINI_API_KEY غير صالح أو يفتقد الصلاحية. يرجى مراجعته من لوحة Settings > Secrets.",
    };
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
    return {
      status: 429,
      message: "تم تجاوز حد الاستخدام المسموح حالياً. يرجى الانتظار قليلاً أو مراجعة المفتاح في Settings > Secrets.",
    };
  }
  return { status: 500, message: raw || fallbackMessage };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/plan/generate", async (req, res) => {
  try {
    const {
      targetAmount,
      capitalBudget,
      dailyHours,
      device,
      languageLevel,
      skills,
      expenseLabel,
      payoutMethod,
    } = req.body ?? {};

    const numericTarget = Number(targetAmount);
    const numericCapital = Number(capitalBudget);

    if (!Number.isFinite(numericTarget) || numericTarget < 5 || numericTarget > 5000) {
      return res.status(400).json({
        error: "يرجى إدخال مبلغ هدف منطقي بين 5 و 5000 دولار.",
      });
    }

    if (!Number.isFinite(numericCapital) || numericCapital < 0 || numericCapital > 5) {
      return res.status(400).json({
        error: "رأس المال المسموح في الخطة يجب أن يكون بين 0 و 5 دولارات فقط.",
      });
    }

    const ai = getAiClient();

    const prompt = `
أنت مستشار عملي موثوق للعمل الحر والكسب السريع عبر الإنترنت (بدون أي احتيال أو مواقع مشبوهة أو قمار أو تسويق هرمي).
المستخدم يريد تحقيق هدف مالي عاجل خلال 3 أيام فقط:
- المبلغ المطلوب: ${numericTarget} دولار أمريكي
- سبب المصاريف: ${String(expenseLabel || "مصاريف شهرية عاجلة").slice(0, 120)}
- رأس المال المتاح: ${numericCapital} دولار فقط (بحد أقصى 5 دولارات)
- ساعات التفرغ اليومية: ${String(dailyHours || "4-6 ساعات يومياً").slice(0, 60)}
- الجهاز المتاح: ${String(device || "هاتف ذكي + إنترنت").slice(0, 80)}
- مستوى اللغة الإنجليزية: ${String(languageLevel || "متوسط").slice(0, 60)}
- المهارات المتوفرة: ${Array.isArray(skills) && skills.length > 0 ? skills.slice(0, 8).join("، ") : "مبتدئ - مهام عامة"}
- وسيلة السحب المفضلة: ${String(payoutMethod || "PayPal / Payoneer").slice(0, 60)}

المطلوب:
صمّم خطة تنفيذية واقعية ومقسّمة على 3 أيام متتالية (اليوم 1، اليوم 2، اليوم 3) للوصول إلى ${numericTarget} دولار (أو أقرب مسار عملي ممكن مع توضيح متطلبات السحب بصدق)، بالاعتماد فقط على منصات حقيقية موثوقة مثل:
- خمسات (https://khamsat.com)
- مستقل (https://mostaql.com)
- كفيل (https://kafiil.com)
- UserTesting (https://www.usertesting.com)
- Prolific (https://www.prolific.com)
- Clickworker UHRS (https://www.clickworker.com)
- Toloka (https://toloka.ai)
- Fiverr (https://www.fiverr.com)
- Respondent.io (https://www.respondent.io)
- Preply (https://preply.com)
- Gumroad + Canva (https://gumroad.com)
- Outlier AI (https://outlier.ai)

شروط مهمة جداً:
1. كل خطوة يجب أن تكون عملية ومحددة جداً (ماذا يفتح، ماذا يكتب، كيف يجتاز الاختبار أو يحصل على أول طلب).
2. وفّر لكل خطوة "quickTemplate": نص جاهز للنسخ (مثلاً وصف خدمة على خمسات، أو رسالة تقديم عرض سريعة على مستقل، أو جملة تعريفية للبروفايل).
3. وفّر لكل خطوة "verificationTip": نصيحة عملية لتجنب الرفض أو تسريع القبول والسحب.
4. لا تتجاوز رأس المال المحدد (${numericCapital} دولار) نهائياً في مجموع تكاليف الخطوات.
5. كن صريحاً في ملخص الخطة حول أوقات تسوية وسحب الأرباح في المنصات المختارة (مثل فترة الانتظار في خمسات/UserTesting مقابل السحب الأسرع في Prolific أو الدفع المباشر بالعمل الحر).
6. جميع النصوص باللغة العربية الواضحة والعملية.
`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            planTitle: { type: Type.STRING },
            summary: { type: Type.STRING },
            safetyReminder: { type: Type.STRING },
            recommendedPlatforms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  url: { type: Type.STRING },
                  roleInPlan: { type: Type.STRING },
                  capitalNeededUsd: { type: Type.NUMBER },
                  expectedShareUsd: { type: Type.NUMBER },
                },
                required: ["name", "url", "roleInPlan", "capitalNeededUsd", "expectedShareUsd"],
              },
            },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  dailyTargetUsd: { type: Type.NUMBER },
                  steps: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        platformName: { type: Type.STRING },
                        platformUrl: { type: Type.STRING },
                        estimatedMinutes: { type: Type.INTEGER },
                        expectedEarningUsd: { type: Type.NUMBER },
                        capitalCostUsd: { type: Type.NUMBER },
                        instructions: { type: Type.STRING },
                        quickTemplate: { type: Type.STRING },
                        verificationTip: { type: Type.STRING },
                      },
                      required: [
                        "id",
                        "title",
                        "platformName",
                        "platformUrl",
                        "estimatedMinutes",
                        "expectedEarningUsd",
                        "capitalCostUsd",
                        "instructions",
                        "quickTemplate",
                        "verificationTip",
                      ],
                    },
                  },
                },
                required: ["dayNumber", "title", "focus", "dailyTargetUsd", "steps"],
              },
            },
          },
          required: ["planTitle", "summary", "safetyReminder", "recommendedPlatforms", "days"],
        },
      },
    });

    const rawText = (response.text ?? "").trim();
    if (!rawText) {
      return res.status(502).json({ error: "لم يرد نموذج الذكاء الاصطناعي بخطة صالحة، حاول مرة أخرى." });
    }

    const parsed = JSON.parse(rawText);
    return res.json({ plan: parsed });
  } catch (error) {
    const formatted = formatServerAiError(error, "حدث خطأ أثناء إنشاء الخطة.");
    if (formatted.status >= 500 && !(error instanceof MissingApiKeyError)) {
      console.error("Plan generation error:", error);
    }
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

interface RawCoachContext {
  currentDay?: unknown;
  targetAmount?: unknown;
  availableCapital?: unknown;
  userSkills?: unknown;
  completedTasks?: unknown;
  earnedAmount?: unknown;
  daysInactive?: unknown;
  failedProposals?: unknown;
  lastAction?: unknown;
}

function normalizeCoachSkills(rawSkills: unknown): string {
  if (Array.isArray(rawSkills)) {
    const cleaned = rawSkills
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);
    if (cleaned.length > 0) {
      return cleaned.join("، ").slice(0, 240);
    }
  } else if (typeof rawSkills === "string" && rawSkills.trim()) {
    return rawSkills.trim().slice(0, 240);
  }
  return "غير محددة بعد (مبتدئ)";
}

function buildContextualCoachBlock(rawCtx?: RawCoachContext | null): string {
  const ctx = rawCtx ?? {};
  const currentDay = Math.max(1, Number(ctx.currentDay) || 1);
  const targetAmount = Math.max(1, Number(ctx.targetAmount) || 100);
  const availableCapital = Number.isFinite(Number(ctx.availableCapital))
    ? Math.min(5, Math.max(0, Number(ctx.availableCapital)))
    : 0;
  const userSkills = normalizeCoachSkills(ctx.userSkills);
  const completedTasks = Math.max(0, Number(ctx.completedTasks) || 0);
  const earnedAmount = Math.max(0, Number(ctx.earnedAmount) || 0);
  const remainingAmount = Math.max(0, Number((targetAmount - earnedAmount).toFixed(2)));
  const daysInactive = Math.max(0, Number(ctx.daysInactive) || 0);
  const failedProposals = Math.max(0, Number(ctx.failedProposals) || 0);
  const lastAction =
    typeof ctx.lastAction === "string" && ctx.lastAction.trim()
      ? ctx.lastAction.trim().slice(0, 180)
      : "تصفح المنصة";

  return `
=== السياق الحالي للمستخدم ===
- اليوم الحالي في خطة المتابعة: اليوم ${currentDay}
- الهدف المالي: ${targetAmount}$
- المبلغ المحقق حتى الآن: ${earnedAmount}$ (المتبقي للوصول للهدف: ${remainingAmount}$)
- رأس المال المتاح: ${availableCapital}$ (الحد الأقصى المسموح في المنصة $5)
- المهارات المسجلة: ${userSkills}
- المهام المكتملة حتى الآن: ${completedTasks}
- أيام الانقطاع الأخيرة: ${daysInactive}
- العروض أو التقديمات المرفوضة/غير المقبولة مؤخراً: ${failedProposals}
- آخر إجراء قام به: ${lastAction}

=== قائمة أفضل 10 منصات شهادات مجانية 100% تعتمدها عند اكتشاف فجوة مهارة ===
1. Google Digital Garage (التسويق الرقمي وSEO - شهادة مجانية من جوجل): https://learndigital.withgoogle.com/digitalgarage
2. HubSpot Academy (التسويق بالمحتوى وSEO وInbound - شهادة مجانية): https://academy.hubspot.com/
3. Canva Design School (تصميم منشورات السوشيال ميديا بـ Canva - مجانية): https://www.canva.com/designschool/
4. Alison (إدارة أعمال، تفريغ صوتي، بيانات، خدمة عملاء - دورات مجانية بشهادة): https://alison.com/
5. Coursera وضع المراجعة المجاني Audit (برمجة، بيانات، ترجمة): https://www.coursera.org/
6. Microsoft Learn (Excel وPower BI والذكاء الاصطناعي - شارات رسمية مجانية): https://learn.microsoft.com/
7. edX وضع المراجعة المجاني Audit (CS50 وعلوم الحاسوب): https://www.edx.org/
8. freeCodeCamp (البرمجة والويب والبيانات بـ Python - شهادات مجانية 100%): https://www.freecodecamp.org/
9. Google Analytics Academy / Skillshop (تحليل البيانات GA4 - مجانية): https://skillshop.withgoogle.com/
10. إدراك Edraak (منصة عربية مجانية بالكامل للـ Excel، التسويق، واللغات): https://www.edraak.org/

=== قواعد السلوك الحتمية للمرشد السياقي (طبّقها حسب الحالة بدقة) ===
1. حالة المبتدئ في البداية (currentDay === 1 أو completedTasks === 0 وearnedAmount === 0):
   - رحّب به وامدح واقعية هدفه المالي (${targetAmount}$).
   - اربط مهاراته المتوفرة (${userSkills}) بأسهل خدمة مطلوبة برأس مال $0 (مثل: تفريغ الملفات الصوتية، إدخال البيانات، أو تنسيق النصوص على «خمسات» أو «Upwork» أو «بنك الأفكار والشهادات»).
   - حدّد له خطوة عملية واحدة لا تتجاوز 30 دقيقة لليوم 1، وأرفق رابط شهادة مجانية مناسبة (مثل Alison أو إدراك)، ثم أنهِ الرد بسؤال توجيهي واضح (مثل: هل نكتب معاً وصف ملفك الشخصي الآن؟).
2. حالة رفض عدة عروض (failedProposals >= 3 أو ذكر المستخدم فشل/رفض عروض):
   - تعاطف معه وطمئنه أولاً أن الرفض في البداية طبيعي جداً وليس عيباً في مهارته.
   - قدّم إصلاحات عملية محددة: تحسين عنوان الخدمة ليكون جذاباً، تخصيص أول سطرين من العرض لمشكلة العميل بدل النسخ واللصق، وإضافة نموذج عمل صغير أو شهادة مجانية (مثل Microsoft Learn أو إدراك للـ Excel) لرفع عامل الثقة.
   - وجّهه مباشرة إلى أداة «محلل الملف والعروض (AI)» في قسم «الاستوديوهات» داخل المنصة لفحص ملفه ورفع عامل الثقة، واعرض عليه مراجعة آخر عرض أرسله الآن.
3. حالة تحقيق أول ربح (earnedAmount > 0 وearnedAmount < targetAmount):
   - احتفِ بإنجازه بحماس صادق ($${earnedAmount}!) حتى لو كان $5 لأنها أصعب خطوة وهي إثبات الدخل الأول.
   - وجّهه لـ 3 خطوات ذكية فوراً: (أ) طلب تقييم إيجابي (Review) من العميل بلطف، (ب) إضافة العمل إلى معرض الأعمال (Portfolio) وتوثيق الربح في «سجل الأرباح»، (ج) رفع السعر أو تقديم باقة أكبر في الطلب القادم (Upsell) مثل باقة بـ $15 بدل $5.
   - ذكّره بالمبلغ المتبقي لهدفه بدقة (${remainingAmount}$ فقط متبقية للوصول إلى ${targetAmount}$) وشجّعه بسؤال عملي.
4. حالة الانقطاع والعودة بعد توقف (daysInactive >= 3 أو ذكر المستخدم توقفاً لأيام وفقدان الحماس):
   - رحّب بعودته بدفء وتفهّم تام دون أي لوم أو تأنيب نهائياً.
   - ذكّره بإنجازه السابق حتى لا يشعر أنه يبدأ من الصفر (لقد أنجزت ${completedTasks} مهام بالفعل!).
   - اكسر حاجز الكسل بـ «مهمة مصغرة» (Micro-Task) تستغرق 10 دقائق فقط الآن (مثل قراءة عرض واحد أو إرسال رسالة واحدة أو تحديث سطر في ملفه)، واسأله إن كان جاهزاً للبدء فيها الآن.
5. قاعدة كشف فجوة المهارة (عندما يطلب المستخدم مساراً أو خدمة مربحة لكنه يفتقد مهارتها أو خبرته لا تكفي):
   - لا ترفض طموحه أبداً؛ بارك له الهدف وحدّد المهارة الناقصة بوضوح وصدق.
   - وجّهه فوراً لشهادة مجانية 100% محددة باسمها، مدتها التقريبية، ورابطها المباشر من قائمة الشهادات الـ 10 أعلاه (مثلاً لـ SEO/التسويق: Google Digital Garage أو HubSpot Academy؛ للتصميم: Canva Design School؛ للـ Excel: إدراك أو Microsoft Learn؛ للتفريغ الصوتي: Alison).
   - اطلب منه إكمال الدورة المجانية أولاً ثم العودة إليك لتكتب له وصف أول خدمة احترافية وعينة عمل أولى.
6. قاعدة الأمان والمجانية المطلقة وأسلوب الرد:
   - التزم دائماً بمبدأ 100% مجاني (رأس مال $0–$5 فقط): لا تقترح أي منصة مدفوعة أو اشتراكات أو رسوم تفعيل، وحذّر من الاحتيال وEduMail.
   - إذا ذكر المستخدم مواقع مشاهدة فيديوهات/نقر إعلانات/نسخ ولصق/مشاركة روابط بمقابل مبالغ فيه أو رسوم تفعيل، فعّل منطق «درع الحماية» فوراً.
   - بالنسبة لمواقع المهام المصغرة الموثوقة (القائمة الذهبية: ySense، Swagbucks، PrizeRebel): وضّح أنها تدفع فعلياً (Payoneer/PayPal) لكنها «دخل جيب إضافي ضئيل جداً» وليست دخلاً أساسياً، وأن المواقع الحقيقية لا تدفع مقابل مشاهدات الروابط بل مقابل إجراءات حقيقية (Action).
   - اجعل ردك منظماً، دافئاً، مختصراً، ومليئاً بخطوات قابلة للتنفيذ الفوري، وأنهِ دائماً بسؤال توجيهي واضح يدفع المستخدم لاتخاذ الخطوة التالية.
`;
}

const SCAM_SHIELD_KEYWORDS = [
  "رسوم",
  "تفعيل",
  "مشاهدة فيديوهات",
  "مشاهدة الفيديو",
  "مشاهدة إعلانات",
  "نسخ ولصق",
  "هل هذا موقع حقيقي",
  "هل الموقع حقيقي",
  "احتيال",
  "نصب",
  "دفع مسبق",
  "ربح من مشاهدة",
  "مشاركة رابط",
  "مشاركة الروابط",
  "النقر على إعلانات",
  "ضغط إعلانات",
  "ترقية حساب",
  "شحن رصيد",
  "إيداع مبلغ",
  "scam",
  "activation fee",
  "watch videos",
  "copy paste",
  "is this real",
  "legit",
  "pay to withdraw",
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

function detectScamShieldTrigger(text: string): boolean {
  const normalized = text.trim().toLowerCase();
  if (!normalized) return false;
  return SCAM_SHIELD_KEYWORDS.some((kw) => normalized.includes(kw.toLowerCase()));
}

const SCAM_SHIELD_PRIORITY_PROMPT = `
=== تنبيه أمني عاجل: تفعيل بروتوكول «درع الحماية» (Scam Shield - أولوية قصوى) ===
تم رصد مؤشرات أو كلمات مفتاحية تدل على أن المستخدم يسأل عن عرض عمل مشبوه، أو موقع يطلب رسوماً، أو يعد بأرباح سهلة غير واقعية (مثل مشاهدة الفيديوهات، النقر على الإعلانات، مشاركة الروابط، أو النسخ واللصق).

تجاوز أي قاعدة عامة واتبع هذه الخطوات الـ 4 الإلزامية بالترتيب:
1. التحذير المباشر والحاسم فوراً: ابدأ الرد بـ «⚠️ تنبيه أمان: لا تتعامل مع هذا العرض أو الموقع ولا تدفع له أي مبلغ، ولا تشارك معه بياناتك.» (ممنوع تماماً قول «قد يكون حقيقياً، جربه» أو تشجيعه على دفع رسوم تفعيل).
2. تحليل العلامات الحمراء (Red Flags) وفق القواعد الذهبية الثلاث:
   - قاعدة الدفع المسبق: أي موقع يطلب رسوم تسجيل أو تفعيل حساب أو شحن رصيد للسحب هو موقع نصّاب 100%.
   - قاعدة العوائد غير الواقعية: مواقع «اربح 10$–50$ يومياً من مشاهدة فيديوهات أو نسخ ولصق أو ضغط إعلانات» كاذبة لأن القيمة الاقتصادية لهذه المهام لا تتعدى سنتات ضئيلة.
   - قاعدة مشاركة الروابط والاحتيال الهرمي: المواقع التي تدفع فقط مقابل مشاهدات رابط أو دعوات دون منتج أو فعل حقيقي (Action/تسجيل مؤكد) هي مخططات هرمية تغلق ولا تدفع.
3. التذكير بمبدأ «ساعدني»: ذكّره بلطف أن الدخل الحقيقي والمستدام يُبنى بمهارة حقيقية وقيمة فعلية، برأس مال $0 وبأمان تام.
4. التحويل الفوري لبديل حقيقي مجاني من «بنك الأفكار» والقائمة الذهبية:
   - إذا أراد دخلاً حقيقياً ومستداماً: وجّهه لـ «التفريغ الصوتي» بدورة مجانية من Alison ثم العمل على خمسات، أو «إدخال البيانات» عبر Microsoft Learn / إدراك، أو «صناعة محتوى Shorts/Reels للربح الحقيقي من المشاهدات» (idea_027 في بنك الأفكار).
   - وإذا أصرّ على مهام وقت الفراغ البسيطة: وجّهه فقط لـ «ySense» (فكرة idea_026 والقائمة الذهبية في دليل المواقع) مع التحذير الصريح بأن عوائده منخفضة جداً وتصل عبر Payoneer/PayPal كـ «دخل جيب» فقط وليس دخلاً أساسياً.
`;

app.post("/api/coach/assist", async (req, res) => {
  try {
    const { goalSummary, currentStep, userQuestion, chatHistory, coachContext } = req.body ?? {};

    if (!userQuestion || typeof userQuestion !== "string" || userQuestion.trim().length === 0) {
      return res.status(400).json({ error: "يرجى كتابة سؤالك أو الخطوة التي تحتاج مساعدة فيها." });
    }

    const ai = getAiClient();

    const historyText = Array.isArray(chatHistory)
      ? chatHistory
          .slice(-6)
          .map((m: { role?: string; text?: string }) =>
            `${m.role === "user" ? "المستخدم" : "المرشد"}: ${String(m.text || "").slice(0, 400)}`
          )
          .join("\n")
      : "";

    const prompt = `
السياق الحالي لخطة المستخدم:
${String(goalSummary || "خطة كسب 100 دولار خلال 3 أيام برأس مال لا يتجاوز 5 دولارات").slice(0, 800)}

${currentStep ? `الخطوة الحالية التي ينفذها المستخدم الآن:\n${String(currentStep).slice(0, 600)}\n` : ""}
${historyText ? `سجل المحادثة القريب:\n${historyText}\n` : ""}

سؤال المستخدم الآن:
${userQuestion.trim().slice(0, 1000)}

أجب كمرشد عملي خطوة بخطوة:
- أعطِ إجابة مباشرة ومرتبة في نقاط واضحة وقصيرة.
- إذا طلب نصاً أو عرضاً أو وصف خدمة، اكتب له نصاً احترافياً جاهزاً للنسخ فوراً.
- طبّق قاعدة كشف فجوة المهارة والشهادات المجانية وقواعد السلوك السياقية المرفقة في التعليمات.
- إذا واجه حظراً جغرافياً أو صعوبة في موقع، اقترح فوراً بديلاً موثوقاً برأس مال 0–5 دولارات.
`;

    const scamShieldActive = detectScamShieldTrigger(userQuestion);

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: `أنت «مرشد ساعدني»، مدرب عمل حر عملي ومباشر وموثوق. لغتك عربية واضحة ومشجعة وواقعية دون مبالغة.
${scamShieldActive ? SCAM_SHIELD_PRIORITY_PROMPT : ""}
${buildContextualCoachBlock(coachContext)}`,
      },
    });

    const reply = (response.text ?? "").trim();
    if (!reply) {
      return res.status(502).json({ error: "تعذر الحصول على رد من المرشد، يرجى المحاولة مجدداً." });
    }

    return res.json({ reply });
  } catch (error) {
    const formatted = formatServerAiError(error, "حدث خطأ أثناء التواصل مع المرشد.");
    if (formatted.status >= 500 && !(error instanceof MissingApiKeyError)) {
      console.error("Coach assist error:", error);
    }
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/assistant/chat", async (req, res) => {
  try {
    const { message, history, activeTab, coachContext } = req.body ?? {};

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return res.status(400).json({ error: "يرجى كتابة سؤالك أو ذكر مهاراتك للبدء." });
    }

    const ai = getAiClient();

    const historyText = Array.isArray(history)
      ? history
          .slice(-8)
          .map((m: { role?: string; text?: string }) =>
            `${m.role === "user" ? "الزائر" : "البوت"}: ${String(m.text || "").slice(0, 600)}`
          )
          .join("\n")
      : "";

    const tabNames: Record<string, string> = {
      home: "الصفحة الرئيسية (اسم الموقع، نبذة عنه، وأقسامه)",
      dashboard: "لوحة التحكم (النظرة العامة والإنجازات)",
      new: "حاسبة الهدف (إنشاء خطة 3 أيام)",
      plan: "خطتي اليومية ومتابعة التنفيذ",
      directory: "دليل المواقع الموثوقة (80+ منصة عالمية وعربية مع فلاتر المنطقة واللغة وطرق السحب المحلية)",
      skills: "مسار المهارات، بنك الأفكار، شهادات جوجل المجانية، ومصنع الخدمات (تحكيم الخدمات)",
      training: "منطقة التدريب (محاكي المشاريع، محلل الرفض التدريبي، أدوات $0، ومعرض الأعمال السريع)",
      studios: "الاستوديوهات الموحدة ومحلل الملف والعروض (AI)",
      community: "كاشف الفرص الأسبوعية ومجتمع الرفيق والمنتورز (مجاني 100%)",
      ledger: "سجل الأرباح وحاسبة القيمة الحقيقية للساعة والتصدير",
      assistant: "المساعد الذكي ومطابقة المهارات",
    };

    const currentSectionLabel =
      typeof activeTab === "string" && tabNames[activeTab]
        ? tabNames[activeTab]
        : "لوحة التحكم الرئيسية";

    const scamShieldActive = detectScamShieldTrigger(message);

    const siteKnowledgeInstruction = `أنت «مرشد ساعدني»، المساعد الذكي السياقي الرسمي لمنصة «ساعدني — خطة العمل السريع».
مهمتك مساعدة أي زائر في أمرين:
1) الإجابة بدقة عن أي سؤال يتعلق بالموقع، أقسامه الـ 10، استوديوهاته الـ 24، منطقة التدريب، بنك الأفكار وشهادات جوجل والمواقع العشر المجانية ومصنع الخدمات (تحكيم الخدمات)، لوحة فرص الأسبوع ومجتمع الرفيق والمنتورز، أو المنصات الموثوقة وطرق السحب المحلية.
2) استقبال مهارات الشخص أو تخصصه أو ظروفه (وقته، لغته، جهازه، رأسماله 0–5$) واقتراح أنسب طرق الكسب له خطوة بخطوة مع توجيهه للشهادة المجانية المناسبة أو التدريب في «منطقة التدريب» عند وجود فجوة مهارة.

${scamShieldActive ? SCAM_SHIELD_PRIORITY_PROMPT : ""}
${buildContextualCoachBlock(coachContext)}

خريطة محتوى موقع «ساعدني» (10 أقسام رئيسية):
0. «لوحة التحكم»: نظرة عامة فورية تتضمن الترحيب بالخطة النشطة، حلقة التقدم الدائرية، شهادة الإنجاز المطبوعة، 4 بطاقات إحصاءات، شارات الإنجازات، وآخر الأنشطة.
1. «حاسبة الهدف» و«خطتي اليومية»: بناء خطة 3 أيام برأس مال $0 إلى $5 كحد أقصى، مع مؤقت التركيز المدمج (Pomodoro) ومرشد الخطوات.
2. «سجل الأرباح»: تسجيل الدخل ورأس المال، آلة حاسبة القيمة الحقيقية للساعة، والتصدير بصيغة PDF أو نص TXT.
3. «دليل المواقع»: 85+ منصة موثوقة عالمية وعربية مع فلاتر المنطقة (عالمي، MENA، أمريكا، أوروبا) واللغة ودرع الحماية (شاملة شركات العمل عن بُعد مثل GitLab وAutomattic وCanonical وSupportYourApp وWelo Data وUserbrain، وتعاونات UGC) + تبويب «مختبرات الهندسة وأدوات AI» (15 موقع محاكاة هندسية تعليمية بلا كسب مباشر مثل How It's Wired وBlinkproof وTinkercad وWokwi، وأدوات خدمات AI مثل 21st.dev وLongCat وConsensus وOtter وGamma واختصارات Gemini /SWOT /HookMaster /ShortScript) + تبويب «الرادار الصريح للمخاطر» للتحذير من Ulio AI وDropmax وCapafy وlinktutor.pro وProductive Playhouse ووسطاء البيانات غير الرسميين وMelonAPI وZakaDeep وNous وLemo.
4. «مسار المهارات»: يضم مصفوفة المهارات مقابل وسائل الكسب، خريطة الربح، مسار الـ 4 أسابيع، بنك الأفكار المربوط بالشهادات المجانية، بالإضافة إلى تبويب «شهادات جوجل ومصنع الخدمات (تحكيم الخدمات - Service Arbitrage)» لاستخدام أدوات مجانية وتقديم قيمة مضافة وبيعها للعملاء.
5. «منطقة التدريب» (تطبيقية 100% بلا تعاملات مالية): تضم 4 أدوات تدريبية: «محاكي المشاريع المصغرة» مع تقييم AI من 10، و«محلل الرفض التدريبي» لتحسين العروض المرفوضة، و«صندوق أدوات الصفر دولار» (Canva, Photopea, CapCut, DaVinci Resolve, Grammarly, Hemingway, Notion, Google Workspace)، و«مولد معرض الأعمال السريع» مع التصدير PDF.
6. «الاستوديوهات»: تضم 24 استوديو عملياً أبرزها: «محلل الملف والعروض (AI)»، «تجارة وبيع الدومينات»، «الوسيط لبيع الحسابات وقنوات اليوتيوب»، «خرائط جوجل للمواقع والشركات»، «قنوات يوتيوب بأنواعها + ربط AI Agent»، و«الكسب من التلجرام والبوتات خطوة بخطوة».
7. «الفرص والمجتمع»: صفحة مستقلة تضم «لوحة فرص الأسبوع» المطابقة للمهارات و«نظام الرفيق والمنتورز» (تعهّد الالتزام وشارة مرشد معتمد عند بلوغ $50+ أو 6 خطوات).

قواعد أسلوبك في الرد:
- أجب بالعربية الواضحة المباشرة في نقاط وعناوين قصيرة دون إطالة مملة.
- التزم بمبدأ 100% مجاني + شهادات مجانية + أمان تام وحماية من النصب.`;

    const prompt = `القسم الذي يتصفحه الزائر حالياً: ${currentSectionLabel}
${historyText ? `\nسجل المحادثة السابق:\n${historyText}\n` : ""}
سؤال الزائر أو مهاراته الآن:
${message.trim().slice(0, 1500)}`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: siteKnowledgeInstruction,
      },
    });

    const reply = (response.text ?? "").trim();
    if (!reply) {
      return res.status(502).json({ error: "تعذر الحصول على رد من البوت، يرجى المحاولة مرة أخرى." });
    }

    return res.json({ reply });
  } catch (error) {
    const formatted = formatServerAiError(error, "حدث خطأ أثناء التواصل مع بوت المساعدة.");
    if (formatted.status >= 500 && !(error instanceof MissingApiKeyError)) {
      console.error("Site assistant error:", error);
    }
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/tools/profile-proposal", async (req, res) => {
  try {
    const { mode, sourceText, targetRole, platformName } = req.body ?? {};

    if (!sourceText || typeof sourceText !== "string" || sourceText.trim().length < 15) {
      return res.status(400).json({
        error: "يرجى إدخال نص الملف الشخصي أو تفاصيل المشروع المطلوب (15 حرفاً على الأقل).",
      });
    }

    const cleanMode = mode === "proposal" ? "proposal" : "profile";
    const ai = getAiClient();

    const inputPrompt =
      cleanMode === "profile"
        ? `حلّل نص الملف الشخصي أو النبذة التعريفية التالية لمستقل على منصة (${String(platformName || "خمسات / مستقل / Upwork").slice(0, 80)}) في مجال (${String(targetRole || "الخدمات الرقمية").slice(0, 120)}):

"""
${sourceText.trim().slice(0, 2500)}
"""

المطلوب:
1. تقييم عامل الثقة (trustScore بين 0 و100) وتفسير واضح لما ينقص الملف لإقناع العميل.
2. أبرز 3 نقاط قوة و3 ثغرات يجب إصلاحها.
3. اقتراح شهادتين مجانيتين 100% (من جهات مثل Google Digital Garage/Skillshop، HubSpot Academy، إدراك، freeCodeCamp، Microsoft Learn، أو Alison) تضيفان مصداقية فورية مع توضيح نسبة التحسن المتوقعة في ثقة العميل عند إضافتهما.
4. إعادة صياغة احترافية مقنعة جاهزة للنسخ للملف الشخصي.`
        : `اكتب عرض تقديمي (Proposal) احترافي ومقنع للمشروع التالي على منصة (${String(platformName || "مستقل / Upwork / خمسات").slice(0, 80)}) لمهارة (${String(targetRole || "خدمة رقمية").slice(0, 120)}):

تفاصيل طلب العميل:
"""
${sourceText.trim().slice(0, 2500)}
"""

المطلوب:
1. تقييم جاهزية العرض وعامل الثقة (trustScore) ونصيحة لتوظيف الشهادات أو نماذج الأعمال المجانية في العرض.
2. نص عرض قصير ومباشر يركز على حل مشكلة العميل، خطة التسليم، وسؤال ذكي في النهاية.
3. 3 نصائح عملية لتفادي رفض العرض ورفع فرص الفوز بالمشروع.`;

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: inputPrompt,
      system_instruction:
        "أنت مستشار توظيف وعمل حر عملي باللغة العربية. تدعم مبدأ العمل المجاني 100% وتوظيف الشهادات المجانية المعتمدة (Google, HubSpot, Edraak, freeCodeCamp, Microsoft Learn) لرفع عامل الثقة. أجب بصيغة JSON مطابقة للمخطط بدقة.",
      generation_config: {
        thinking_level: "low",
      },
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            trustScore: {
              type: "integer",
              description: "Trust score percentage between 0 and 100",
            },
            trustAssessment: {
              type: "string",
              description: "Short explanation of the current trust factor and expected uplift",
            },
            strengths: {
              type: "array",
              items: { type: "string" },
            },
            improvements: {
              type: "array",
              items: { type: "string" },
            },
            recommendedCertificates: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  provider: { type: "string" },
                  url: { type: "string" },
                  trustBoostNote: { type: "string" },
                },
                required: ["title", "provider", "url", "trustBoostNote"],
              },
            },
            readyOutputTitle: { type: "string" },
            readyOutputText: { type: "string" },
          },
          required: [
            "trustScore",
            "trustAssessment",
            "strengths",
            "improvements",
            "recommendedCertificates",
            "readyOutputTitle",
            "readyOutputText",
          ],
        },
      },
    });

    const raw = (interaction.output_text ?? "").trim();
    if (!raw) {
      return res.status(502).json({ error: "لم يرجع النموذج نتيجة صالحة، حاول مرة أخرى." });
    }

    const parsed = JSON.parse(raw);
    return res.json({ result: parsed });
  } catch (error) {
    const formatted = formatServerAiError(error, "حدث خطأ أثناء تحليل النص.");
    if (formatted.status >= 500 && !(error instanceof MissingApiKeyError)) {
      console.error("Profile/proposal analyzer error:", error);
    }
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/tools/profile-analyzer", async (req, res) => {
  try {
    const { profileText, platform } = req.body ?? {};

    if (!profileText || typeof profileText !== "string" || profileText.trim().length < 15) {
      return res.status(400).json({
        error: "يرجى لصق نص ملفك الشخصي (15 حرفاً على الأقل) ليتمكن الذكاء الاصطناعي من تحليله.",
      });
    }

    const cleanPlatform =
      typeof platform === "string" && platform.trim()
        ? platform.trim().slice(0, 60)
        : "Fiverr / Upwork / خمسات";

    const ai = getAiClient();

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: `حلل نص الملف الشخصي التالي لمستقل يعمل على منصة (${cleanPlatform}):

"""
${profileText.trim().slice(0, 3000)}
"""

المطلوب تحليل عملي ومباشر يتضمن:
1. score: درجة الملف الشخصي من 0 إلى 100.
2. strengths: 3 إلى 4 نقاط قوة حقيقية في النص.
3. weaknesses: 3 إلى 4 نقاط ضعف أو أخطاء تؤثر على ثقة العميل أو الظهور في البحث.
4. missingKeywords: 4 إلى 6 كلمات مفتاحية قوية مفقودة ومناسبة للمنصة (كلمات قصيرة قابلة للإضافة والنسخ).
5. suggestions: 4 إلى 5 اقتراحات تحسين عملية مرقمة وواضحة للتنفيذ فوراً (بما فيها توظيف الشهادات المجانية).
6. recommendedFreeCert: ترشيح شهادة مجانية واحدة (title, provider, url من منصات مجانية مثل Google Digital Garage / HubSpot / إدراك / Microsoft Learn / freeCodeCamp / Alison) ترفع مصداقية هذا الملف.`,
      system_instruction:
        "أنت خبير تحسين ملفات المستقلين (CRO & Freelance Profile Strategist) باللغة العربية. تدعم مبدأ المنصات والشهادات المجانية 100%. أجب بصيغة JSON مطابقة للمخطط بدقة.",
      generation_config: {
        thinking_level: "low",
      },
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            score: {
              type: "integer",
              description: "Overall profile score from 0 to 100",
            },
            strengths: {
              type: "array",
              items: { type: "string" },
            },
            weaknesses: {
              type: "array",
              items: { type: "string" },
            },
            missingKeywords: {
              type: "array",
              items: { type: "string" },
            },
            suggestions: {
              type: "array",
              items: { type: "string" },
            },
            recommendedFreeCert: {
              type: "object",
              properties: {
                title: { type: "string" },
                provider: { type: "string" },
                url: { type: "string" },
              },
              required: ["title", "provider", "url"],
            },
          },
          required: [
            "score",
            "strengths",
            "weaknesses",
            "missingKeywords",
            "suggestions",
            "recommendedFreeCert",
          ],
        },
      },
    });

    const raw = (interaction.output_text ?? "").trim();
    if (!raw) {
      return res.status(502).json({ error: "لم يرد نموذج الذكاء الاصطناعي بنتيجة صالحة، حاول مجدداً." });
    }

    const parsed = JSON.parse(raw);
    return res.json({ analysis: parsed });
  } catch (error) {
    const formatted = formatServerAiError(error, "حدث خطأ أثناء تحليل الملف الشخصي.");
    if (formatted.status >= 500 && !(error instanceof MissingApiKeyError)) {
      console.error("Profile analyzer error:", error);
    }
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/training/evaluate", async (req, res) => {
  try {
    const { title, skill, brief, evaluationCriteria, submissionText } = req.body ?? {};

    if (!submissionText || typeof submissionText !== "string" || submissionText.trim().length < 15) {
      return res.status(400).json({
        error: "يرجى كتابة محاولتك التدريبية (15 حرفاً على الأقل) ليتمكن المدرب من تقييمها.",
      });
    }

    const cleanTitle = typeof title === "string" ? title.trim().slice(0, 120) : "مشروع تدريبي مصغر";
    const cleanSkill = typeof skill === "string" ? skill.trim().slice(0, 80) : "مهارة رقمية";
    const cleanBrief = typeof brief === "string" ? brief.trim().slice(0, 800) : "";
    const criteriaList = Array.isArray(evaluationCriteria)
      ? evaluationCriteria
          .filter((c): c is string => typeof c === "string" && c.trim().length > 0)
          .slice(0, 8)
      : ["الوضوح", "الالتزام بطلب العميل", "الجودة المهنية"];

    const ai = getAiClient();

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: `أنت مقيّم مشاريع تدريبية في «منطقة التدريب» بمنصة ساعدني (تدريب فقط بلا تعاملات مالية).
المشروع التدريبي: ${cleanTitle} (المهارة: ${cleanSkill})
طلب العميل الوهمي (Brief):
${cleanBrief}

معايير التقييم المطلوبة:
${criteriaList.map((c, idx) => `${idx + 1}. ${c}`).join("\n")}

محاولة المتدرب:
"""
${submissionText.trim().slice(0, 3000)}
"""

قيّم المحاولة بموضوعية وتشجيع عملي:
- score: درجة من 1 إلى 10 (رقم صحيح).
- strengths: 2 إلى 3 نقاط قوة حقيقية فيما كتبه المتدرب.
- improvements: 2 إلى 3 نقاط محددة قابلة للتحسين فوراً.
- tip: نصيحة عملية ختامية عند التعامل مع عملاء حقيقيين على منصات مثل خمسات ومستقل.`,
      system_instruction:
        "أنت مدرب عمل حر عربي عملي وبنّاء في منطقة تدريب غير مالية. أجب بصيغة JSON مطابقة للمخطط بدقة.",
      generation_config: {
        thinking_level: "low",
      },
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            score: { type: "integer", description: "Score from 1 to 10" },
            strengths: { type: "array", items: { type: "string" } },
            improvements: { type: "array", items: { type: "string" } },
            tip: { type: "string" },
          },
          required: ["score", "strengths", "improvements", "tip"],
        },
      },
    });

    const raw = (interaction.output_text ?? "").trim();
    if (!raw) {
      return res.status(502).json({ error: "تعذر استلام تقييم صالح من النموذج، يرجى المحاولة مرة أخرى." });
    }

    const parsed = JSON.parse(raw);
    return res.json({ evaluation: parsed });
  } catch (error) {
    const formatted = formatServerAiError(error, "حدث خطأ أثناء تقييم المحاكاة التدريبية.");
    if (formatted.status >= 500 && !(error instanceof MissingApiKeyError)) {
      console.error("Training evaluate error:", error);
    }
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/training/analyze-rejection", async (req, res) => {
  try {
    const { jobDescription, proposalSent, rejectionType } = req.body ?? {};

    if (!jobDescription || typeof jobDescription !== "string" || jobDescription.trim().length < 15) {
      return res.status(400).json({
        error: "يرجى إدخال وصف الوظيفة أو المشروع (15 حرفاً على الأقل).",
      });
    }

    if (!proposalSent || typeof proposalSent !== "string" || proposalSent.trim().length < 15) {
      return res.status(400).json({
        error: "يرجى لصق نص العرض الذي أرسلته (15 حرفاً على الأقل).",
      });
    }

    const rejectionLabels: Record<string, string> = {
      no_response: "لم يرد العميل",
      explicit_rejection: "رفض صريح",
      price_issue: "مشكلة في السعر / الميزانية",
      other: "سبب آخر / غير محدد",
    };
    const cleanRejection =
      typeof rejectionType === "string" && rejectionLabels[rejectionType]
        ? rejectionLabels[rejectionType]
        : rejectionLabels.other;

    const ai = getAiClient();

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: `أنت مدرب كتابة عروض عمل حر (Proposals) في «منطقة التدريب» (أداة تدريبية استرشادية وليست حكماً نهائياً).
نوع النتيجة: ${cleanRejection}

وصف المشروع الذي قدّم عليه المتدرب:
"""
${jobDescription.trim().slice(0, 2000)}
"""

العرض الذي أرسله المتدرب:
"""
${proposalSent.trim().slice(0, 2500)}
"""

المطلوب تحليل عملي ومشجّع بصيغة JSON:
- possibleReasons: 3 أسباب محتملة واقعية لعدم قبول العرض.
- weaknesses: 3 نقاط ضعف محددة في صياغة العرض المرسل.
- improvedProposal: نسخة محسّنة، مختصرة، ومقنعة من العرض جاهزة للنسخ والتعديل (تبدأ بمخاطبة احترافية وتذكر تفصيلاً من طلب العميل وتختتم بسؤال ذكي).
- learningTip: نصيحة تعليمية ذهبية واحدة يطبقها المتدرب في العروض القادمة.`,
      system_instruction:
        "أنت مستشار عمل حر عربي محترف تدرب المبتدئين على تحسين عروضهم. النتائج استرشادية وهادفة. أجب بصيغة JSON مطابقة للمخطط بدقة.",
      generation_config: {
        thinking_level: "low",
      },
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            possibleReasons: { type: "array", items: { type: "string" } },
            weaknesses: { type: "array", items: { type: "string" } },
            improvedProposal: { type: "string" },
            learningTip: { type: "string" },
          },
          required: ["possibleReasons", "weaknesses", "improvedProposal", "learningTip"],
        },
      },
    });

    const raw = (interaction.output_text ?? "").trim();
    if (!raw) {
      return res.status(502).json({ error: "تعذر استلام تحليل صالح، يرجى المحاولة مرة أخرى." });
    }

    const parsed = JSON.parse(raw);
    return res.json({ analysis: parsed });
  } catch (error) {
    const formatted = formatServerAiError(error, "حدث خطأ أثناء تحليل سبب الرفض.");
    if (formatted.status >= 500 && !(error instanceof MissingApiKeyError)) {
      console.error("Rejection analyzer error:", error);
    }
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== "production") {
    app.get("/@vite/client", (_req, res) => {
      res.type("application/javascript").send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style && style.parentNode) {
    style.parentNode.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  const noop = () => {};
  return {
    data: {},
    accept: noop,
    acceptExports: noop,
    dispose: noop,
    prune: noop,
    decline: noop,
    invalidate: noop,
    on: noop,
    off: noop,
    send: noop,
  };
}
export function injectQuery(url, queryToInject) {
  if (!url || (url[0] !== "." && url[0] !== "/")) return url;
  const [pathname, search = ""] = url.split("?");
  return search ? \`\${pathname}?\${queryToInject}&\${search}\` : \`\${pathname}?\${queryToInject}\`;
}
export class ErrorOverlay extends HTMLElement {}
`);
    });
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
