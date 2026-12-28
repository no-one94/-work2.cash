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
  FileSignature,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const BROKER_CHECKS_KEY = "saedni_social_broker_checks_v1";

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
    shortAr: "دور الوسيط $0",
    shortEn: "$0 Broker Role",
    titleAr: "1. آلية العمل كوسيط ($0 رأس مال + عمولة 10%–15%)",
    titleEn: "1. How $0 Brokering Works (10%–15% Fee)",
  },
  {
    id: 2,
    shortAr: "المواقع الموثوقة",
    shortEn: "Escrow Platforms",
    titleAr: "2. المواقع والوسطاء الموثوقون والمقارنة",
    titleEn: "2. Verified Marketplaces & Escrow Options",
  },
  {
    id: 3,
    shortAr: "فحص الحساب",
    shortEn: "Audit & Vetting",
    titleAr: "3. فحص القناة أو الحساب قبل الاتفاق",
    titleEn: "3. Account & Channel Due Diligence",
  },
  {
    id: 4,
    shortAr: "الاتفاق والعمولة",
    shortEn: "Agreement & Fee",
    titleAr: "4. صياغة الاتفاقية وحاسبة العمولة الصافية",
    titleEn: "4. Written Deal Terms & Commission Calculator",
  },
  {
    id: 5,
    shortAr: "النقل والأمان",
    shortEn: "Safe Transfer",
    titleAr: "5. خطوات التسليم الآمن (وقاعدة الـ 7 أيام في يوتيوب)",
    titleEn: "5. Step-by-Step Ownership Handover & 7-Day Rule",
  },
];

const AUDIT_CHECKLIST = [
  {
    id: "sb_live_screen",
    textAr: "أجرى البائع مكالمة فيديو / مشاركة شاشة حية لإظهار YouTube Studio أو Insights (وليس صوراً ثابتة قابلة للتعديل).",
    textEn: "Verified live YouTube Studio / Analytics over video call (no static screenshots).",
  },
  {
    id: "sb_audience",
    textAr: "تحققت من الدول الأعلى مشاهدةً ومن خلو القناة من البوتات أو التفاعل المزيف.",
    textEn: "Verified real audience geography and engagement (no bot spikes).",
  },
  {
    id: "sb_strikes",
    textAr: "تأكدت من عدم وجود مخالفات حقوق طبع أو إنذارات مجتمع نشطة، وفحصت وضع AdSense.",
    textEn: "Confirmed zero active copyright/community strikes and checked monetization status.",
  },
  {
    id: "sb_escrow_funded",
    textAr: "المشتري أودع المبلغ فعلياً في تذكرة الضمان (Escrow.com / SWAPD / Flippa) قبل بدء نقل أي صلاحية.",
    textEn: "Buyer funded official Escrow ticket BEFORE any credentials or permissions moved.",
  },
  {
    id: "sb_7day_rule",
    textAr: "لقنوات يوتيوب: أُضيف المشتري كـ Owner عبر Brand Account وانتظرنا 7 أيام لنقل Primary Owner.",
    textEn: "For YouTube: added buyer as Brand Account Owner and waited 7 days for Primary Owner swap.",
  },
];

export const SocialMediaBrokeringStudio: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  const [activeStage, setActiveStage] = useState(1);
  const [dealPrice, setDealPrice] = useState(600);
  const [brokerFeePct, setBrokerFeePct] = useState(12);
  const [escrowFeePct, setEscrowFeePct] = useState(3.25);

  const [channelName, setChannelName] = useState("TechArabic Channel (25K)");
  const [dealAmountLabel, setDealAmountLabel] = useState("600");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BROKER_CHECKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BROKER_CHECKS_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const brokerIncome = Math.round(dealPrice * (brokerFeePct / 100) * 100) / 100;
  const escrowCost = Math.round(dealPrice * (escrowFeePct / 100) * 100) / 100;
  const sellerNet = Math.max(0, Math.round((dealPrice - brokerIncome - escrowCost) * 100) / 100);

  const agreementText = useMemo(() => {
    const ch = channelName.trim() || "[Channel / Account URL]";
    const amt = dealAmountLabel.trim() || "600";
    if (isEn) {
      return `ESCROW DEAL TERMS SUMMARY\n- Asset: ${ch}\n- Total Sale Price: $${amt} USD\n- Escrow Service: [Escrow.com / SWAPD / Flippa]\n- Broker Commission: ${brokerFeePct}% (released only after full handover)\n- Included Assets: Brand Account Primary Ownership + linked OG Email confirmation (if applicable)\n- Inspection & Wait Window: 7 days for YouTube Brand Account Primary Owner transfer; funds remain locked in Escrow until Buyer confirms clean control.`;
    }
    return `ملخص اتفاقية الضمان والوساطة (يُرفق في تذكرة الضمان الرسمية)\n- الأصل الرقمي: ${ch}\n- قيمة البيع الإجمالية: $${amt} دولار\n- منصة الضمان المعتمدة: [Escrow.com / SWAPD / Flippa]\n- عمولة الوسيط: ${brokerFeePct}% (تُصرف فقط عند اكتمال التسليم دون مشاكل)\n- المشمولات: نقل الملكية الأساسية (Primary Owner في Brand Account لقنوات يوتيوب) + الإيميل الأصلي (OG) أو إزالة كافة أدوات استرداد البائع.\n- مهلة الأمان: 7 أيام لنقل الملكية الأساسية في يوتيوب؛ يبقى المبلغ محجوزاً في الضمان حتى تأكيد المشتري استلام التحكم الكامل.`;
  }, [channelName, dealAmountLabel, brokerFeePct, isEn]);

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
              <Users className="w-4 h-4" />
              <span>
                {t(
                  "وساطة بيع الحسابات وقنوات اليوتيوب · برأس مال $0",
                  "Social & YouTube Escrow Brokering · $0 Capital"
                )}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t(
                "الوسيط الآمن لبيع حسابات السوشيال ميديا وقنوات اليوتيوب",
                "Safe Brokering & Escrow Guide for Social & YouTube Channels"
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {t(
                "دليل عملي خطوة بخطوة للربح كوسيط معتمد بين البائع والمشتري (عمولة 10%–15%) باستخدام منصات الضمان الرسمية وتفادي الاحتيال ومشاكل الملكية.",
                "Step-by-step broker workflow to earn 10%–15% commission connecting sellers and buyers through regulated Escrow without risking your own capital."
              )}
            </p>
          </div>
          <div className="shrink-0 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-center">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {t("فحص الأمان", "Safety Checks")}
            </div>
            <div className="text-lg font-extrabold text-teal-700 dark:text-teal-400">
              {checkedIds.length} / {AUDIT_CHECKLIST.length}
            </div>
          </div>
        </div>

        {/* Interactive Stage Tabs */}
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

      <section className="card p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t(currentStage.titleAr, currentStage.titleEn)}
          </h3>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {activeStage} / 5
          </span>
        </div>

        {/* STAGE 1 */}
        {activeStage === 1 && (
          <div className="space-y-4 text-xs md:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  titleAr: "1. جمع العروض الحقيقية ($0)",
                  titleEn: "1. Source Real Listings ($0)",
                  bodyAr:
                    "تواصل مع صناع محتوى يودّون بيع قناة مهجورة أو متجر إنستغرام متوقف، ووقّع معهم تفويض تسويق غير حصري بعمولة 10%–15%.",
                  bodyEn:
                    "Connect with creators holding inactive channels/pages and agree on a 10%–15% finder/broker fee.",
                },
                {
                  titleAr: "2. استقطاب المشتري الجاد",
                  titleEn: "2. Match Qualified Buyers",
                  bodyAr:
                    "اعرض ملخص الإحصاءات (دون كشف اسم الحساب علناً لحمايته) في مجموعات التسويق ومنصات SWAPD / Flippa / رواد الأعمال.",
                  bodyEn:
                    "Share anonymized analytics (Niche, Monthly Views, RPM, Country split) with agencies or on SWAPD/Flippa.",
                },
                {
                  titleAr: "3. التسليم عبر الضمان فقط",
                  titleEn: "3. Escrow Settlement Only",
                  bodyAr:
                    "لا تستلم أموال الناس في حسابك الشخصي! افتح تذكرة في Escrow.com أو SWAPD، ويدفع المشتري للمنصة التي تحرر عمولتك عند إتمام النقل.",
                  bodyEn:
                    "Never hold client cash personally; route funds through Escrow.com or SWAPD which pays your commission upon handover.",
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-2"
                >
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {t(card.titleAr, card.titleEn)}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(card.bodyAr, card.bodyEn)}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm text-amber-900 dark:text-amber-200 space-y-1">
                <p className="font-bold">
                  {t("تنبيه سياسات المنصات:", "Platform Policy Reality Check:")}
                </p>
                <p>
                  {t(
                    "بعض الشبكات تمنع بيع الحسابات الشخصية الفردية، أما قنوات يوتيوب المربوطة بـ Google Brand Account فيُسمح قانونياً وتقنياً بتغيير المالك الأساسي (Primary Owner) لنقل إدارة العلامة التجارية. تجنب تماماً أي حسابات مسروقة أو ممولة بمتابعين وهميين.",
                    "Avoid personal credential flips that violate ToS. Focus on legitimate Google Brand Account ownership transfers for YouTube channels and vetted commercial brand pages."
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2 */}
        {activeStage === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
            {[
              {
                name: "SWAPD.co",
                url: "https://swapd.co",
                focusAr: "أشهر منتدى ومنصة وساطة بحجز ضمان بشري (Human Escrow Tickets)",
                focusEn: "Trusted marketplace with mandatory human Escrow middlemen",
                prosAr: "يدعم قنوات اليوتيوب وإنستغرام وتيك توك، ويوفر وسطاء معتمدين يفحصون الإيميل الأصلي.",
                prosEn: "Supports YouTube, IG, TikTok with staff verification of OG email.",
              },
              {
                name: "Flippa + Escrow.com",
                url: "https://flippa.com",
                focusAr: "السوق المؤسسي الأكبر للقنوات المفعّلة للربح والمواقع",
                focusEn: "Institutional marketplace for monetized YouTube & web assets",
                prosAr: "ربط رسمي بإحصاءات YouTube Analytics ودفع محمي عبر Escrow.com المرخص.",
                prosEn: "Direct YouTube Analytics integration + licensed Escrow.com protection.",
              },
              {
                name: "Fameswap",
                url: "https://fameswap.com",
                focusAr: "منصة مخصصة لعرض قنوات يوتيوب وتيك توك وإنستغرام",
                focusEn: "Dedicated marketplace for YouTube, TikTok & Instagram pages",
                prosAr: "يعرض الإحصاءات بشكل منظم ويتيح نظام ضمان داخلي عند التسليم.",
                prosEn: "Organized metrics display and built-in Escrow option for handovers.",
              },
              {
                name: "Escrow.com (للصفقات المباشرة)",
                url: "https://www.escrow.com",
                focusAr: "الوسيط المالي المرخص عالمياً عندما تجد المشتري والبائع بنفسك",
                focusEn: "Licensed global financial Escrow when you bring your own buyer & seller",
                prosAr: "يمكنك إنشاء صفقة ثلاثية (Broker Transaction) بحيث تُصرف عمولتك تلقائياً مع حصة البائع.",
                prosEn: "Supports official 3-party Broker Transactions that split your fee automatically.",
              },
            ].map((pl) => (
              <div
                key={pl.name}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">{pl.name}</div>
                  <div className="text-teal-700 dark:text-teal-400 font-semibold">
                    {t(pl.focusAr, pl.focusEn)}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(pl.prosAr, pl.prosEn)}
                  </p>
                </div>
                <a
                  href={pl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  <span>{t("فتح المنصة الرسمية", "Open Platform")}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}

        {/* STAGE 3 */}
        {activeStage === 3 && (
          <div className="space-y-4 text-xs md:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span>{t("ما الذي تفحصه قبل قبول تسويق أي قناة؟", "What to Audit Before Listing")}</span>
                </h4>
                <ul className="list-disc ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "مطابقة المشاهدات الحقيقية لآخر 28–90 يوماً (لا تعتمد على عدد المشتركين فقط؛ قناة بـ 100K بلا مشاهدات قيمتها منخفضة).",
                      "Check 28–90 day real views, not just subscriber count (dead 100K channels hold low value)."
                    )}
                  </li>
                  <li>
                    {t(
                      "مصدر الترافيك (Search / Browse vs Shorts): القنوات الطويلة تجلب RPM أعلى بـ 5–15 ضعف من Shorts.",
                      "Check traffic source & long-form vs Shorts ratio (long-form pays far higher RPM)."
                    )}
                  </li>
                  <li>
                    {t(
                      "الإيميل الأصلي (OG Email) وربط AdSense: تأكد من خلوه من أرقام استرداد مخفية قبل التسليم.",
                      "Verify OG Email / Brand Account status and note that buyer links their own AdSense post-sale."
                    )}
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/60 dark:bg-rose-950/25 space-y-2">
                <h4 className="font-bold text-rose-900 dark:text-rose-200">
                  {t("علامات الخطر (ارفض الصفقة فوراً):", "Red Flags (Walk Away Immediately):")}
                </h4>
                <ul className="list-disc ps-5 space-y-1.5 text-rose-800 dark:text-rose-300">
                  <li>
                    {t(
                      "رفض البائع عمل مشاركة شاشة حية لـ YouTube Studio أو إصراره على الدفع خارج Escrow (تحويل USDT مباشر مثلاً).",
                      "Seller refuses live analytics call or pushes for direct crypto/wire outside Escrow."
                    )}
                  </li>
                  <li>
                    {t(
                      "طلب «وسيط من طرف البائع في تيليجرام»؛ 99% من وسطاء تيليجرام المجهولين حسابات احتيالية مزدوجة.",
                      "Insisting on an unverified Telegram middleman instead of Escrow.com / SWAPD / Flippa."
                    )}
                  </li>
                  <li>
                    {t(
                      "وجود قفزات مشاهدات غير منطقية أو تغيير كامل لمحتوى القناة الأسبوع الماضي لإخفاء حظر.",
                      "Sudden bot spikes or deleted original videos from last week hiding demonetization."
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 4: Agreement Template & Commission Calculator */}
        {activeStage === 4 && (
          <div className="space-y-5">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <Calculator className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <span>{t("حاسبة عمولة الوسيط وصافي البائع", "Broker Commission & Escrow Calculator")}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("سعر الصفقة ($)", "Deal Price ($)")}
                  </span>
                  <input
                    type="number"
                    min={10}
                    step={25}
                    value={dealPrice}
                    onChange={(e) => setDealPrice(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("عمولتك كوسيط (%)", "Your Broker Fee (%)")}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    step={1}
                    value={brokerFeePct}
                    onChange={(e) => setBrokerFeePct(Math.max(0, Math.min(30, Number(e.target.value) || 0)))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("رسوم منصة الضمان (%)", "Escrow Fee (%)")}
                  </span>
                  <select
                    value={escrowFeePct}
                    onChange={(e) => setEscrowFeePct(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm"
                  >
                    <option value={3.25}>3.25% (Escrow.com)</option>
                    <option value={6}>6% (SWAPD Ticket)</option>
                    <option value={10}>10% (Flippa Marketplace)</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("ربحك كوسيط ($0 رأس مال)", "Your Broker Commission")}</div>
                  <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-400">${brokerIncome}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("رسوم الضمان التقريبية", "Escrow Fee")}</div>
                  <div className="text-base font-bold text-slate-700 dark:text-slate-300">${escrowCost}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("صافي البائع", "Seller Net Payout")}</div>
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100">${sellerNet}</div>
                </div>
              </div>
            </div>

            {/* Copyable Escrow Agreement */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-sm">
                  <FileSignature className="w-4 h-4 text-teal-600" />
                  <span>{t("نموذج اتفاقية الضمان الجاهزة للنسخ", "Copyable Escrow Deal Terms")}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("agreement", agreementText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 dark:bg-teal-600 text-white cursor-pointer"
                >
                  {copiedKey === "agreement" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === "agreement" ? t("تم النسخ", "Copied") : t("نسخ الاتفاقية", "Copy Terms")}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={channelName}
                  onChange={(e) => setChannelName(e.target.value)}
                  placeholder={t("اسم القناة أو الحساب", "Channel / Account")}
                  className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
                <input
                  type="text"
                  value={dealAmountLabel}
                  onChange={(e) => setDealAmountLabel(e.target.value)}
                  dir="ltr"
                  placeholder="600"
                  className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed">
                {agreementText}
              </pre>
            </div>
          </div>
        )}

        {/* STAGE 5: Transfer Flow & 7-Day Rule */}
        {activeStage === 5 && (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/70 text-xs md:text-sm text-blue-900 dark:text-blue-200 space-y-2">
              <div className="font-bold flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>{t("خطوات نقل قناة يوتيوب بأمان (قاعدة الـ 7 أيام):", "YouTube Safe Transfer Steps (7-Day Rule):")}</span>
              </div>
              <ol className="list-decimal ps-5 space-y-1.5">
                <li>{t("إن لم تكن القناة على Brand Account، يقوم البائع بنقلها أولاً إلى Brand Account مجاني.", "Ensure channel is attached to a Google Brand Account.")}</li>
                <li>{t("يودع المشتري المبلغ في Escrow (مثل Escrow.com أو SWAPD).", "Buyer deposits full funds into Escrow.")}</li>
                <li>{t("يدعو البائع إيميل المشتري بصلاحية Owner (مالك) في Brand Account.", "Seller invites Buyer email as 'Owner' on the Brand Account.")}</li>
                <li>{t("يفرض جوجل انتظار 7 أيام كاملة قبل السماح بترقية المشتري إلى Primary Owner (المالك الرئيسي) وحذف البائع نهائياً.", "Google enforces a strict 7-day wait before promoting Buyer to Primary Owner and removing Seller.")}</li>
                <li>{t("بعد مرور 7 أيام وإزالة البائع وربط AdSense المشتري، يحرر الضمان المال للبائع والوسيط.", "Once Primary Owner switches and Seller is removed, Escrow releases payout & broker fee.")}</li>
              </ol>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-sm text-slate-900 dark:text-slate-100">
                {t("قائمة التحقق الإلزامية قبل تحرير المال:", "Mandatory Pre-Release Checklist:")}
              </div>
              {AUDIT_CHECKLIST.map((item) => {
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
