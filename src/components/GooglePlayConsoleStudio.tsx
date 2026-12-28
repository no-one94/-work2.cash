import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  ExternalLink,
  Layers,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const PLAY_CHECKS_KEY = "saedni_play_console_checks_v1";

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
    shortAr: "طرق الكسب الـ 4",
    shortEn: "4 Revenue Models",
    titleAr: "1. كيف تربح من تطبيقات Android عبر Google Play؟ (4 مسارات عملية)",
    titleEn: "1. How Android Apps Generate Revenue on Google Play (4 Models)",
  },
  {
    id: 2,
    shortAr: "حساب قوقل كنسول",
    shortEn: "Console & Policies",
    titleAr: "2. إنشاء حساب Google Play Console ($25 لمرة واحدة) والبديل المجاني $0",
    titleEn: "2. Google Play Console Setup ($25 One-Time) & $0 Client Path",
  },
  {
    id: 3,
    shortAr: "التصميم والأدوات $0",
    shortEn: "$0 Design Tools",
    titleAr: "3. أدوات تصميم التطبيقات مجاناً + أفكار تطبيقات صغيرة مطلوبة",
    titleEn: "3. Free App Design Tools & High-Demand Beginner App Ideas",
  },
  {
    id: 4,
    shortAr: "الحاسبة وASO",
    shortEn: "Planner & ASO",
    titleAr: "4. حاسبة عوائد التطبيق + مولّد بيانات النشر (ASO)",
    titleEn: "4. App Revenue Planner & Google Play Store Listing Generator",
  },
  {
    id: 5,
    shortAr: "الفحص والأمان",
    shortEn: "Safety Checklist",
    titleAr: "5. قائمة الفحص قبل رفع ملف .aab وحماية الحساب من الإغلاق",
    titleEn: "5. Pre-Launch .aab Checklist & Account Ban Prevention",
  },
];

const CONSOLE_CHECKLIST = [
  {
    id: "gpc_identity",
    textAr: "تجهيز هوية حكومية سارية + رقم هاتف + بريد Gmail أساسي موثق بخطوتين (2FA) لفتح الحساب باسمك الحقيقي.",
    textEn: "Prepared valid government ID, phone verification, and 2FA-secured primary Gmail in your real name.",
  },
  {
    id: "gpc_aab_signed",
    textAr: "تصدير التطبيق بصيغة Android App Bundle (.aab) موقّع بمفتاح Play App Signing والاحتفاظ بنسخة آمنة من Keystore.",
    textEn: "Built signed Android App Bundle (.aab) with Play App Signing and backed up keystore safely.",
  },
  {
    id: "gpc_closed_test",
    textAr: "للحسابات الشخصية الجديدة: إتمام اختبار مغلق (Closed Testing) مع 12–20 مختبراً لمدة 14 يوماً متصلة قبل طلب الإنتاج.",
    textEn: "For new personal accounts: completed 14-day continuous Closed Testing with 12–20 opted-in testers.",
  },
  {
    id: "gpc_privacy",
    textAr: "نشر رابط صفحة سياسة الخصوصية (Privacy Policy) ومطابقتها تماماً لنموذج أمان البيانات (Data Safety) في الكنسول.",
    textEn: "Published valid Privacy Policy URL matching Console Data Safety declarations.",
  },
  {
    id: "gpc_ads_disclosure",
    textAr: "الإفصاح الدقيق عن وجود إعلانات (AdMob) أو مشتريات داخل التطبيق وضبط الفئة العمرية (Content Rating).",
    textEn: "Declared ads (AdMob) & in-app purchases accurately and completed IARC Content Rating.",
  },
];

export const GooglePlayConsoleStudio: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  const [activeStage, setActiveStage] = useState(1);

  // Earnings Calculator state
  const [dailyActiveUsers, setDailyActiveUsers] = useState(800);
  const [adViewsPerUser, setAdViewsPerUser] = useState(3);
  const [ecpmUsd, setEcpmUsd] = useState(1.8);
  const [monthlySubscribers, setMonthlySubscribers] = useState(15);
  const [subPriceUsd, setSubPriceUsd] = useState(3);
  const [clientAppDeals, setClientAppDeals] = useState(1);

  // ASO Generator state
  const [appName, setAppName] = useState("منظم الميزانية اليومي");
  const [appBenefit, setAppBenefit] = useState("تتبع مصروفاتك وأهداف ادخارك في 30 ثانية بدون تعقيد");
  const [targetAudience, setTargetAudience] = useState("المستقلين والطلاب");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PLAY_CHECKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PLAY_CHECKS_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Monthly calculations
  const monthlyImpressions = dailyActiveUsers * adViewsPerUser * 30;
  const admobMonthly = Math.round(((monthlyImpressions / 1000) * ecpmUsd) * 100) / 100;
  // Google Play Billing charges 15% service fee for first $1M/year -> creator keeps 85%
  const iapNetMonthly = Math.round(monthlySubscribers * subPriceUsd * 0.85 * 100) / 100;
  const clientServiceMonthly = clientAppDeals * 120;
  const combinedMonthly =
    Math.round((admobMonthly + iapNetMonthly + clientServiceMonthly) * 100) / 100;

  const asoOutput = useMemo(() => {
    const cleanTitle = appName.trim().slice(0, 30);
    const cleanShortDesc = appBenefit.trim().slice(0, 80);
    if (isEn) {
      return `App Title (max 30 chars): ${cleanTitle} (${cleanTitle.length}/30)
Short Description (max 80 chars): ${cleanShortDesc} (${cleanShortDesc.length}/80)

Full Description Template:
Are you looking for a clean, fast way for ${targetAudience} to achieve "${cleanShortDesc}"?

Key Features:
• Simple, distraction-free mobile interface built for daily speed.
• Offline-ready tracking so your work never stops.
• Export & organize your progress cleanly without clutter.

Privacy & Transparency:
• We respect your privacy and collect only essential data stated in our Privacy Policy.
• Contains Ads / Optional In-App Upgrades (configure per actual app setup).`;
    }
    return `اسم التطبيق على المتجر (حد أقصى 30 حرفاً): ${cleanTitle} (${cleanTitle.length}/30)
الوصف المختصر (حد أقصى 80 حرفاً): ${cleanShortDesc} (${cleanShortDesc.length}/80)

نموذج الوصف الكامل الجاهز لـ Google Play:
هل تبحث كـ (${targetAudience}) عن أداة سريعة وعملية تساعدك على: ${cleanShortDesc}؟

أهم المزايا:
• واجهة عربية بسيطة وخفيفة تفتح بسرعة على جميع هواتف أندرويد.
• يعمل بسلاسة دون تعقيد مع إمكانية حفظ بياناتك ومتابعتها يومياً.
• تصميم عملي يركز على إنجاز الهدف اليومي بأقل خطوات.

الخصوصية والشفافية:
• نحترم خصوصية المستخدم؛ يُرجى مراجعة رابط سياسة الخصوصية لتفاصيل الأذونات المستخدمة.`;
  }, [appName, appBenefit, targetAudience, isEn]);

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
      {/* Header & Stage Selector */}
      <section className="card p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
              <Smartphone className="w-4 h-4" />
              <span>
                {t(
                  "مسار التطبيقات · Google Play Console + AdMob + العمل الحر",
                  "Android Apps Path · Google Play Console + AdMob + Freelance"
                )}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t(
                "الكسب من حساب Google Play Console وتصميم التطبيقات",
                "Earning via Google Play Console & Android App Design"
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {t(
                "دليل واقعي يشمل نماذج الربح (AdMob، الاشتراكات، وبيع التطبيقات للعملاء بـ $0 رأس مال)، ومتطلبات حساب قوقل كنسول ($25 لمرة واحدة + شرط الـ 14 يوماً اختبار مغلق)، وأدوات التصميم المجانية.",
                "Realistic playbook covering 4 revenue models (AdMob, subscriptions, $0 client app building), Play Console $25 registration & 14-day closed testing rules, and free tools."
              )}
            </p>
          </div>

          <div className="shrink-0 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-center">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {t("جاهزية النشر", "Launch Readiness")}
            </div>
            <div className="text-lg font-extrabold font-mono-num text-teal-700 dark:text-teal-400">
              {checkedIds.length} / {CONSOLE_CHECKLIST.length}
            </div>
          </div>
        </div>

        {/* 5 Sequential Stage Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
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

      {/* Main Content Card */}
      <section className="card p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t(currentStage.titleAr, currentStage.titleEn)}
          </h3>
          <span className="text-xs font-mono-num font-semibold text-slate-500 dark:text-slate-400">
            {activeStage} / 5
          </span>
        </div>

        {/* STAGE 1: 4 Revenue Models */}
        {activeStage === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
            {[
              {
                titleAr: "1) إعلانات Google AdMob داخل التطبيقات المجانية",
                titleEn: "1) Google AdMob Ads in Free Apps",
                tagAr: "دخل تراكمي · حسب عدد المستخدمين النشطين",
                tagEn: "Passive · Scales with active users",
                bodyAr:
                  "تطرح تطبيقاً مجانياً يحل مشكلة يومية (أدوات حساب، أذكار، بطاقات دراسة، محرر نصوص/PDF) وتربطه بـ Google AdMob لعرض إعلانات Banner أو Rewarded Video مقابل نقاط/ميزات. تتراوح الأرباح عادة بين $0.50 و$4 لكل 1,000 ظهور حسب دولة المستخدمين.",
                bodyEn:
                  "Release a free utility app and connect Google AdMob (Banner, Interstitial, Rewarded Ads). Earnings average $0.50–$4.00 eCPM depending on user region.",
              },
              {
                titleAr: "2) الاشتراكات والشراء داخل التطبيق (In-App Billing)",
                titleEn: "2) Subscriptions & In-App Purchases",
                tagAr: "عمولة جوجل 15% فقط لأول مليون دولار",
                tagEn: "Google takes 15% on first $1M/year",
                bodyAr:
                  "أقوى وأكثر استقراراً من الإعلانات: اجعل النسخة الأساسية مجانية (Freemium) ووفّر ترقية Pro لإزالة الإعلانات أو فتح تقارير متقدمة مقابل $2–$5 شهرياً. تقتطع Google Play 15% فقط لأول مليون دولار سنوياً.",
                bodyEn:
                  "Offer a clean free tier with a $2–$5/mo Pro upgrade (ad-free, cloud backup, exports). Google Play charges only a 15% fee on your first $1M annual revenue.",
              },
              {
                titleAr: "3) تصميم التطبيقات كخدمة للعملاء ($0 رأس مال)",
                titleEn: "3) Freelance App Building for Clients ($0 Capital)",
                tagAr: "الأسرع للبدء · $80–$350 لكل تطبيق",
                tagEn: "Fastest cashflow · $80–$350 per app",
                bodyAr:
                  "إذا لم يكن لديك $25 الآن لفتح حسابك: صمّم تطبيقات بسيطة للمتاجر والمطاعم والعيادات أو حول مواقعهم إلى تطبيق Android (PWA/FlutterFlow)، وارفعه على حساب Google Play الخاص بالعميل نفسه مقابل $80–$350 على خمسات ومستقل وUpwork.",
                bodyEn:
                  "Don't have the $25 fee yet? Build apps for shops, clinics, or websites and publish directly onto the client's own Play Console for $80–$350 per project.",
              },
              {
                titleAr: "4) بيع التطبيقات أو الأكواد الجاهزة (Templates / Flippa)",
                titleEn: "4) Selling App Source Codes & Live Apps",
                tagAr: "Codester / Flippa · بيع أصل رقمي",
                tagEn: "Codester / Flippa · Asset Flipping",
                bodyAr:
                  "بناء قالب تطبيق نظيف وقابل للتخصيص (مثل تطبيق متجر أو حجز مواعيد) وبيعه مراراً كمصدر كود على Codester ($15–$49 للترخيص)، أو بيع تطبيق نشط له مستخدمون على Flippa بعائد يعادل أرباح 12–24 شهراً.",
                bodyEn:
                  "Sell reusable app templates on Codester ($15–$49/license) or sell an established app with real active installs on Flippa.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 space-y-2.5"
              >
                <div className="font-bold text-slate-900 dark:text-slate-100 text-sm md:text-base">
                  {t(card.titleAr, card.titleEn)}
                </div>
                <div className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  {t(card.tagAr, card.tagEn)}
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {t(card.bodyAr, card.bodyEn)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* STAGE 2: Console Setup, Cost Transparency & 14-Day Closed Testing */}
        {activeStage === 2 && (
          <div className="space-y-5 text-xs md:text-sm">
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-amber-950 dark:text-amber-100">
                <div className="font-bold">
                  {t(
                    "توضيح مالي صريح: رسوم Google Play Console هي $25 لمرة واحدة",
                    "Honest Cost Note: Google Play Console Requires a $25 One-Time Fee"
                  )}
                </div>
                <p className="leading-relaxed">
                  {t(
                    "هذه الرسوم تتجاوز حد الـ $0–$5 المعتاد في خطط البدء السريعة. لذلك أنسب مسار لمن يبدأ بصفر دولار: صمّم أول تطبيق أو اثنين للعملاء على خمسات/مستقل وانشره على حساب العميل نفسه، ومن أرباح أول عقد ($80+) افتح حسابك الشخصي على Google Play Console.",
                    "Because $25 exceeds the $0–$5 micro-budget, start with $0 by building 1–2 client apps deployed to the client's Play Console, then fund your own $25 developer account from your first payout."
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2.5">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("حساب فردي (Personal) vs حساب شركة (Organization)", "Personal vs Organization Account")}
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "الحساب الفردي: يكفي فيه الهوية الشخصية والعنوان وبطاقة بنكية/فيزا لدفع $25، ويخضع لشرط الاختبار المغلق.",
                      "Personal Account: Requires valid ID, address & $25 card payment; subject to closed testing rule."
                    )}
                  </li>
                  <li>
                    {t(
                      "حساب الشركة (Organization): يتطلب سجل شركة ورقم D-U-N-S مجاني، ويعفيك من شرط الـ 12–20 مختبراً عند النشر.",
                      "Organization Account: Requires business registration + free D-U-N-S number, and waives closed testing requirements."
                    )}
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/40 dark:bg-teal-950/20 space-y-2.5">
                <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  <span>
                    {t("قاعدة الـ 14 يوماً للحسابات الفردية الجديدة", "14-Day Closed Testing Rule (Personal Accounts)")}
                  </span>
                </div>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "تشترط Google للحسابات الشخصية الجديدة دعوة 12 إلى 20 مختبراً عبر بريدهم الإلكتروني لتجربة التطبيق في مسار Closed Testing لمدة 14 يوماً متواصلة قبل السماح بالنشر العام (Production).",
                      "New personal accounts must run a Closed Test with 12–20 opted-in testers continuously for 14 days before applying for Production access."
                    )}
                  </li>
                  <li>
                    {t(
                      "اجمع أصدقاءك أو مجتمعات المطورين الحقيقية لتثبيت النسخة وتقديم ملاحظات حقيقية (تجنب خدمات الشراء الوهمية للمختبرين).",
                      "Invite real peers or developer communities for genuine testing—avoid fake paid tester farms."
                    )}
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="https://play.google.com/console/about/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-teal-700 text-white text-xs font-bold hover:opacity-90"
              >
                <span>{t("صفحة التسجيل الرسمية: Google Play Console", "Official Google Play Console")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://developer.android.com/courses"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <span>{t("مسار Android التعليمي المجاني من جوجل", "Google Free Android Courses")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* STAGE 3: $0 Design Tools & App Ideas */}
        {activeStage === 3 && (
          <div className="space-y-5 text-xs md:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  name: "Flutter + Android Studio ($0)",
                  levelAr: "برمجة احترافية + Android وiOS",
                  levelEn: "Full Code · Android & iOS",
                  descAr:
                    "أقوى إطار مجاني من جوجل؛ تكتب الكود مرة واحدة وتصدر ملف .aab لمتجر Google Play بواجهة سلسة وسرعة عالية.",
                  descEn:
                    "Google's free cross-platform SDK producing clean native .aab builds for Google Play.",
                  url: "https://flutter.dev",
                },
                {
                  name: "Capacitor / TWA ($0)",
                  levelAr: "تحويل تطبيق ويب React إلى أندرويد",
                  levelEn: "Web App (React/PWA) to Android .aab",
                  descAr:
                    "مثالي لمن يعرف HTML/React: تبني التطبيق كتطبيق ويب PWA ثم تغلفه عبر Capacitor أو Bubblewrap لتصدير .aab مجاناً.",
                  descEn:
                    "Package responsive React/PWA tools into a native Android .aab bundle using free Capacitor or Bubblewrap.",
                  url: "https://capacitorjs.com",
                },
                {
                  name: "FlutterFlow / MIT App Inventor ($0)",
                  levelAr: "تصميم مرئي (No-Code / Low-Code)",
                  levelEn: "Visual Drag & Drop Builders",
                  descAr:
                    "ابدأ مجاناً بتصميم الشاشات بالسحب والإفلات في MIT App Inventor (مجاني بالكامل مع تصدير AAB) أو خطة FlutterFlow المجانية لتعلم بناء الواجهات.",
                  descEn:
                    "Start designing mobile screens visually with 100% free MIT App Inventor (AAB export included) or FlutterFlow free tier.",
                  url: "https://appinventor.mit.edu",
                },
              ].map((tool) => (
                <div
                  key={tool.name}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
                      <Wrench className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{tool.name}</span>
                    </div>
                    <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                      {t(tool.levelAr, tool.levelEn)}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {t(tool.descAr, tool.descEn)}
                    </p>
                  </div>

                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    <span>{t("زيارة الأداة المجانية", "Open Free Tool")}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-3">
              <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>
                  {t(
                    "4 أفكار تطبيقات صغيرة سهلة البرمجة ومربحة للمبتدئين",
                    "4 Focused Low-Competition App Ideas for Beginners"
                  )}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    tAr: "حاسبات متخصصة لمهن محلية",
                    tEn: "Niche Trade & Finance Calculators",
                    dAr: "حاسبة عمولات، حاسبة مقاسات بناء/خياطة، أو منظم مصاريف وأقساط بسيط يفتح يومياً.",
                    dEn: "Freelance fee calculator, construction estimator, or fast offline budget tracker.",
                  },
                  {
                    tAr: "تطبيق بطاقات مراجعة ولغات (Flashcards)",
                    tEn: "Language & Exam Flashcards App",
                    dAr: "تطبيق كلمات إنجليزية أو تحضير اختبارات بالصوت والاختبارات السريعة مع AdMob Rewarded.",
                    dEn: "Spaced-repetition study deck with daily quizzes & rewarded hints.",
                  },
                  {
                    tAr: "تطبيق كتالوج وحجز لمحل أو عيادة",
                    tEn: "Local Business Catalog & Booking App",
                    dAr: "تبيعه للمطاعم والعيادات المحلية مقابل $100–$250 + صيانة شهرية دون انتظار تنزيلات عامة.",
                    dEn: "Sell custom store/clinic apps for $100–$250 directly to local owners.",
                  },
                  {
                    tAr: "منظم عادات، أذكار، أو مؤقت تركيز",
                    tEn: "Habit, Dhikr or Focus Timer Utility",
                    dAr: "تطبيق خفيف وسريع يعمل بدون إنترنت ويحقق معدل احتفاظ يومي ممتاز.",
                    dEn: "Lightweight offline-first daily habit or Pomodoro timer with high retention.",
                  },
                ].map((idea, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1"
                  >
                    <div className="font-bold text-slate-900 dark:text-slate-100">
                      {t(idea.tAr, idea.tEn)}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {t(idea.dAr, idea.dEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 4: Revenue Calculator & ASO Listing Generator */}
        {activeStage === 4 && (
          <div className="space-y-6">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <Calculator className="w-5 h-5 text-teal-600" />
                <span>
                  {t(
                    "حاسبة عوائد تطبيقك الشهرية (AdMob + الاشتراكات + عقود العملاء)",
                    "App Revenue Estimator (AdMob + Subscriptions + Client Deals)"
                  )}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("مستخدم نشط يومياً", "Daily Active Users")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={dailyActiveUsers}
                    onChange={(e) => setDailyActiveUsers(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("إعلان/مستخدم/يوم", "Ads / User / Day")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    step={1}
                    value={adViewsPerUser}
                    onChange={(e) => setAdViewsPerUser(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("عائد eCPM ($)", "AdMob eCPM ($)")}
                  </span>
                  <input
                    type="number"
                    min={0.1}
                    step={0.2}
                    value={ecpmUsd}
                    onChange={(e) => setEcpmUsd(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("مشتركون Pro", "Pro Subscribers")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={monthlySubscribers}
                    onChange={(e) => setMonthlySubscribers(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("سعر الاشتراك ($)", "Sub Price ($)")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={subPriceUsd}
                    onChange={(e) => setSubPriceUsd(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("تطبيقات للعملاء ($120)", "Client Apps ($120)")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={clientAppDeals}
                    onChange={(e) => setClientAppDeals(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num text-sm"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("عائد AdMob شهرياً", "AdMob Monthly")}</div>
                  <div className="text-base font-bold font-mono-num text-slate-900 dark:text-slate-100">
                    ${admobMonthly}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">
                    {t("صافي الاشتراكات (بعد 15%)", "Net IAP (after 15% fee)")}
                  </div>
                  <div className="text-base font-bold font-mono-num text-teal-700 dark:text-teal-400">
                    ${iapNetMonthly}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("تصميم للعملاء ($0 رأس مال)", "Client Projects ($0)")}</div>
                  <div className="text-base font-bold font-mono-num text-slate-800 dark:text-slate-200">
                    ${clientServiceMonthly}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("الإجمالي المتوقع/شهر", "Combined Monthly")}</div>
                  <div className="text-base font-extrabold font-mono-num text-emerald-700 dark:text-emerald-400">
                    ${combinedMonthly}
                  </div>
                </div>
              </div>
            </div>

            {/* ASO Store Listing Generator */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-4">
              <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                {t("مولّد نص صفحة التطبيق في Google Play (ASO)", "Google Play Store Listing (ASO) Generator")}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("اسم التطبيق (حتى 30 حرفاً)", "App Name (max 30 chars)")}
                  </span>
                  <input
                    type="text"
                    maxLength={30}
                    value={appName}
                    onChange={(e) => setAppName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("الفائدة المختصرة (حتى 80 حرفاً)", "Short Benefit (max 80 chars)")}
                  </span>
                  <input
                    type="text"
                    maxLength={80}
                    value={appBenefit}
                    onChange={(e) => setAppBenefit(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("الفئة المستهدفة", "Target Users")}
                  </span>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </label>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopy("play_aso", asoOutput)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {copiedKey === "play_aso" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === "play_aso" ? t("تم النسخ", "Copied") : t("نسخ وصف المتجر", "Copy Listing")}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-4 rounded-xl border border-slate-200 dark:border-slate-700 leading-relaxed">
                  {asoOutput}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 5: Account Safety & Pre-Launch Checklist */}
        {activeStage === 5 && (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm text-rose-950 dark:text-rose-100 space-y-1">
                <div className="font-bold">
                  {t(
                    "تحذير حاسم: لا تشترِ حساب مطوّر جاهزاً ولا تنشر تطبيقات مكررة",
                    "Critical Safety Rule: Never Buy Pre-Made Accounts or Upload Repackaged Spam"
                  )}
                </div>
                <p className="leading-relaxed">
                  {t(
                    "تربط خوارزميات Google Play الأجهزة وعناوين IP وبيانات الدفع والـ Keystore ببعضها؛ استخدام حساب مشترى أو رفع كود مكرر مخالف قد يؤدي لحظرك نهائياً وحرمانك من فتح حساب مطور باسمك مستقبلاً.",
                    "Google Play associates devices, IPs, payment profiles, and keystores. Buying third-party console accounts or publishing cloned spam risks a permanent lifetime developer ban."
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {CONSOLE_CHECKLIST.map((item) => {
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
            disabled={activeStage >= 5}
            onClick={() => setActiveStage((s) => Math.min(5, s + 1))}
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
