import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Globe,
  Landmark,
  MapPin,
  Search,
  ShieldAlert,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  Wrench,
} from "lucide-react";
import { COUNTRY_WITHDRAWAL_GUIDES } from "../data/localWithdrawalGuides";
import { CountrySelector } from "./withdrawal-guide/CountrySelector";
import { WithdrawalGuidePage } from "./withdrawal-guide/WithdrawalGuidePage";
import { HonestRiskRadarView, ToolsCatalogView } from "./ToolsAndRiskRadarView";
import {
  ANTI_SCAM_RULES,
  FREE_HELPER_TOOLS,
  TRUSTED_PLATFORMS,
  type TrustedPlatform,
} from "../data/trustedPlatforms";
import { GOLDEN_SCAM_RULES } from "../utils/scamShield";

const CATEGORIES: Array<{ id: string; label: string }> = [
  { id: "all", label: "جميع المواقع" },
  { id: "micro-services", label: "خدمات مصغرة" },
  { id: "freelance", label: "عمل حر" },
  { id: "translation", label: "ترجمة، تفريغ وكتابة" },
  { id: "ai-tasks", label: "مهام وأبحاث ذكية" },
  { id: "testing", label: "اختبار ومقابلات" },
  { id: "digital-products", label: "منتجات رقمية" },
  { id: "stock-media", label: "بيع الصور والفيديو" },
  { id: "domains", label: "بيع الدومينات" },
  { id: "social-brokering", label: "وساطة الحسابات والقنوات" },
  { id: "youtube-ai", label: "يوتيوب وأتمتة AI" },
  { id: "telegram", label: "تلجرام وبوتات" },
  { id: "apps-console", label: "تطبيقات و Google Play" },
  { id: "tutoring", label: "تدريس أونلاين" },
  { id: "micro-earning", label: "دخل جيب (القائمة الذهبية)" },
];

type RegionFilter = "all" | "mena" | "global" | "us_uk_eu";
type LanguageFilter = "all" | "ar" | "en";

const TOOL_CATEGORIES = [
  "الكل",
  "تنفيذ خدمات · $0",
  "تقليل تكاليف · $0",
  "برمجة وبنية تحتية · $0",
  "تطوير ومهارات · $0",
] as const;

function inferLanguageTag(platform: TrustedPlatform): "ar" | "en" | "both" {
  if (platform.languageTag) return platform.languageTag;
  const req = platform.languageRequirement;
  const hasAr = req.includes("العربية") || req.toLowerCase().includes("arabic");
  const hasEn = req.includes("الإنجليزية") || req.toLowerCase().includes("english");
  if (hasAr && hasEn) return "both";
  if (hasAr) return "ar";
  return "en";
}

function inferArabFriendly(platform: TrustedPlatform): boolean {
  if (typeof platform.arabFriendly === "boolean") return platform.arabFriendly;
  const langTag = inferLanguageTag(platform);
  if (langTag === "ar" || langTag === "both") return true;
  const regions = platform.supportedRegions?.join(" ") ?? "";
  if (
    regions.includes("MENA") ||
    regions.includes("العربي") ||
    regions.includes("السعودية") ||
    regions.includes("الخليج") ||
    regions.includes("Global")
  ) {
    return !regions.includes("الولايات المتحدة") || regions.includes("Global") || regions.includes("MENA");
  }
  const text = `${platform.name} ${platform.summary} ${platform.honestNote}`;
  if (text.includes("عرب") || text.includes("Payoneer") || text.includes("عالمي")) {
    return true;
  }
  return false;
}

function inferRegions(platform: TrustedPlatform): string[] {
  if (platform.supportedRegions && platform.supportedRegions.length > 0) {
    return platform.supportedRegions;
  }
  const langTag = inferLanguageTag(platform);
  if (langTag === "ar") return ["الشرق الأوسط وشمال أفريقيا (MENA)"];
  if (langTag === "both") return ["الشرق الأوسط وشمال أفريقيا (MENA)", "عالمي (Global)"];
  return ["عالمي (Global)"];
}

function matchesRegionFilter(platform: TrustedPlatform, regionFilter: RegionFilter): boolean {
  if (regionFilter === "all") return true;
  const regions = inferRegions(platform).join(" ");
  if (regionFilter === "mena") {
    return (
      Boolean(platform.arabFriendly) ||
      regions.includes("MENA") ||
      regions.includes("السعودية") ||
      regions.includes("الخليج") ||
      regions.includes("العربي") ||
      inferLanguageTag(platform) === "ar"
    );
  }
  if (regionFilter === "global") {
    return regions.includes("Global") || regions.includes("عالمي");
  }
  if (regionFilter === "us_uk_eu") {
    return (
      regions.includes("الولايات المتحدة") ||
      regions.includes("المملكة المتحدة") ||
      regions.includes("كندا") ||
      regions.includes("أوروبا") ||
      regions.includes("أستراليا")
    );
  }
  return true;
}

function getEarningRealityTier(platform: TrustedPlatform): {
  label: string;
  classes: string;
} {
  const text = `${platform.estimated3DayPotential} ${platform.categoryLabel}`.toLowerCase();
  if (
    platform.category === "micro-earning" ||
    text.includes("دخل جيب") ||
    text.includes("منخفض") ||
    text.includes("هدايا منتجات")
  ) {
    return {
      label: "دخل جيب منخفض",
      classes:
        "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700",
    };
  }
  if (
    text.includes("عالي") ||
    text.includes("مرتفع") ||
    text.includes("$100") ||
    text.includes("$120") ||
    text.includes("$150") ||
    text.includes("$200") ||
    text.includes("$500") ||
    text.includes("$40") ||
    text.includes("$50+")
  ) {
    return {
      label: "عائد مرتفع / مهارة",
      classes:
        "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
    };
  }
  return {
    label: "عائد متوسط / متدرج",
    classes:
      "bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  };
}

export const TrustedPlatformsDirectory: React.FC = () => {
  const [viewMode, setViewMode] = useState<"platforms" | "tools" | "radar" | "withdrawal">(
    "platforms"
  );
  const [selectedCountryId, setSelectedCountryId] = useState<string>(
    COUNTRY_WITHDRAWAL_GUIDES[0].id
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("all");
  const [languageFilter, setLanguageFilter] = useState<LanguageFilter>("all");
  const [arabOnly, setArabOnly] = useState(false);
  const [toolFilter, setToolFilter] = useState<string>("الكل");
  const [selectedPlatform, setSelectedPlatform] = useState<TrustedPlatform | null>(
    TRUSTED_PLATFORMS[0]
  );

  const selectedCountryGuide =
    COUNTRY_WITHDRAWAL_GUIDES.find((c) => c.id === selectedCountryId) ??
    COUNTRY_WITHDRAWAL_GUIDES[0];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TRUSTED_PLATFORMS.filter((p) => {
      const matchCat = category === "all" || p.category === category;
      const matchRegion = matchesRegionFilter(p, regionFilter);
      const langTag = inferLanguageTag(p);
      const matchLang =
        languageFilter === "all" ||
        (languageFilter === "ar" && (langTag === "ar" || langTag === "both")) ||
        (languageFilter === "en" && (langTag === "en" || langTag === "both"));
      const matchArab = !arabOnly || inferArabFriendly(p);
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.payoutMethods.some((m) => m.toLowerCase().includes(q)) ||
        (p.supportedRegions ?? []).some((r) => r.toLowerCase().includes(q));
      return matchCat && matchRegion && matchLang && matchArab && matchSearch;
    });
  }, [search, category, regionFilter, languageFilter, arabOnly]);

  const activePlatform =
    selectedPlatform && filtered.some((p) => p.id === selectedPlatform.id)
      ? selectedPlatform
      : filtered[0] ?? selectedPlatform;

  const resetAllFilters = () => {
    setSearch("");
    setCategory("all");
    setRegionFilter("all");
    setLanguageFilter("all");
    setArabOnly(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header & View Mode Switcher */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setViewMode("platforms")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === "platforms"
                ? "bg-slate-900 dark:bg-teal-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            دليل المنصات الموثوقة ({TRUSTED_PLATFORMS.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode("tools")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === "tools"
                ? "bg-slate-900 dark:bg-teal-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            مختبرات الهندسة وأدوات AI
          </button>
          <button
            type="button"
            onClick={() => setViewMode("radar")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === "radar"
                ? "bg-rose-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            الرادار الصريح للمخاطر والاحتيال
          </button>
          <button
            type="button"
            onClick={() => setViewMode("withdrawal")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === "withdrawal"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />
            دليل السحب المحلي حسب الدولة
          </button>
        </div>

        {viewMode === "platforms" ? (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  دليل المواقع الموثوقة برأس مال 0 – 5 دولارات (
                  <span className="font-mono-num text-teal-700 dark:text-teal-400">
                    {filtered.length}
                  </span>{" "}
                  منصة)
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  قاعدة بيانات شاملة لمنصات عالمية وعربية حقيقية تدفع فعلياً عبر الإنترنت، مع فلاتر المنطقة واللغة وتحذيرات النصب والحد الأدنى للسحب.
                </p>
              </div>
              <div className="relative w-full md:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ابحث باسم الموقع، الدولة، أو السحب..."
                  className="w-full pr-10 pl-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white dark:focus:bg-slate-900"
                />
              </div>
            </div>

            {/* Region + Arab-friendly + Language Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 ml-1">
                  <MapPin className="w-3.5 h-3.5" />
                  المنطقة:
                </span>
                {[
                  { id: "all" as RegionFilter, label: "الكل" },
                  { id: "mena" as RegionFilter, label: "الشرق الأوسط والعرب (MENA)" },
                  { id: "global" as RegionFilter, label: "عالمي (Global)" },
                  { id: "us_uk_eu" as RegionFilter, label: "أمريكا وأوروبا وبريطانيا" },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRegionFilter(r.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      regionFilter === r.id
                        ? "bg-teal-700 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  {[
                    { id: "all" as LanguageFilter, label: "كل اللغات" },
                    { id: "ar" as LanguageFilter, label: "يدعم العربية" },
                    { id: "en" as LanguageFilter, label: "English" },
                  ].map((lf) => (
                    <button
                      key={lf.id}
                      type="button"
                      onClick={() => setLanguageFilter(lf.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        languageFilter === lf.id
                          ? "bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {lf.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setArabOnly((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    arabOnly
                      ? "bg-emerald-700 border-emerald-700 text-white"
                      : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  مناسب للمستخدمين العرب فقط
                </button>
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === cat.id
                      ? "bg-slate-900 dark:bg-teal-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </>
        ) : viewMode === "tools" ? (
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              فهرس مواقع التعليم الهندسي وأدوات AI والمحتوى + اختصارات Gemini
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              تفصل هذه القائمة بوضوح بين الأدوات التعليمية (بلا كسب مباشر) وأدوات الإنتاج والتصميم (تكسب منها فقط عند بيع خدمة للعميل).
            </p>
          </div>
        ) : viewMode === "radar" ? (
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              تقييم صريح للمنصات: الواقعي مقابل القيود التشغيلية والمحذّر منه
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              فحص واقعي لفرص الكسب والمخاطر التشغيلية في الأردن والمنطقة العربية وتنبيهات الداشبوردات الوهمية ووسطاء الخصوصية.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                دليل السحب المحلي حسب الدولة (رسوم حقيقية وطرق موثوقة)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                اختر بلدك لمعرفة أفضل طريقة عملية ومجربة لاستلام أرباحك بأقل رسوم ممكنة وتجنّب تعليق الحسابات.
              </p>
            </div>
            <CountrySelector
              countries={COUNTRY_WITHDRAWAL_GUIDES}
              selectedCountryId={selectedCountryId}
              onSelectCountry={setSelectedCountryId}
            />
          </div>
        )}
      </div>

      {viewMode === "withdrawal" ? (
        <WithdrawalGuidePage selectedCountry={selectedCountryGuide} />
      ) : viewMode === "tools" ? (
        <ToolsCatalogView />
      ) : viewMode === "radar" ? (
        <HonestRiskRadarView />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Directory List */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  لا توجد مواقع مطابقة للفلاتر الحالية.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-4 py-2 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors cursor-pointer"
                >
                  إعادة ضبط الفلاتر
                </button>
              </div>
            ) : (
              filtered.map((platform) => {
                const isSelected = activePlatform?.id === platform.id;
                const isArab = inferArabFriendly(platform);
                const earningTier = getEarningRealityTier(platform);
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => setSelectedPlatform(platform)}
                    className={`w-full text-right p-5 transition-colors cursor-pointer block ${
                      isSelected
                        ? "bg-teal-50/70 dark:bg-teal-950/40"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-bold text-slate-900 dark:text-white">
                            {platform.name}
                          </span>
                          {isArab ? (
                            <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                              متاح للعرب
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60">
                              مقيد إقليمياً (أمريكا/أوروبا)
                            </span>
                          )}
                          <span
                            className={`px-2 py-0.5 text-[11px] font-semibold rounded-md border ${earningTier.classes}`}
                          >
                            {earningTier.label}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>{platform.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num text-teal-700 dark:text-teal-400 font-semibold">
                            رأس المال: ${platform.capitalRequiredUsd}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">
                            المتوقع: {platform.estimated3DayPotential}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-teal-700 dark:text-teal-400 whitespace-nowrap shrink-0">
                        التفاصيل
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {platform.summary}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Selected Platform Guide + Safety Rules */}
          <div className="lg:col-span-5 space-y-6">
            {activePlatform && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {activePlatform.categoryLabel}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                      {activePlatform.name}
                    </h3>
                  </div>
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    زيارة الموقع
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Earning Reality Check + Verified Payout Indicator */}
                <div
                  className={`flex items-center justify-between gap-2 px-3 py-2 border rounded-lg text-xs ${
                    getEarningRealityTier(activePlatform).classes
                  }`}
                >
                  <span className="font-bold">حقيقة الربح المتوقع:</span>
                  <span className="font-mono-num font-semibold">
                    {activePlatform.estimated3DayPotential} (
                    {getEarningRealityTier(activePlatform).label})
                  </span>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg text-xs text-emerald-900 dark:text-emerald-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>
                    تم التحقق: منصة حقيقية تدفع عبر{" "}
                    <strong className="font-semibold">
                      {activePlatform.payoutMethods.slice(0, 2).join(" و ")}
                    </strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block">طرق السحب</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {activePlatform.payoutMethods.join(" · ")}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block">
                      الحد الأدنى للسحب
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono-num">
                      {activePlatform.minWithdrawal}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block">الجهاز المطلوب</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {activePlatform.deviceRequirement}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block">اللغة</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {activePlatform.languageRequirement}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block">المناطق المدعومة</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {inferRegions(activePlatform).join(" · ")}
                    </span>
                  </div>
                  {activePlatform.difficulty && (
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">مستوى الدخول</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {activePlatform.difficulty}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    موعد استلام الأرباح الفعلي:
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activePlatform.payoutTiming}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    أول 3 خطوات للبدء اليوم:
                  </div>
                  <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {activePlatform.firstSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {activePlatform.pros && activePlatform.pros.length > 0 && (
                  <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 rounded-lg space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-900 dark:text-emerald-300">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      أبرز المزايا
                    </div>
                    <ul className="space-y-1 text-emerald-900/90 dark:text-emerald-200">
                      {activePlatform.pros.map((pro, i) => (
                        <li key={i}>• {pro}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activePlatform.cons && activePlatform.cons.length > 0 && (
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                      <ThumbsDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      تحديات يجب معرفتها
                    </div>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                      {activePlatform.cons.map((con, i) => (
                        <li key={i}>• {con}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activePlatform.scamWarning && (
                  <div className="p-3 bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-lg text-xs text-rose-900 dark:text-rose-200 leading-relaxed flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">تنبيه أمان خاص بالمنصة: </span>
                      {activePlatform.scamWarning}
                    </div>
                  </div>
                )}

                {activePlatform.aiPromptTip && (
                  <div className="p-3 bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-lg text-xs text-teal-950 dark:text-teal-200 leading-relaxed">
                    <span className="font-bold text-teal-900 dark:text-teal-300">
                      الاستعانة بأدوات AI ومواقع مساندة:{" "}
                    </span>
                    {activePlatform.aiPromptTip}
                  </div>
                )}

                <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span className="font-bold text-slate-800 dark:text-slate-100">ملاحظة صريحة: </span>
                  {activePlatform.honestNote}
                </div>
              </div>
            )}

            {/* Anti-Scam Safety Rules & Scam Shield */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                درع الحماية: 3 قواعد ذهبية لكشف النصب الإلكتروني
              </div>

              <div className="space-y-2">
                {GOLDEN_SCAM_RULES.map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-lg bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs leading-relaxed"
                  >
                    <div className="font-bold text-rose-900 dark:text-rose-200">{item.title}</div>
                    <p className="text-rose-800 dark:text-rose-300 mt-0.5">{item.rule}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                <span className="font-bold block mb-0.5">
                  حول القائمة الذهبية (ySense · Swagbucks · PrizeRebel):
                </span>
                هذه المواقع تدفع فعلياً عبر Payoneer/PayPal وبطاقات الهدايا، لكنها تُصنّف كـ{" "}
                <strong>دخل جيب بسيط</strong> لوقت الفراغ فقط وليست دخلاً أساسياً. وللربح الحقيقي من الفيديو، توجّه إلى فكرة «صناعة محتوى Shorts/Reels» في مسار المهارات.
              </div>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-800">
                {ANTI_SCAM_RULES.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono-num font-bold text-slate-400">{idx + 1}.</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Free Helper Execution Tools ($0) */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Wrench className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  أدوات مساعدة مجانية لتنفيذ الخدمات وتقليل التكاليف ($0)
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  أدوات لا تدفع مالاً مباشرة، لكنها تُمكّنك من تنفيذ خدمات التصميم والـ PDF والمونتاج والبرمجة أو التعلم مجاناً بدون اشتراكات.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {TOOL_CATEGORIES.map((tc) => (
                  <button
                    key={tc}
                    type="button"
                    onClick={() => setToolFilter(tc)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      toolFilter === tc
                        ? "bg-slate-900 dark:bg-teal-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {tc.replace(" · $0", "")}
                  </button>
                ))}
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {FREE_HELPER_TOOLS.filter(
                  (t) => toolFilter === "الكل" || t.toolCategory === toolFilter
                ).map((tool) => (
                  <div key={tool.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white block">
                          {tool.name}
                        </span>
                        <span className="text-[11px] text-teal-700 dark:text-teal-400 font-medium">
                          {tool.toolCategory}
                        </span>
                      </div>
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                      >
                        فتح الأداة
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tool.howItHelpsEarn}
                    </p>
                    <p className="text-[11px] text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-md px-2.5 py-1.5 leading-relaxed">
                      {tool.cautionNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
