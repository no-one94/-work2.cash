import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Calculator,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  ExternalLink,
  MessageSquare,
  Send,
  ShieldAlert,
  Users,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const TG_CHECKS_KEY = "saedni_telegram_checks_v1";

interface StageDef {
  id: number;
  shortAr: string;
  shortEn: string;
  titleAr: string;
  titleEn: string;
}

const STAGES: StageDef[] = [
  {
    id: 1,
    shortAr: "كل طرق الكسب",
    shortEn: "All Earning Ways",
    titleAr: "1. كل طرق الكسب الحقيقية من التلجرام (قنوات، مجموعات، خدمات، وبوتات)",
    titleEn: "1. Every Legitimate Way to Earn on Telegram",
  },
  {
    id: 2,
    shortAr: "القنوات والمجموعات",
    shortEn: "Channels & VIP",
    titleAr: "2. استراتيجية الربح من المجموعات والقنوات (من 0 حتى VIP والإعلانات)",
    titleEn: "2. Monetizing Channels, VIP Groups & Community Management",
  },
  {
    id: 3,
    shortAr: "صناعة البوتات",
    shortEn: "How Bots Work",
    titleAr: "3. طريقة عمل البوتات على التلجرام خطوة بخطوة (@BotFather إلى الإطلاق)",
    titleEn: "3. Step-by-Step Guide to Building Telegram Bots",
  },
  {
    id: 4,
    shortAr: "مولد كود البوت",
    shortEn: "Bot Code Builder",
    titleAr: "4. مولّد كود بايثون وأوامر BotFather الجاهزة حسب نوع البوت",
    titleEn: "4. Ready Python Bot Code & BotFather Commands Generator",
  },
  {
    id: 5,
    shortAr: "حاسبة الأرباح",
    shortEn: "Profit Planner",
    titleAr: "5. حاسبة عوائد التلجرام (اشتراكات VIP + منتجات + برمجة البوتات)",
    titleEn: "5. Telegram Earnings Calculator (VIP + Digital + Bot Clients)",
  },
  {
    id: 6,
    shortAr: "الحماية والنصب",
    shortEn: "Anti-Scam Rules",
    titleAr: "6. تحذيرات بوتات الاحتيال وقائمة الأمان الإلزامية",
    titleEn: "6. Avoiding Telegram Scams & Security Checklist",
  },
];

interface TgMethod {
  id: string;
  labelAr: string;
  labelEn: string;
  capitalAr: string;
  capitalEn: string;
  potentialAr: string;
  potentialEn: string;
  howAr: string;
  howEn: string;
  stepsAr: string[];
  stepsEn: string[];
}

const TG_METHODS: TgMethod[] = [
  {
    id: "bots_service",
    labelAr: "برمجة وبيع البوتات ($35–$200)",
    labelEn: "Build & Sell Bots ($35–$200)",
    capitalAr: "رأسمال $0",
    capitalEn: "$0 Capital",
    potentialAr: "$35 – $200 للبوت الواحد",
    potentialEn: "$35 – $200 per client bot",
    howAr:
      "أسرع طريقة برأس مال $0: تصمم بوتات تيليجرام لخدمة العملاء (AI مع Gemini)، أو بوت كتالوج سلع/حجوزات للمتاجر والعيادات، أو بوت إدارة المجموعات المدفوعة وتبيعها على خمسات ومستقل وUpwork.",
    howEn:
      "Fastest $0 path: build AI support bots, booking/store catalogs, or VIP membership bots for companies on Fiverr/Upwork/Mostaql.",
    stepsAr: [
      "أنشئ 2 بوت عرض تجريبي مجاناً عبر @BotFather + n8n أو Python.",
      "صوّر فيديو 45 ثانية يشرح كيف يرد البوت أو يستلم الطلبات فوراً.",
      "انشر خدمتك في خمسات ومستقل أو اعرضها على متاجر السوشيال ميديا.",
    ],
    stepsEn: [
      "Build 2 live demo bots via @BotFather + n8n or Python.",
      "Record a crisp 45s screen demo showing instant replies or order intake.",
      "Offer the setup package to online stores and content creators.",
    ],
  },
  {
    id: "vip_groups",
    labelAr: "مجموعات وقنوات VIP المدفوعة",
    labelEn: "Paid VIP Groups & Channels",
    capitalAr: "رأسمال $0",
    capitalEn: "$0 Capital",
    potentialAr: "$5 – $25/عضو شهرياً",
    potentialEn: "$5 – $25 / member monthly",
    howAr:
      "تأسيس مجموعة خاصة أو قناة مقفلة تقدم قيمة مستمرة (تعلّم لغة، ملخصات جامعية، متابعة التزام، صفقات/وظائف منتقاة، أو شروحات تقنية) باشتراك شهري أو وصول مدى الحياة.",
    howEn:
      "Run a private paid community offering ongoing curated value (language drills, exam notes, job alerts, or coding mentorship).",
    stepsAr: [
      "ابدأ بقناة عامة مجانية تجذب المهتمين بمحتوى يومي حقيقي.",
      "اربط الاشتراك عبر Payhip أو بوت InviteMember / Telegram Stars لمنح رابط دعوة لمرة واحدة.",
      "تأكد أن القيمة الأسبوعية داخل VIP تستحق التجديد التلقائي.",
    ],
    stepsEn: [
      "Grow a free public channel first with helpful daily posts.",
      "Gate VIP access using Payhip one-time invite links, InviteMember, or Telegram Stars.",
      "Deliver consistent weekly resources so members renew gladly.",
    ],
  },
  {
    id: "digital_affiliate",
    labelAr: "بيع السلع الرقمية والأفلييت",
    labelEn: "Digital Products & Affiliates",
    capitalAr: "رأسمال $0",
    capitalEn: "$0 Capital",
    potentialAr: "$15 – $150+ أسبوعياً",
    potentialEn: "$15 – $150+ weekly",
    howAr:
      "تحويل القناة إلى متجر هادئ يبيع قوالب Excel أو سيرة ذاتية أو ملخصات PDF على Payhip، أو يرشح أدوات وتخفيضات موثوقة بروابط تسويق بالعمولة دون إزعاج.",
    howEn:
      "Use your niche channel to sell Payhip templates/PDFs or recommend trusted tools & deals via transparent affiliate links.",
    stepsAr: [
      "انشر 4 منشورات تعليمية مجانية مقابل منشور عرض واحد (قاعدة 80/20).",
      "استخدم الأزرار المدمجة (Inline URL Buttons) تحت المنشور لزيادة النقرات لرابط Payhip.",
      "ثبّت رسالة في أعلى القناة توضح كل منتجاتك أو خدماتك.",
    ],
    stepsEn: [
      "Follow the 80/20 rule: 4 free value posts per 1 product offer.",
      "Attach clean Inline URL buttons directly below posts for higher clicks.",
      "Pin a master welcome guide linking to your store & services.",
    ],
  },
  {
    id: "tg_ads_stars",
    labelAr: "عوائد إعلانات تيليجرام (50%) وStars",
    labelEn: "Telegram 50% Ad Share & Stars",
    capitalAr: "تتطلب 1,000+ مشترك",
    capitalEn: "Requires 1,000+ subs",
    potentialAr: "50% عائد إعلانات + تبرعات النجوم",
    potentialEn: "50% ad revenue share + Stars",
    howAr:
      "تشارك تيليجرام 50% من عوائد الإعلانات التي تظهر في القنوات العامة الكبيرة (أكثر من 1,000 مشترك في الدول المؤهلة عبر Toncoin/Fragment)، كما يمكن تفعيل التفاعل المدفوع عبر Telegram Stars.",
    howEn:
      "Public channels with 1,000+ subscribers in eligible regions earn 50% of Telegram ad revenue, plus paid reactions/content via Telegram Stars.",
    stepsAr: [
      "اجعل القناة عامة (Public) بمحتوى أصلي عالي التفاعل وتجاوز 1,000 مشترك حقيقي.",
      "ادخل إلى إعدادات القناة ← Statistics / Monetization لمتابعة الأهلية.",
      "تذكر أن هذا الدخل يبدأ بعد النمو، فلا تعتمد عليه في أول شهر وابدأ ببيع المنتجات/الخدمات.",
    ],
    stepsEn: [
      "Keep your channel public with high organic views past 1,000 subscribers.",
      "Monitor eligibility under Channel Settings -> Statistics / Monetization.",
      "Combine with Payhip/services early since ad share requires existing scale.",
    ],
  },
  {
    id: "community_admin",
    labelAr: "إدارة المجموعات والقنوات للغير",
    labelEn: "Group & Channel Management",
    capitalAr: "رأسمال $0",
    capitalEn: "$0 Capital",
    potentialAr: "$50 – $200/شهر لكل عميل",
    potentialEn: "$50 – $200/mo per client",
    howAr:
      "الكثير من المتاجر والمجتمعات والمدربين لديهم مجموعات تيليجرام مزدحمة بالسبام والأسئلة المكررة. تتولى أنت تنظيم المجموعة، تركيب بوتات الحماية (مثل Rose/Combot)، وجدولة المنشورات.",
    howEn:
      "Businesses and creators pay monthly for moderating spam, configuring protection bots (Rose/Combot), answering FAQs, and scheduling posts.",
    stepsAr: [
      "تعلّم إعداد صلاحيات المشرفين وبوتات منع الروابط والسبام خلال ساعة واحدة.",
      "قدّم عرض «إدارة وحماية مجتمعك على تيليجرام + جدولة يومية» على مستقل وخمسات.",
      "توسّع لإدارة 3–4 مجتمعات في وقت واحد بساعة يومياً.",
    ],
    stepsEn: [
      "Master admin permissions and anti-spam bot setup in 1 hour.",
      "Pitch a monthly 'Community Moderation + Content Scheduling' retainer.",
      "Manage 3–4 client communities cleanly in ~1 hour per day.",
    ],
  },
];

const BOT_TEMPLATES: Record<
  "store" | "ai_support" | "vip_group" | "booking",
  {
    labelAr: string;
    labelEn: string;
    commandsText: string;
    pythonCode: string;
  }
> = {
  store: {
    labelAr: "بوت متجر وعرض سلع رقمية أو مادية",
    labelEn: "Store & Digital Products Catalog Bot",
    commandsText: `start - عرض القائمة الرئيسية والترحيب\ncatalog - استعراض المنتجات والأسعار\norder - رابط الطلب الفوري أو التواصل\nsupport - التحدث مع خدمة العملاء`,
    pythonCode: `import os
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update
from telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes

TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
STORE_URL = "https://payhip.com/your-store"

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    keyboard = [
        [InlineKeyboardButton("تصفح المنتجات والأسعار", url=STORE_URL)],
        [InlineKeyboardButton("طلب خاص / استفسار", callback_data="help")],
    ]
    await update.message.reply_text(
        "مرحباً بك في متجرنا! اختر من الأزرار التالية للطلب الفوري:",
        reply_markup=InlineKeyboardMarkup(keyboard),
    )

async def catalog(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        f"أحدث المنتجات المتوفرة الآن عبر الرابط المباشر:\\n{STORE_URL}"
    )

app = ApplicationBuilder().token(TOKEN).build()
app.add_handler(CommandHandler("start", start))
app.add_handler(CommandHandler("catalog", catalog))
app.run_polling()`,
  },
  ai_support: {
    labelAr: "بوت رد ذكي بالذكاء الاصطناعي (Gemini + Telegram)",
    labelEn: "AI Customer Support Bot (Gemini + Telegram)",
    commandsText: `start - بدء المحادثة مع المساعد الذكي\nfaq - الأسئلة الشائعة للشركة\nhuman - تحويل لموظف بشري`,
    pythonCode: `import os
from google import genai
from telegram import Update
from telegram.ext import ApplicationBuilder, CommandHandler, MessageHandler, filters, ContextTypes

TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
ai = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("أهلاً بك! اكتب استفسارك وسأرد عليك فوراً.")

async def reply_ai(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_text = update.message.text or ""
    res = ai.models.generate_content(
        model="gemini-2.5-flash",
        contents=f"أنت موظف دعم عملاء مهذب ومختصر. أجب عن: {user_text}",
    )
    await update.message.reply_text(res.text or "شكراً لتواصلك، سيتابع معك فريقنا.")

app = ApplicationBuilder().token(TOKEN).build()
app.add_handler(CommandHandler("start", start))
app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, reply_ai))
app.run_polling()`,
  },
  vip_group: {
    labelAr: "بوت إدارة الاشتراكات الخاصة (VIP Links)",
    labelEn: "VIP Membership & One-Time Invite Bot",
    commandsText: `start - تفاصيل الاشتراك والمزايا\njoin - الحصول على رابط الدخول بعد الدفع\nstatus - التحقق من حالة اشتراكك`,
    pythonCode: `import os
from telegram import Update
from telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes

TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
VIP_CHAT_ID = int(os.environ["VIP_GROUP_CHAT_ID"])
ACTIVE_CODES = {"VIP-2026-01", "VIP-2026-02"}  # تحقّق عبر قاعدة بيانات حقيقية في الإنتاج

async def join(update: Update, context: ContextTypes.DEFAULT_TYPE):
    code = context.args[0] if context.args else ""
    if code not in ACTIVE_CODES:
        await update.message.reply_text("أرسل: /join متبوعاً بكود التفعيل المستلم بعد الدفع.")
        return
    invite = await context.bot.create_chat_invite_link(
        chat_id=VIP_CHAT_ID, member_limit=1
    )
    await update.message.reply_text(f"رابط دخولك الخاص (لشخص واحد): {invite.invite_link}")

app = ApplicationBuilder().token(TOKEN).build()
app.add_handler(CommandHandler("join", join))
app.run_polling()`,
  },
  booking: {
    labelAr: "بوت حجز مواعيد للعيادات والشركات",
    labelEn: "Appointment Booking Bot for Businesses",
    commandsText: `start - حجز موعد جديد\nservices - قائمة الخدمات والأوقات\nlocation - موقعنا على خرائط جوجل`,
    pythonCode: `import os
from telegram import Update
from telegram.ext import ApplicationBuilder, CommandHandler, MessageHandler, filters, ContextTypes

TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
ADMIN_CHAT_ID = int(os.environ["ADMIN_CHAT_ID"])

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("لحجز موعد أرسل: الاسم + اليوم المفضل + رقم الهاتف.")

async def forward_booking(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user = update.effective_user
    text = update.message.text or ""
    await context.bot.send_message(
        chat_id=ADMIN_CHAT_ID,
        text=f"طلب حجز جديد من {user.full_name} (@{user.username}):\\n{text}",
    )
    await update.message.reply_text("تم استلام طلب الموعد بنجاح، سنتواصل معك للتأكيد!")

app = ApplicationBuilder().token(TOKEN).build()
app.add_handler(CommandHandler("start", start))
app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, forward_booking))
app.run_polling()`,
  },
};

const TG_SAFETY_CHECKLIST = [
  {
    id: "tg_no_token_leak",
    textAr: "حفظت Bot Token في متغير بيئة (.env) ولم أشاركه في أي محادثة أو كود عام على GitHub.",
    textEn: "Stored Bot Token securely in environment variables (.env) — never hardcoded or leaked.",
  },
  {
    id: "tg_no_gmail_farm",
    textAr: "تجنبت تماماً بوتات الاحتيال مثل «إنشاء حسابات Gmail»، «الربح من الإحالة بدون منتج»، أو إيداع أموال التداول.",
    textEn: "Avoided scam bots (Gmail farming, empty referral cash bots, fake crypto deposit traps).",
  },
  {
    id: "tg_privacy_2fa",
    textAr: "فعّلت التحقق بخطوتين (Cloud Password 2FA) في حسابي على تيليجرام لحماية قنواتي ومجموعاتي من السرقة.",
    textEn: "Enabled Telegram 2-Step Verification (Cloud Password) to prevent channel hijacking.",
  },
  {
    id: "tg_written_deal",
    textAr: "عند بيع بوت أو إدارة مجموعة، أوثّق المتطلبات والدفعات عبر منصة عمل حر أو اتفاق مكتوب واضح.",
    textEn: "Always use freelance escrow or clear milestone terms when selling custom bots or admin services.",
  },
];

export const TelegramEarningStudio: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  const [activeStage, setActiveStage] = useState(1);
  const [selectedMethodId, setSelectedMethodId] = useState("bots_service");
  const [botType, setBotType] = useState<keyof typeof BOT_TEMPLATES>("store");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Calculator
  const [vipMembers, setVipMembers] = useState(25);
  const [vipMonthlyFee, setVipMonthlyFee] = useState(8);
  const [botClients, setBotClients] = useState(2);
  const [avgBotPrice, setAvgBotPrice] = useState(65);
  const [channelMonthlySales, setChannelMonthlySales] = useState(60);

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(TG_CHECKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(TG_CHECKS_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectedMethod =
    TG_METHODS.find((m) => m.id === selectedMethodId) ?? TG_METHODS[0];
  const selectedTemplate = BOT_TEMPLATES[botType];

  const vipMonthlyTotal = Math.round(vipMembers * vipMonthlyFee * 100) / 100;
  const botsTotal = Math.round(botClients * avgBotPrice * 100) / 100;
  const combinedTotal = Math.round((vipMonthlyTotal + botsTotal + channelMonthlySales) * 100) / 100;

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const currentStage = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <section className="card p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
              <Send className="w-4 h-4" />
              <span>
                {t(
                  "الربح من التلجرام: قنوات · مجموعات VIP · صناعة وبيع البوتات · $0",
                  "Telegram Monetization: Channels · VIP Groups · Custom Bots · $0"
                )}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t(
                "الدليل الشامل للكسب من التلجرام وبناء البوتات خطوة بخطوة",
                "Complete Telegram Channels, Groups & Bot Development Playbook"
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {t(
                "اكتشف كل طرق الربح الحقيقية من التلجرام — من إدارة القنوات والمجموعات المدفوعة وتقاسم العوائد 50% حتى برمجة وبيع البوتات الذكية بـ @BotFather وPython أو n8n.",
                "Learn every real Telegram income stream: niche channels, paid VIP groups, 50% ad revenue, community management, and building custom @BotFather + Python/n8n bots."
              )}
            </p>
          </div>
          <div className="shrink-0 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-center">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {t("قائمة الأمان", "Safety Checks")}
            </div>
            <div className="text-lg font-extrabold text-teal-700 dark:text-teal-400">
              {checkedIds.length} / {TG_SAFETY_CHECKLIST.length}
            </div>
          </div>
        </div>

        {/* 6 Sequential Stage Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {STAGES.map((st) => {
            const active = activeStage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStage(st.id)}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-start cursor-pointer border ${
                  active
                    ? "bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600 shadow-sm"
                    : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <span className="block opacity-75 text-[10px]">
                  {t(`المرحلة ${st.id}`, `Stage ${st.id}`)}
                </span>
                <span className="block truncate">{t(st.shortAr, st.shortEn)}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="card p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t(currentStage.titleAr, currentStage.titleEn)}
          </h3>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {activeStage} / 6
          </span>
        </div>

        {/* STAGE 1: All Telegram Earning Ways Explorer */}
        {activeStage === 1 && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {TG_METHODS.map((m) => {
                const selected = m.id === selectedMethod.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethodId(m.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                      selected
                        ? "bg-teal-700 text-white border-teal-700 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    {t(m.labelAr, m.labelEn)}
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                <h4 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {t(selectedMethod.labelAr, selectedMethod.labelEn)}
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-bold text-teal-700 dark:text-teal-400">
                    {t(selectedMethod.potentialAr, selectedMethod.potentialEn)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t(selectedMethod.capitalAr, selectedMethod.capitalEn)}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs md:text-sm">
                <div className="space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {t("كيف يعمل هذا المسار؟", "How It Works:")}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {t(selectedMethod.howAr, selectedMethod.howEn)}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {t("خطوات البدء الفوري:", "Immediate Action Steps:")}
                  </div>
                  <ol className="list-decimal ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                    {(isEn ? selectedMethod.stepsEn : selectedMethod.stepsAr).map((st, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {st}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: Channels & Groups Strategy */}
        {activeStage === 2 && (
          <div className="space-y-4 text-xs md:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                  <MessageSquare className="w-4 h-4 text-teal-600" />
                  <span>{t("القناة (Channel) vs المجموعة (Group)", "Channel vs Group Strategy")}</span>
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "القناة للنشر أحادي الاتجاه (محتوى منظم، ملفات، عروض، وإعلانات 50% Toncoin عند 1,000+ مشترك).",
                      "Channels: broadcast structured posts, digital drops, and unlock 50% ad sharing at 1,000+ subs."
                    )}
                  </li>
                  <li>
                    {t(
                      "المجموعة للتفاعل والنقاش: مثالية للاشتراكات الخاصة VIP، المتابعة الدراسية، أو تقديم خدمة إدارة المجتمعات للشركات.",
                      "Groups: high engagement spaces ideal for paid VIP cohorts or selling community moderation."
                    )}
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                  <Users className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>{t("خطة جلب أول 500 عضو حقيقي مجاناً", "Free Organic Growth to First 500 Members")}</span>
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "اربط القناة بفيديوهات يوتيوب القصيرة أو مقالاتك: «حمل الملخص المجاني من قناتنا على تيليجرام».",
                      "Link your channel from YouTube Shorts or LinkedIn: 'Grab the free template inside our Telegram'."
                    )}
                  </li>
                  <li>
                    {t(
                      "تجنب شراء الأعضاء الوهميين لأنهم يقتلون التفاعل ويمنعون قبول إعلانات تيليجرام.",
                      "Never buy fake members—zero views ruin sponsor value and block Telegram ad eligibility."
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: How Telegram Bots Work Step-by-Step */}
        {activeStage === 3 && (
          <div className="space-y-4 text-xs md:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {[
                {
                  num: "1",
                  titleAr: "إنشاء البوت في @BotFather",
                  titleEn: "1. Create via @BotFather",
                  bodyAr:
                    "افتح الحساب الرسمي الموثق @BotFather في تيليجرام، أرسل /newbot، اختر اسماً ظاهراً ثم يوزرنيم ينتهي بـ bot، فتستلم فوراً Bot Token.",
                  bodyEn:
                    "Message verified @BotFather, send /newbot, pick display name & ...bot username, and save your Bot Token.",
                },
                {
                  num: "2",
                  titleAr: "ضبط الأوامر والقائمة",
                  titleEn: "2. Set Commands & Menu",
                  bodyAr:
                    "استخدم /setcommands لظهور قائمة زرقاء سهلة للمستخدم (مثل /start و/catalog)، وأضف وصفاً واضحاً عبر /setdescription.",
                  bodyEn:
                    "Send /setcommands in @BotFather to register a clean menu button (/start, /catalog, /support).",
                },
                {
                  num: "3",
                  titleAr: "التشغيل (بدون كود أو Python)",
                  titleEn: "3. Connect Logic ($0)",
                  bodyAr:
                    "إما تلصق التوكن في n8n / Make.com لربطه بـ Gemini وجداول Google، أو تشغّل سكربت Python (python-telegram-bot) مع Webhook.",
                  bodyEn:
                    "Either paste Token into n8n/Make.com (no-code + Gemini) or run python-telegram-bot / Node grammY.",
                },
                {
                  num: "4",
                  titleAr: "الربط بالدفع والتسليم",
                  titleEn: "4. Monetize & Deliver",
                  bodyAr:
                    "اربط البوت بـ Telegram Stars أو رابط Payhip/Stripe، وعند إتمام الطلب يبيع البوت الملف الرقمي أو يولد رابط دعوة VIP لمرة واحدة.",
                  bodyEn:
                    "Connect Telegram Stars or Payhip/Stripe webhooks to auto-deliver files or 1-use VIP invite links.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-2"
                >
                  <div className="flex items-center gap-2 font-bold text-teal-700 dark:text-teal-400">
                    <Bot className="w-4 h-4" />
                    <span>{t(step.titleAr, step.titleEn)}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(step.bodyAr, step.bodyEn)}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="https://core.telegram.org/bots/tutorial"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <span>{t("الدليل الرسمي لبوتات تيليجرام", "Official Telegram Bot Tutorial")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://core.telegram.org/bots/webapps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <span>{t("تطبيقات تيليجرام المصغرة (Mini Apps)", "Telegram Mini Apps Docs")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* STAGE 4: Interactive Bot Code & Commands Generator */}
        {activeStage === 4 && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(BOT_TEMPLATES) as Array<keyof typeof BOT_TEMPLATES>).map((key) => {
                const tpl = BOT_TEMPLATES[key];
                const selected = botType === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBotType(key)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                      selected
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    {t(tpl.labelAr, tpl.labelEn)}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {t("1. أوامر /setcommands في BotFather", "1. @BotFather /setcommands")}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("tg_cmd", selectedTemplate.commandsText)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {copiedKey === "tg_cmd" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === "tg_cmd" ? t("تم النسخ", "Copied") : t("نسخ", "Copy")}</span>
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-[11px] overflow-x-auto leading-relaxed"
                >
                  {selectedTemplate.commandsText}
                </pre>
              </div>

              <div className="lg:col-span-8 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4 text-teal-600" />
                    <span>{t("2. كود Python الجاهز للتشغيل (python-telegram-bot)", "2. Ready Python Bot Script")}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("tg_py", selectedTemplate.pythonCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {copiedKey === "tg_py" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === "tg_py" ? t("تم النسخ", "Copied") : t("نسخ الكود", "Copy Code")}</span>
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-3.5 rounded-xl bg-slate-900 text-emerald-300 text-[11px] overflow-x-auto leading-relaxed"
                >
                  {selectedTemplate.pythonCode}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 5: Calculator */}
        {activeStage === 5 && (
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-4">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
              <Calculator className="w-5 h-5 text-teal-600" />
              <span>{t("حاسبة الدخل الشهري من التلجرام", "Monthly Telegram Revenue Estimator")}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {t("أعضاء مجموعة VIP", "VIP Members")}
                </span>
                <input
                  type="number"
                  min={0}
                  step={5}
                  value={vipMembers}
                  onChange={(e) => setVipMembers(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {t("اشتراك شهري ($)", "Monthly Fee ($)")}
                </span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={vipMonthlyFee}
                  onChange={(e) => setVipMonthlyFee(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {t("عملاء بوتات/شهر", "Bot Clients/mo")}
                </span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={botClients}
                  onChange={(e) => setBotClients(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {t("سعر البوت ($)", "Avg Bot Price ($)")}
                </span>
                <input
                  type="number"
                  min={0}
                  step={5}
                  value={avgBotPrice}
                  onChange={(e) => setAvgBotPrice(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {t("مبيعات/إعلانات القناة ($)", "Channel Sales/Ads ($)")}
                </span>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={channelMonthlySales}
                  onChange={(e) => setChannelMonthlySales(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div className="text-[11px] text-slate-500">{t("عائد اشتراكات VIP", "VIP Subscriptions")}</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100">${vipMonthlyTotal}</div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div className="text-[11px] text-slate-500">{t("دخل برمجة البوتات", "Bot Development")}</div>
                <div className="text-base font-bold text-teal-700 dark:text-teal-400">${botsTotal}</div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div className="text-[11px] text-slate-500">{t("الإجمالي الشهري المتوقع", "Combined Monthly Potential")}</div>
                <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-400">${combinedTotal}</div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 6: Anti-Scam & Safety Checklist */}
        {activeStage === 6 && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/70 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm text-rose-900 dark:text-rose-200 space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{t("أشهر 4 فخاخ احتيال على التلجرام (احذر منها تماماً):", "4 Common Telegram Scams to Avoid:")}</span>
                </p>
                <ul className="list-disc ps-5 space-y-1">
                  <li>{t("بوتات تربية أو بيع حسابات Gmail (مثل GmailFarmerBot) — مخالفة وسرقة بيانات.", "Gmail farming bots — policy violations & account bans.")}</li>
                  <li>{t("بوتات «أودع $50–$250 للتداول التلقائي» أو مضاعفة الرصيد — احتيال 100%.", "'Deposit $50–$250 for auto-trading bot' — 100% scam.")}</li>
                  <li>{t("بوتات الضغط على الإعلانات الوهمية أو «اربح $2 لكل إحالة» دون بيع منتج حقيقي.", "Fake PTC/referral bots that lock withdrawals forever.")}</li>
                  <li>{t("إرسال كود تفعيل دخول تيليجرام (OTP) لأي بوت بحجة «توثيق الأرباح» — يسرق حسابك وقنواتك.", "Entering your Telegram login OTP into a web/bot link — steals your account.")}</li>
                </ul>
              </div>
            </div>

            <div className="space-y-2">
              {TG_SAFETY_CHECKLIST.map((item) => {
                const done = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-start p-3 rounded-xl border flex items-center gap-3 text-xs md:text-sm transition-colors cursor-pointer ${
                      done
                        ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-slate-900 dark:text-slate-100"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className={done ? "line-through opacity-80" : ""}>
                      {t(item.textAr, item.textEn)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            disabled={activeStage <= 1}
            onClick={() => setActiveStage((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
            <span>{t("المرحلة السابقة", "Previous Stage")}</span>
          </button>

          <button
            type="button"
            disabled={activeStage >= 6}
            onClick={() => setActiveStage((s) => Math.min(6, s + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-teal-600 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{t("المرحلة التالية", "Next Stage")}</span>
            <ArrowLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
          </button>
        </div>
      </section>
    </div>
  );
};
