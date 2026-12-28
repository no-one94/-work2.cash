import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Calculator,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  DollarSign,
  ExternalLink,
  Globe,
  Lock,
  Search,
  ShieldAlert,
  Sparkles,
  Tag,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const DOMAIN_CHECKLIST_KEY = "saedni_domain_checklist_v1";

interface StageDef {
  id: number;
  titleAr: string;
  titleEn: string;
  shortAr: string;
  shortEn: string;
}

const STAGES: StageDef[] = [
  {
    id: 1,
    titleAr: "1. مسار البدء الآمن ($0 مقابل $1–$5)",
    titleEn: "1. Safe Starting Path ($0 vs $1–$5)",
    shortAr: "نموذج العمل",
    shortEn: "Start Path",
  },
  {
    id: 2,
    titleAr: "2. اختيار الدومين وفحصه (أداة تفاعلية)",
    titleEn: "2. Domain Selection & Analyzer",
    shortAr: "اختيار الدومين",
    shortEn: "Selection",
  },
  {
    id: 3,
    titleAr: "3. الشراء الآمن من مواقع الدومينات",
    titleEn: "3. Safe Registrar Purchase",
    shortAr: "الشراء الآمن",
    shortEn: "Buying",
  },
  {
    id: 4,
    titleAr: "4. التسعير الواقعي وحاسبة صافي الربح",
    titleEn: "4. Realistic Pricing & Net Calculator",
    shortAr: "التسعير والربح",
    shortEn: "Pricing",
  },
  {
    id: 5,
    titleAr: "5. العرض في الأسواق والتسويق المباشر",
    titleEn: "5. Listing & Outbound Marketing",
    shortAr: "العرض والبيع",
    shortEn: "Listing",
  },
  {
    id: 6,
    titleAr: "6. آلية التسليم (Escrow + EPP) والمحظورات",
    titleEn: "6. Escrow Transfer & Legal Rules",
    shortAr: "التسليم والأمان",
    shortEn: "Transfer",
  },
];

interface DomainCheckItem {
  id: string;
  textAr: string;
  textEn: string;
}

const PRE_BUY_CHECKLIST: DomainCheckItem[] = [
  {
    id: "dom_tm",
    textAr: "فحصت الاسم في USPTO TESS و WIPO وتأكدت أنه لا يطابق أي علامة تجارية مسجلة.",
    textEn: "Checked USPTO TESS & WIPO to ensure zero trademark infringement.",
  },
  {
    id: "dom_wayback",
    textAr: "فحصت الأرشيف في Wayback Machine وتأكدت من خلوّه من مواقع السبام أو المحتوى المخالف سابقاً.",
    textEn: "Checked Wayback Machine for clean history (no spam/adult/malware past).",
  },
  {
    id: "dom_radio",
    textAr: "الدومين ينجح في «اختبار الراديو»: يُلفظ بسهولة ويُكتب من أول مرة بدون شرطة (-) أو أرقام.",
    textEn: "Passes the Radio Test: easy to spell, zero hyphens (-) or numbers.",
  },
  {
    id: "dom_renew",
    textAr: "تحققت من سعر التجديد السنوي (السنة الثانية) وأوقفت التجديد التلقائي للتجربة الأولى.",
    textEn: "Verified Year-2 renewal price and disabled Auto-Renew for the first test.",
  },
  {
    id: "dom_privacy",
    textAr: "فعّلت حماية WHOIS المجانية + المصادقة الثنائية (2FA) + قفل النقل (Registrar Lock).",
    textEn: "Enabled free WHOIS Privacy + 2FA + Registrar Transfer Lock.",
  },
  {
    id: "dom_listed",
    textAr: "أضفت سجل TXT للتحقق وعرضت الدومين بسعر فوري (Buy Now) في Sedo و Afternic.",
    textEn: "Verified ownership via TXT record and listed BIN on Sedo & Afternic.",
  },
];

function evaluateDomainCandidate(rawInput: string, isEn: boolean) {
  const cleaned = rawInput
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0];

  if (!cleaned || !cleaned.includes(".")) {
    return null;
  }

  const parts = cleaned.split(".");
  const sld = parts[0] || "";
  const tld = parts.slice(1).join(".");

  if (!sld || !tld) return null;

  let score = 50;
  const positives: string[] = [];
  const warnings: string[] = [];

  // Length check
  if (sld.length >= 5 && sld.length <= 12) {
    score += 20;
    positives.push(
      isEn
        ? `Ideal length (${sld.length} chars) — concise and brandable.`
        : `طول مثالي (${sld.length} أحرف) — سهل التذكّر ومناسب للعلامات التجارية.`
    );
  } else if (sld.length <= 16) {
    score += 10;
    positives.push(
      isEn
        ? `Acceptable length (${sld.length} chars) if formed of 2 clear words.`
        : `طول مقبول (${sld.length} حرفاً) بشرط أن يكون من كلمتين واضحتين.`
    );
  } else {
    score -= 15;
    warnings.push(
      isEn
        ? `Too long (${sld.length} chars). Buyers prefer 6–14 characters.`
        : `طويل نسبياً (${sld.length} حرفاً). المشترون يفضلون بين 6 و 14 حرفاً.`
    );
  }

  // Hyphens & numbers
  const hasHyphen = sld.includes("-");
  const hasNumbers = /\d/.test(sld);
  if (!hasHyphen && !hasNumbers) {
    score += 15;
    positives.push(
      isEn
        ? "Clean letters only (no hyphens or numbers) — passes the Radio Test."
        : "أحرف صافية بدون شرطة (-) أو أرقام — يجتاز اختبار النطق."
    );
  } else {
    score -= 22;
    warnings.push(
      isEn
        ? "Contains hyphens or numbers, which sharply lowers resale demand."
        : "يحتوي على شرطة (-) أو أرقام، وهذا يخفض فرصة البيع وقيمته بشكل حاد."
    );
  }

  // Extension quality
  if (tld === "com") {
    score += 20;
    positives.push(
      isEn
        ? ".com is the #1 most liquid and trusted extension worldwide."
        : "امتداد .com هو الأقوى والأعلى طلباً وسيولة عالمياً."
    );
  } else if (["ai", "io", "co"].includes(tld)) {
    score += 8;
    warnings.push(
      isEn
        ? `.${tld} has solid tech demand, but beware of high renewal fees ($30–$80/yr).`
        : `امتداد .${tld} مطلوب في التقنية، لكن انتبه لارتفاع تكلفة تجديده السنوي ($30–$80).`
    );
  } else if (["xyz", "org", "net"].includes(tld)) {
    score += 2;
    warnings.push(
      isEn
        ? `.${tld} works best only with strong single-word or exact-match tech/community terms.`
        : `امتداد .${tld} ينجح غالباً فقط إذا كان الاسم من كلمة واحدة قوية أو مصطلحاً دقيقاً.`
    );
  } else {
    score -= 10;
    warnings.push(
      isEn
        ? `.${tld} has very low resale liquidity for beginners compared to .com.`
        : `امتداد .${tld} سيولته منخفضة للمبتدئين مقارنةً بـ .com.`
    );
  }

  // Vowel/pronounceability check
  const hasVowels = /[aeiouy]/.test(sld);
  const repeatedChars = /(.)\1{2,}/.test(sld);
  if (!hasVowels || repeatedChars) {
    score -= 12;
    warnings.push(
      isEn
        ? "Hard to pronounce or contains repeated characters."
        : "صعب النطق أو يحتوي على تكرار أحرف قد يربك المشتري."
    );
  }

  const clampedScore = Math.max(5, Math.min(100, score));
  let verdictAr = "ضعيف — الأفضل عدم شرائه والبحث عن بديل أنظف.";
  let verdictEn = "Weak — skip purchasing and search for a cleaner name.";
  if (clampedScore >= 80) {
    verdictAr = "ممتاز مبدئياً — انتقل لفحص العلامات التجارية (USPTO) والأرشيف قبل الشراء.";
    verdictEn = "Strong candidate — run USPTO Trademark & Wayback checks before buying.";
  } else if (clampedScore >= 60) {
    verdictAr = "متوسط — يصلح كعرض مخصص أو بعد التأكد من مبيعات مشابهة في NameBio.";
    verdictEn = "Moderate — verify comparable sales on NameBio before committing.";
  }

  return {
    domain: cleaned,
    sld,
    tld,
    score: clampedScore,
    positives,
    warnings,
    verdict: isEn ? verdictEn : verdictAr,
  };
}

export const DomainFlippingStudio: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  const [activeStage, setActiveStage] = useState<number>(1);
  const [candidateDomain, setCandidateDomain] = useState("CloudClinic.com");
  const [valuationNiche, setValuationNiche] = useState<
    "ai_saas" | "medical" | "finance" | "ecommerce" | "general"
  >("medical");

  // Pricing Calculator State
  const [buyCost, setBuyCost] = useState<number>(4.5);
  const [salePrice, setSalePrice] = useState<number>(299);
  const [commissionPct, setCommissionPct] = useState<number>(15);

  // Outbound Pitch & Listing Generator Variables
  const [pitchDomain, setPitchDomain] = useState("CloudClinic.com");
  const [pitchPrice, setPitchPrice] = useState("299");
  const [listingReserve, setListingReserve] = useState("120");
  const [listingNicheNote, setListingNicheNote] = useState("Telehealth, Clinics & SaaS");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Saved Progress Checklist
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(DOMAIN_CHECKLIST_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DOMAIN_CHECKLIST_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage quota
    }
  }, [checkedIds]);

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const analysis = useMemo(
    () => evaluateDomainCandidate(candidateDomain, isEn),
    [candidateDomain, isEn]
  );

  const valuationEstimate = useMemo(() => {
    if (!analysis) return null;
    const nicheMultiplierMap: Record<typeof valuationNiche, number> = {
      ai_saas: 1.45,
      finance: 1.4,
      medical: 1.3,
      ecommerce: 1.15,
      general: 1.0,
    };
    const tldBaseMultiplier =
      analysis.tld === "com"
        ? 1.5
        : ["ai", "io"].includes(analysis.tld)
          ? 1.25
          : analysis.tld === "co"
            ? 0.9
            : 0.55;
    const scoreFactor = Math.max(0.25, analysis.score / 100);
    const mult = nicheMultiplierMap[valuationNiche] * tldBaseMultiplier * scoreFactor;

    const wholesaleLow = Math.max(10, Math.round((25 * mult) / 5) * 5);
    const wholesaleHigh = Math.max(wholesaleLow + 15, Math.round((75 * mult) / 5) * 5);
    const binLow = Math.max(99, Math.round((220 * mult) / 10) * 10);
    const binHigh = Math.max(binLow + 120, Math.round((580 * mult) / 10) * 10);

    return {
      wholesaleLow,
      wholesaleHigh,
      binLow,
      binHigh,
    };
  }, [analysis, valuationNiche]);

  const feeAmount = Math.round(salePrice * (commissionPct / 100) * 100) / 100;
  const netProfit = Math.round((salePrice - feeAmount - buyCost) * 100) / 100;
  const roiPct = buyCost > 0 ? Math.round((netProfit / buyCost) * 100) : 0;

  const outboundEmailText = useMemo(() => {
    const cleanDom = pitchDomain.trim() || "ExampleName.com";
    const cleanPr = pitchPrice.trim() || "299";
    if (isEn) {
      return `Subject: ${cleanDom} — exact-match .com domain available\n\nHi [Founder / Team Name],\n\nI noticed your company's brand and wanted to reach out directly because I currently hold the domain ${cleanDom}.\n\nI'm open to transferring it via secure Escrow (Sedo / Afternic) at a Buy-It-Now price of $${cleanPr}.\n\nIf it aligns with your upcoming campaigns or rebranding, let me know and I'll share the direct checkout link.\n\nBest regards,\n[Your Name]`;
    }
    return `الموضوع: الدومين ${cleanDom} متاح للاستحواذ المباشر\n\nمرحباً [اسم المسؤول/الشركة]،\n\nتابعت نشاطكم المميز في هذا المجال، وأحببت إبلاغكم بشكل مباشر أنني أمتلك حالياً الدومين التجاري (${cleanDom}).\n\nالدومين نظيف وجاهز للنقل الفوري عبر وسيط ضمان آمن (Escrow من خلال Sedo أو Afternic) بسعر شراء مباشر قدره $${cleanPr}.\n\nإذا كان يناسب خططكم التوسعية أو إطلاق خدمة جديدة، يسعدني تزويدكم برابط الشراء الآمن لإتمام النقل خلال ساعات.\n\nمع التحية،\n[اسمك]`;
  }, [pitchDomain, pitchPrice, isEn]);

  const marketplaceListingText = useMemo(() => {
    const cleanDom = pitchDomain.trim() || "ExampleName.com";
    const cleanBin = pitchPrice.trim() || "299";
    const cleanReserve = listingReserve.trim() || "120";
    const cleanUse = listingNicheNote.trim() || "SaaS & Modern Business";
    if (isEn) {
      return `Listing Title: ${cleanDom} — Clean, Brandable Domain for ${cleanUse}\nBuy-It-Now (Sedo / Afternic): $${cleanBin} | Flippa Auction Reserve: $${cleanReserve}\n\nHighlights:\n• Short, memorable & passes the Radio Test (no hyphens or numbers)\n• Ideal for: ${cleanUse}\n• Clean trademark & Wayback archive check\n• Fast transfer via Registrar Push or EPP Auth Code (100% protected by Sedo / Flippa Escrow)`;
    }
    return `عنوان العرض: ${cleanDom} — اسم تجاري نظيف وقابل للعلامة التجارية في مجال ${cleanUse}\nسعر الشراء الفوري (BIN على Sedo / Afternic): $${cleanBin} | الحد الأدنى لمزاد Flippa: $${cleanReserve}\n\nأبرز المميزات:\n• سهل النطق والكتابة من أول مرة (بدون شرطات أو أرقام)\n• مثالي لمشاريع: ${cleanUse}\n• خالٍ من مشاكل العلامات التجارية مع سجل أرشيف نظيف\n• تسليم فوري وآمن عبر Internal Push أو كود EPP من خلال وساطة ضمان Sedo / Flippa Escrow`;
  }, [pitchDomain, pitchPrice, listingReserve, listingNicheNote, isEn]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const currentStageDef = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Studio Hero Header */}
      <section className="card p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-400">
              <Globe className="w-4 h-4" />
              <span>
                {t(
                  "الدليل التنفيذي المتكامل لتجارة الدومينات وخدمات التسمية",
                  "Complete Step-by-Step Domain Flipping & Naming Playbook"
                )}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t(
                "الكسب من بيع الدومينات: من الاختيار والتسعير حتى التحويل البنكي",
                "Domain Flipping: Selection, Pricing, Listing & Safe Escrow Payout"
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {t(
                "شرح عملي متسلسل في 6 مراحل: ابدأ برأسمال $0 عبر خدمة اقتراح الأسماء أو الوساطة، أو طبّق استراتيجية اقتناص الدومينات بعروض $1–$5 مع حماية كاملة من العلامات التجارية وفخ التجديد.",
                "6 sequential stages: start with $0 via business naming/brokering, or carefully flip $1–$5 promo domains while avoiding trademark disputes and Year-2 renewal traps."
              )}
            </p>
          </div>
          <div className="shrink-0 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-center">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {t("تقدم التنفيذ", "Checklist Progress")}
            </div>
            <div className="text-lg font-extrabold font-mono-num text-teal-700 dark:text-teal-400">
              {checkedIds.length} / {PRE_BUY_CHECKLIST.length}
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

      {/* Active Stage Container */}
      <section className="card p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t(currentStageDef.titleAr, currentStageDef.titleEn)}
          </h3>
          <span className="text-xs font-semibold font-mono-num text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            {activeStage} / 6
          </span>
        </div>

        {/* STAGE 1: Safe Start ($0 vs $1-$5) */}
        {activeStage === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-emerald-600 text-white">
                    {t("المسار أ: رأسمال $0 (الأكثر أماناً)", "Path A: $0 Capital (Zero Risk)")}
                  </span>
                  <DollarSign className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100">
                  {t(
                    "خدمة اقتراح أسماء المشاريع + الوساطة (Brokering)",
                    "Business Naming Research & Domain Brokering"
                  )}
                </h4>
                <ul className="text-xs md:text-sm text-slate-700 dark:text-slate-300 space-y-2 list-disc ps-5">
                  <li>
                    {t(
                      "لا تشتري أي دومين مسبقاً: قدّم على خمسات أو Fiverr خدمة «ابتكار 10 أسماء تجارية متاحة كـ .com وخالية من العلامات التجارية» مقابل $15–$50.",
                      "Buy nothing upfront: sell '10 trademark-clean, available .com brand names' on Fiverr/Khamsat for $15–$50."
                    )}
                  </li>
                  <li>
                    {t(
                      "أو اعمل كوسيط (Broker): تواصل مع مالك دومين معروض للبيع واتفق معه على عمولة 10%–15% عند إحضارك للمشتري عبر Sedo.",
                      "Or act as a broker: partner with an existing domain owner for a 10%–15% commission via Escrow."
                    )}
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-amber-600 text-white">
                    {t("المسار ب: $1–$5 (اقتناص العروض)", "Path B: $1–$5 Promo Flipping")}
                  </span>
                  <Tag className="w-5 h-5 text-amber-700 dark:text-amber-400" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100">
                  {t(
                    "شراء دومين واحد مدروس وإعادة بيعه",
                    "Buying 1 Vetted Promo Domain to Flip"
                  )}
                </h4>
                <ul className="text-xs md:text-sm text-slate-700 dark:text-slate-300 space-y-2 list-disc ps-5">
                  <li>
                    {t(
                      "تستفيد من عروض السنة الأولى في Porkbun أو Namecheap (أو مزادات التصفيات الرخيصة) بميزانية $1–$5 لامتداد .com/.co/.xyz القوي فقط.",
                      "Use first-year registrar promos ($1–$5) or closeouts only after full selection + trademark checks."
                    )}
                  </li>
                  <li>
                    {t(
                      "قاعدة ذهبية: لا تشترِ 10 دومينات عشوائية! اشترِ دوميناً واحداً فقط ولا تشترِ غيره قبل عرض الأول وتعلّم السوق.",
                      "Golden rule: never bulk-buy 10 random domains. Buy max 1–2 vetted names first."
                    )}
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/70 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm text-rose-900 dark:text-rose-200 space-y-1">
                <p className="font-bold">
                  {t("تنبيه فخ التجديد (Renewal Trap):", "Warning: Year-2 Renewal Trap:")}
                </p>
                <p>
                  {t(
                    "قد يكون الدومين بـ $2 في السنة الأولى (مثل .co أو .xyz أو عروض كوبونات)، لكن تجديده في السنة الثانية يصل إلى $15–$40! لذلك عطّل التجديد التلقائي فوراً ولا تعتمد على بيع مضمون خلال 48 ساعة.",
                    "A $2 first-year promo can jump to $15–$40 on renewal. Always disable Auto-Renew immediately and expect realistic holding times (weeks to months), never overnight guarantees."
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: Domain Selection & Interactive Evaluator */}
        {activeStage === 2 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm">
              {[
                {
                  titleAr: "1. الطول المثالي (6–14 حرفاً)",
                  titleEn: "1. Ideal Length (6–14 chars)",
                  descAr: "كلمتان واضحتان كحد أقصى (مثل FlowCare.com) سهل التذكر والكتابة.",
                  descEn: "Max 2 clear words (e.g., FlowCare.com) for instant recall.",
                },
                {
                  titleAr: "2. اختبار الراديو (Radio Test)",
                  titleEn: "2. Radio Test",
                  descAr: "لو سمعه شخص في مكالمة هل سيكتبه صحيحاً من أول مرة دون شرطات (-) أو أرقام؟",
                  descEn: "If spoken aloud once, can someone spell it with zero hyphens or digits?",
                },
                {
                  titleAr: "3. أولوية الامتداد (.com أولاً)",
                  titleEn: "3. Extension Priority (.com first)",
                  descAr: "يمثل .com أكثر من 70% من مبيعات المبتدئين، يليه .ai / .co للتقنية.",
                  descEn: ".com drives the majority of beginner liquid sales, followed by .ai / .co.",
                },
                {
                  titleAr: "4. القابلية التجارية (Commercial Intent)",
                  titleEn: "4. Commercial Buyer Intent",
                  descAr: "ابحث عن مجالات تدفع مالاً: عيادات، عقارات، SaaS، أدوات ذكاء اصطناعي، لوجستيات.",
                  descEn: "Target funded niches: clinics, real estate, B2B SaaS, AI tools, logistics.",
                },
              ].map((rule, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1"
                >
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {t(rule.titleAr, rule.titleEn)}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    {t(rule.descAr, rule.descEn)}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Domain Evaluator & Valuation Estimator */}
            <div className="p-5 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/25 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <h4 className="font-bold text-slate-900 dark:text-slate-100">
                  {t(
                    "أداة الفحص وتثمين القيمة التقديرية للدومين (مجانية 100%)",
                    "Interactive Domain Quality & Valuation Estimator"
                  )}
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="relative sm:col-span-7">
                  <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type="text"
                    value={candidateDomain}
                    onChange={(e) => setCandidateDomain(e.target.value)}
                    dir="ltr"
                    placeholder="e.g. CloudClinic.com"
                    className="w-full ps-9 pe-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <select
                  value={valuationNiche}
                  onChange={(e) =>
                    setValuationNiche(
                      e.target.value as "ai_saas" | "medical" | "finance" | "ecommerce" | "general"
                    )
                  }
                  aria-label={t("القطاع التجاري للدومين", "Commercial Sector")}
                  className="sm:col-span-5 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="ai_saas">{t("ذكاء اصطناعي وSaaS (طلب مرتفع)", "AI & SaaS (High Demand)")}</option>
                  <option value="medical">{t("عيادات وصحة (B2B قوي)", "Medical & Clinics")}</option>
                  <option value="finance">{t("مالية وعقارات", "Finance & Real Estate")}</option>
                  <option value="ecommerce">{t("متاجر وتجارة إلكترونية", "E-Commerce & Retail")}</option>
                  <option value="general">{t("اسم تجاري عام", "General Brandable")}</option>
                </select>
              </div>

              {analysis ? (
                <div className="space-y-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-mono font-bold text-base text-slate-900 dark:text-slate-100">
                      {analysis.domain}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-extrabold font-mono-num ${
                        analysis.score >= 80
                          ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                          : analysis.score >= 60
                            ? "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300"
                            : "bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300"
                      }`}
                    >
                      {t(`النتيجة: ${analysis.score} / 100`, `Score: ${analysis.score} / 100`)}
                    </span>
                  </div>

                  {valuationEstimate && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {t("تثمين البيع السريع / مزاد Flippa", "Quick Wholesale / Flippa Auction")}
                        </div>
                        <div className="text-base font-extrabold font-mono-num text-slate-900 dark:text-slate-100">
                          ${valuationEstimate.wholesaleLow} – ${valuationEstimate.wholesaleHigh}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70">
                        <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                          {t("التثمين الموصى به (Sedo / Afternic BIN)", "Recommended End-User BIN (Sedo / Afternic)")}
                        </div>
                        <div className="text-base font-extrabold font-mono-num text-emerald-700 dark:text-emerald-400">
                          ${valuationEstimate.binLow} – ${valuationEstimate.binHigh}
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="text-xs md:text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {analysis.verdict}
                  </p>

                  {analysis.positives.length > 0 && (
                    <ul className="text-xs text-emerald-700 dark:text-emerald-400 space-y-1">
                      {analysis.positives.map((p, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {analysis.warnings.length > 0 && (
                    <ul className="text-xs text-amber-700 dark:text-amber-400 space-y-1">
                      {analysis.warnings.map((w, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Mandatory External Legal/History/Comps Checks */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                    <a
                      href="https://tmsearch.uspto.gov/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <span>{t("فحص العلامة التجارية USPTO", "Check USPTO Trademarks")}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`https://web.archive.org/web/*/${encodeURIComponent(analysis.domain)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <span>{t("فحص تاريخ الدومين Wayback", "Check Wayback History")}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://namebio.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <span>{t("مقارنة مبيعات NameBio", "Check NameBio Comps")}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t(
                    "أدخل اسماً متبوعاً بالامتداد مثل NameClinic.com لتقييمه فوراً.",
                    "Enter a domain with extension (e.g. NameClinic.com) to analyze it."
                  )}
                </p>
              )}
            </div>
          </div>
        )}

        {/* STAGE 3: Safe Registrar Purchase */}
        {activeStage === 3 && (
          <div className="space-y-4 text-xs md:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  step: "1",
                  titleAr: "البحث واكتشاف الفرص",
                  titleEn: "Discover & Filter",
                  bodyAr:
                    "استخدم ExpiredDomains.net (فلتر: No Numbers, No Hyphens, .com, Deleted) أو InstantDomainSearch لتوليد أسماء جديدة متاحة فوراً.",
                  bodyEn:
                    "Use ExpiredDomains.net (filter: No hyphens/numbers, .com) or InstantDomainSearch for clean fresh registrations.",
                  link: "https://www.expireddomains.net/",
                  linkLabel: "ExpiredDomains.net",
                },
                {
                  step: "2",
                  titleAr: "اختيار المسجّل الأرخص والأكثر أماناً",
                  titleEn: "Pick Transparent Registrar",
                  bodyAr:
                    "سجّل عبر Porkbun أو Namecheap أو Cloudflare Registrar (أرخص رسوم + WHOIS Privacy مجانية). تجنب الشركات التي ترفع التجديد إلى 25$+ وتبيع إضافات غير لازمة.",
                  bodyEn:
                    "Register via Porkbun, Namecheap, or Cloudflare (lowest markup + free WHOIS privacy). Uncheck paid SSL/email upsells.",
                  link: "https://porkbun.com/",
                  linkLabel: "Porkbun",
                },
                {
                  step: "3",
                  titleAr: "تأمين الحساب بعد الدفع فوراً",
                  titleEn: "Lock & Secure Immediately",
                  bodyAr:
                    "فعّل حماية WHOIS المجانية، فعّل المصادقة الثنائية (2FA)، فعّل قفل النقل (Registrar Lock)، وأوقف التجديد التلقائي (Auto-Renew Off) للمراقبة.",
                  bodyEn:
                    "Confirm free WHOIS Privacy, turn on 2FA, keep Registrar Lock ON, and toggle Auto-Renew OFF so you decide manually.",
                  link: "https://www.namecheap.com/",
                  linkLabel: "Namecheap",
                },
              ].map((card) => (
                <div
                  key={card.step}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold">
                      {card.step}
                    </span>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">
                      {t(card.titleAr, card.titleEn)}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t(card.bodyAr, card.bodyEn)}
                    </p>
                  </div>
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    <span>{card.linkLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/70 text-xs md:text-sm text-blue-900 dark:text-blue-200">
              <strong className="block mb-1">
                {t("ملاحظة قاعدة الـ 60 يوماً (ICANN Lock):", "Important ICANN 60-Day Transfer Rule:")}
              </strong>
              {t(
                "أي دومين مسجّل حديثاً لا يمكن نقله إلى مسجّل آخر قبل مرور 60 يوماً، ولكن يمكنك بيعه فوراً عبر «الدفع الداخلي» (Internal Push) لمشتري يفتح حساباً مجانياً في نفس المسجّل (مثلاً من Namecheap إلى Namecheap في 5 دقائق).",
                "Newly registered domains cannot transfer between registrars for 60 days, but you CAN still sell immediately via a free 'Internal Account Push' inside the same registrar."
              )}
            </div>
          </div>
        )}

        {/* STAGE 4: Realistic Pricing & Net Profit Calculator */}
        {activeStage === 4 && (
          <div className="space-y-5">
            {/* Pricing Tiers */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm text-start border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pe-3 text-start">{t("الفئة", "Tier")}</th>
                    <th className="py-2.5 pe-3 text-start">{t("النطاق السعري", "Price Range")}</th>
                    <th className="py-2.5 text-start">{t("متى تستخدمه؟", "Best Fit")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="py-2.5 pe-3 font-bold">{t("تصفية سريعة (Wholesale)", "Quick Wholesale")}</td>
                    <td className="py-2.5 pe-3 font-mono font-bold text-teal-700 dark:text-teal-400">$25 – $99</td>
                    <td className="py-2.5">{t("دومين جيد وتريد تدوير رأس المال سريعاً خلال أسابيع.", "Fast cash turnover when selling to other domainers.")}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-3 font-bold">{t("شركات ناشئة (Startup Starter)", "Startup Starter")}</td>
                    <td className="py-2.5 pe-3 font-mono font-bold text-teal-700 dark:text-teal-400">$199 – $499</td>
                    <td className="py-2.5">{t("أفضل نقطة حلوة للمبتدئين: سعر مغري لصاحب مشروع صغير بدون مفاوضات معقدة.", "Sweet spot for beginners: affordable BIN for small businesses.")}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-3 font-bold">{t("علامة تجارية .com من كلمتين", "2-Word Brandable .com")}</td>
                    <td className="py-2.5 pe-3 font-mono font-bold text-teal-700 dark:text-teal-400">$500 – $1,999</td>
                    <td className="py-2.5">{t("اسم قوي في قطاع مربح مع وجود عشرات الشركات المشابهة.", "Strong commercial 2-word .com with multiple end-user buyers.")}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-3 font-bold">{t("كلمة واحدة فائقة القوة", "Premium 1-Word")}</td>
                    <td className="py-2.5 pe-3 font-mono font-bold text-teal-700 dark:text-teal-400">$2,000+</td>
                    <td className="py-2.5">{t("نادر جداً في التسجيل اليدوي — يتطلب مبيعات موثقة في NameBio.", "Rare via hand-registration; verify comps strictly on NameBio.")}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between flex-wrap gap-2">
              <span>
                {t(
                  "لا تثق بتقييمات المواقع الآلية (Automated Bots) التي تضع أسعاراً خيالية؛ قارن دائماً بمبيعات حقيقية على NameBio.",
                  "Never rely on inflated automated domain appraisal bots; check real completed sales on NameBio."
                )}
              </span>
              <a
                href="https://namebio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline"
              >
                <span>NameBio.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Interactive Net Profit Calculator */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <Calculator className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <span>{t("حاسبة صافي ربح بيع الدومين (بعد عمولة المنصة)", "Net Profit & Commission Calculator")}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("تكلفة الشراء ($)", "Buy Cost ($)")}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={buyCost}
                    onChange={(e) => setBuyCost(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("سعر البيع المتوقع ($)", "Sale Price ($)")}
                  </span>
                  <input
                    type="number"
                    min={1}
                    step={10}
                    value={salePrice}
                    onChange={(e) => setSalePrice(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {t("عمولة المنصة (%)", "Platform Fee (%)")}
                  </span>
                  <select
                    value={commissionPct}
                    onChange={(e) => setCommissionPct(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm"
                  >
                    <option value={10}>10% (Sedo Landing / Escrow Direct)</option>
                    <option value={15}>15% (Afternic / Sedo MLS)</option>
                    <option value={20}>20% (Standard Marketplace)</option>
                    <option value={25}>25% (Non-nameserver Listing)</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("العمولة المخصومة", "Platform Fee")}</div>
                  <div className="text-base font-bold font-mono-num text-rose-600 dark:text-rose-400">-${feeAmount}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("صافي ربحك الحقيقي", "Net Profit")}</div>
                  <div className="text-base font-extrabold font-mono-num text-emerald-700 dark:text-emerald-400">
                    ${netProfit}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] text-slate-500">{t("العائد على التكلفة (ROI)", "Return on Cost")}</div>
                  <div className="text-base font-bold font-mono-num text-slate-900 dark:text-slate-100">
                    {buyCost > 0 ? `${roiPct}%` : "∞ ($0)"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 5: Listing & Outbound Marketing */}
        {activeStage === 5 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">
                  {t("خطوات عرض الدومين في Sedo و Afternic", "How to List on Sedo & Afternic")}
                </h4>
                <ol className="list-decimal ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    {t(
                      "أنشئ حساباً مجانياً في Afternic.com و Sedo.com وأضف اسم الدومين.",
                      "Create free seller accounts on Afternic.com and Sedo.com and add your domain."
                    )}
                  </li>
                  <li>
                    {t(
                      "أثبت الملكية بإضافة سجل TXT أو CNAME في لوحة DNS عند مسجّلك (تستغرق 5 دقائق).",
                      "Verify ownership via TXT/CNAME DNS record at your registrar (5 mins)."
                    )}
                  </li>
                  <li>
                    {t(
                      "ضع سعر «اشترِ الآن» (Buy It Now - BIN) واضحاً لأن 80% من المشتريات السريعة تتم بالسعر الفوري وليس بالمفاوضة.",
                      "Set a clear Buy-It-Now (BIN) price—most faster sales close without long haggling."
                    )}
                  </li>
                  <li>
                    {t(
                      "وجّه خوادم الأسماء (Nameservers) لصفحة بيع جاهزة مثل ns1.sedoparking.com أو ns1.afternic.com ليظهر لزوار الدومين زر الشراء ويخفض العمولة.",
                      "Point Nameservers to a For-Sale lander (Sedo/Afternic) so direct visitors see a Buy button and you get lower fees."
                    )}
                  </li>
                </ol>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3 bg-slate-50/70 dark:bg-slate-800/50">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">
                    {t("نموذج رسالة تسويق مباشر (Outbound)", "Ready Outbound Sales Pitch")}
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleCopy("outbound", outboundEmailText)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 dark:bg-teal-600 text-white cursor-pointer"
                  >
                    {copiedKey === "outbound" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === "outbound" ? t("تم النسخ", "Copied") : t("نسخ الرسالة", "Copy")}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={pitchDomain}
                    onChange={(e) => setPitchDomain(e.target.value)}
                    dir="ltr"
                    placeholder="Domain.com"
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs"
                  />
                  <input
                    type="text"
                    value={pitchPrice}
                    onChange={(e) => setPitchPrice(e.target.value)}
                    dir="ltr"
                    placeholder="299"
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs"
                  />
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed">
                  {outboundEmailText}
                </pre>
              </div>
            </div>

            {/* Interactive Sedo & Flippa Listing Copy Generator */}
            <div className="p-5 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  {t(
                    "مولّد بطاقة العرض الجاهزة لمنصتي Sedo و Flippa",
                    "Ready-to-Paste Sedo & Flippa Listing Copy Generator"
                  )}
                </h4>
                <button
                  type="button"
                  onClick={() => handleCopy("marketplace_listing", marketplaceListingText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white cursor-pointer"
                >
                  {copiedKey === "marketplace_listing" ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedKey === "marketplace_listing"
                      ? t("تم نسخ العرض", "Listing Copied")
                      : t("نسخ بطاقة العرض", "Copy Listing")}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("الاستخدام المقترح للمشتري", "Target Use Case")}
                  </span>
                  <input
                    type="text"
                    value={listingNicheNote}
                    onChange={(e) => setListingNicheNote(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("سعر الشراء الفوري BIN ($)", "Buy-It-Now ($)")}
                  </span>
                  <input
                    type="text"
                    value={pitchPrice}
                    onChange={(e) => setPitchPrice(e.target.value)}
                    dir="ltr"
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {t("الحد الأدنى للمزاد Flippa ($)", "Flippa Reserve ($)")}
                  </span>
                  <input
                    type="text"
                    value={listingReserve}
                    onChange={(e) => setListingReserve(e.target.value)}
                    dir="ltr"
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono-num"
                  />
                </label>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed">
                {marketplaceListingText}
              </pre>
            </div>

            {/* Flippa Step-by-Step + Marketplace Links */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 space-y-3 text-xs md:text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">
                  {t(
                    "خطوات عرض وبيع الدومين على منصة Flippa (مزاد أو سعر فوري)",
                    "How to List & Sell Domains on Flippa (Auctions & Buy-Now)"
                  )}
                </h4>
                <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                  {t(
                    "تنبيه: Flippa تفرض رسوم إدراج — ابدأ بـ Sedo/Afternic مجاناً أولاً",
                    "Note: Flippa charges a listing fee — start free on Sedo/Afternic first"
                  )}
                </span>
              </div>
              <ol className="list-decimal ps-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                <li>
                  {t(
                    "سجّل في Flippa.com واختر «Sell a Domain»، ثم تحقق من ملكية الدومين عبر سجل TXT في إعدادات DNS.",
                    "Sign up on Flippa.com, choose 'Sell a Domain', and verify ownership via a DNS TXT record."
                  )}
                </li>
                <li>
                  {t(
                    "اختر بين المزاد المفتوح (Auction مع سعر احتياطي Reserve) أو البيع المباشر (Classified / Buy Now) للأسماء القوية ذات الطلب العالي.",
                    "Choose Auction (with Reserve price) or Classified Buy-Now for high-demand domains."
                  )}
                </li>
                <li>
                  {t(
                    "استخدم خدمة الضمان المدمجة (Flippa Escrow / Escrow.com) حصراً لتحصيل المبلغ قبل إرسال كود EPP أو تنفيذ Push.",
                    "Always settle through Flippa Escrow / Escrow.com before sharing your EPP code or initiating Push."
                  )}
                </li>
              </ol>

              {/* Sedo vs Afternic vs Flippa Comparison Table */}
              <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-xs text-start border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 px-3 text-start">{t("المنصة", "Marketplace")}</th>
                      <th className="py-2.5 px-3 text-start">{t("رسوم الإدراج", "Listing Fee")}</th>
                      <th className="py-2.5 px-3 text-start">{t("عمولة البيع", "Success Fee")}</th>
                      <th className="py-2.5 px-3 text-start">{t("الأنسب لـ", "Best Fit")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                    <tr>
                      <td className="py-2.5 px-3 font-bold">Sedo</td>
                      <td className="py-2.5 px-3 font-mono-num">$0</td>
                      <td className="py-2.5 px-3 font-mono-num">10% – 15%</td>
                      <td className="py-2.5 px-3">{t("المبتدئين، صفحات الشراء الفوري، والعملاء الأوروبيين.", "Beginners, Buy-Now landers, and global/EU buyers.")}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold">Afternic</td>
                      <td className="py-2.5 px-3 font-mono-num">$0</td>
                      <td className="py-2.5 px-3 font-mono-num">15% – 25%</td>
                      <td className="py-2.5 px-3">{t("أوسع شبكة توزيع تلقائي داخل GoDaddy ومسجلي النطاقات.", "Widest registrar network distribution (GoDaddy MLS).")}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold">Flippa</td>
                      <td className="py-2.5 px-3 font-mono-num">~$29+</td>
                      <td className="py-2.5 px-3 font-mono-num">10%</td>
                      <td className="py-2.5 px-3">{t("المزادات المفتوحة أو بيع الدومين مع موقع/مشروع جاهز.", "Auctions or bundled starter sites + domain packages.")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href="https://sedo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-teal-500"
                >
                  <span>Sedo ($0 عرض)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.afternic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-teal-500"
                >
                  <span>Afternic ($0 عرض)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://flippa.com/domains"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-teal-500"
                >
                  <span>Flippa Domains</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 6: Escrow Transfer & Legal Checklist */}
        {activeStage === 6 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              {[
                {
                  num: "1",
                  titleAr: "المشتري يدفع لوسيط الضمان",
                  titleEn: "Buyer Pays Escrow",
                  descAr: "يدفع المشتري المبلغ لـ Sedo أو Afternic وليس لك مباشرة لضمان الثقة.",
                  descEn: "Buyer funds Sedo/Afternic Escrow securely.",
                },
                {
                  num: "2",
                  titleAr: "فك القفل وإرسال كود EPP",
                  titleEn: "Unlock & Send EPP Code",
                  descAr: "تفك Registrar Lock وترسل رمز التحويل (EPP / Auth Code) أو تقوم بـ Push داخلي.",
                  descEn: "Disable transfer lock & provide EPP/Auth code (or internal push).",
                },
                {
                  num: "3",
                  titleAr: "استلام المشتري وتأكيد النقل",
                  titleEn: "Transfer Completes",
                  descAr: "يدخل الدومين في حساب المشتري خلال دقائق (Push) أو 5 أيام (Transfer).",
                  descEn: "Domain lands in buyer account (minutes for Push, ~5 days transfer).",
                },
                {
                  num: "4",
                  titleAr: "استلام أرباحك الصافية",
                  titleEn: "Safe Payout Released",
                  descAr: "تحوّل المنصة المبلغ الصافي إلى PayPal أو Payoneer أو حسابك البنكي.",
                  descEn: "Platform releases net funds to PayPal, Payoneer, or Bank.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-1.5"
                >
                  <div className="flex items-center gap-2 font-bold text-teal-700 dark:text-teal-400">
                    <ArrowRightLeft className="w-4 h-4" />
                    <span>{t(`الخطوة ${step.num}`, `Step ${step.num}`)}</span>
                  </div>
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {t(step.titleAr, step.titleEn)}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(step.descAr, step.descEn)}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Pre-Sale Checklist */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <Lock className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>{t("قائمة التحقق والأمان الإلزامية قبل وأثناء البيع", "Mandatory Legal & Transfer Safety Checklist")}</span>
              </div>
              <div className="space-y-2">
                {PRE_BUY_CHECKLIST.map((item) => {
                  const done = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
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
          </div>
        )}

        {/* Stage Stepper Navigation Footer */}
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
