import React, { useMemo, useState } from "react";
import {
  Award,
  Briefcase,
  Check,
  Clock,
  Copy,
  DollarSign,
  ExternalLink,
  Search,
  Sparkles,
} from "lucide-react";
import {
  GOOGLE_ECOSYSTEM_CERTS,
  SERVICE_ARBITRAGE_IDEAS,
} from "../data/googleAndArbitrage";

export const GoogleAndArbitragePanel: React.FC = () => {
  const [innerTab, setInnerTab] = useState<"google" | "arbitrage">("google");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyWithCert, setOnlyWithCert] = useState(false);
  const [arbitrageCategory, setArbitrageCategory] = useState("الكل");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const arbitrageCategories = useMemo(
    () => ["الكل", ...Array.from(new Set(SERVICE_ARBITRAGE_IDEAS.map((i) => i.category)))],
    []
  );

  const filteredGoogle = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GOOGLE_ECOSYSTEM_CERTS.filter((c) => {
      const matchCert = !onlyWithCert || c.certificateAvailable;
      const matchQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.skillLearned.toLowerCase().includes(q) ||
        c.howToMonetize.toLowerCase().includes(q);
      return matchCert && matchQ;
    });
  }, [searchQuery, onlyWithCert]);

  const filteredArbitrage = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICE_ARBITRAGE_IDEAS.filter((item) => {
      const matchCat = arbitrageCategory === "الكل" || item.category === arbitrageCategory;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.serviceToSell.toLowerCase().includes(q) ||
        item.freeToolsNeeded.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [searchQuery, arbitrageCategory]);

  const copyServicePitch = (id: string, title: string, service: string, valueAdded: string) => {
    const text = `مرحبًا، أقدّم خدمة: ${title}\n\nما الذي ستحصل عليه:\n- ${service}\n\nالقيمة المضافة لعملك:\n- ${valueAdded}\n\nيسعدني البدء فورًا وتسليم نموذج منظم في الموعد المحدد.`;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Tabs Switcher */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">
              شهادات جوجل المجانية ومصنع الخدمات (تحكيم الخدمات $0)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              اربط التعلم المجاني من منظومة جوجل بخطط بيع حقيقية، أو طبّق نموذج «تحكيم الخدمات» لتحويل الأدوات المجانية إلى خدمات مطلوبة بأسعار مجزية.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالمهارة أو الأداة أو الخدمة..."
              className="w-full pr-10 pl-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
        </div>

        {/* 2-Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInnerTab("google")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                innerTab === "google"
                  ? "bg-emerald-700 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              شهادات ومهارات جوجل المجانية ({GOOGLE_ECOSYSTEM_CERTS.length})
            </button>

            <button
              type="button"
              onClick={() => setInnerTab("arbitrage")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                innerTab === "arbitrage"
                  ? "bg-sky-700 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              مصنع الخدمات وتحكيم الخدمات ({SERVICE_ARBITRAGE_IDEAS.length})
            </button>
          </div>

          {innerTab === "google" ? (
            <button
              type="button"
              onClick={() => setOnlyWithCert((prev) => !prev)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyWithCert
                  ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
              }`}
            >
              {onlyWithCert ? "✓ المسارات بشهادة معتمدة فقط" : "عرض المسارات ذات الشهادة فقط"}
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              {arbitrageCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setArbitrageCategory(cat)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    arbitrageCategory === cat
                      ? "bg-sky-700 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* PANEL 1: GOOGLE ECOSYSTEM */}
      {innerTab === "google" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGoogle.length === 0 ? (
            <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              لا توجد نتائج مطابقة لبحثك. جرّب مسح نص البحث.
            </div>
          ) : (
            filteredGoogle.map((cert) => (
              <div
                key={cert.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-emerald-500/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {cert.provider}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-mono-num">
                          <Clock className="w-3 h-3" />
                          {cert.duration}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {cert.certificateAvailable ? "شهادة مجانية" : "دليل ومهارة عملية"}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {cert.title}
                      </h4>
                    </div>
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      المهارات المكتسبة:{" "}
                    </span>
                    {cert.skillLearned}
                  </div>

                  <div className="p-3.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/70 space-y-1.5">
                    <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-2">
                      <span>كيف تكسب منها وتبيعها:</span>
                      <span className="inline-flex items-center gap-1 font-mono-num text-emerald-700 dark:text-emerald-300">
                        <DollarSign className="w-3.5 h-3.5" />
                        {cert.estimatedPrice}
                      </span>
                    </div>
                    <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                      {cert.howToMonetize}
                    </p>
                  </div>

                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      أين تبيع الخدمة:{" "}
                    </span>
                    {cert.platformsToSell.join(" · ")}
                  </div>
                </div>

                <a
                  href={cert.learningLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  ابدأ التعلم مجاناً
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))
          )}
        </div>
      ) : (
        /* PANEL 2: SERVICE ARBITRAGE / RESELLING */
        <div className="space-y-4">
          <div className="bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 rounded-xl p-4 text-xs sm:text-sm text-sky-950 dark:text-sky-100 leading-relaxed flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0 mt-0.5" />
            <span>
              مبدأ تحكيم الخدمات (Service Arbitrage): أنت لا تبيع الأداة المجانية ولا تنسخ مخرجات AI نسخاً أعمى، بل توفّر وقت العميل وتُضيف المراجعة والتنسيق والتخصيص البشري كقيمة حقيقية يستحق عليها سعراً عادلاً.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredArbitrage.length === 0 ? (
              <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                لا توجد أفكار مطابقة لبحثك. جرّب مسح نص البحث أو اختيار «الكل».
              </div>
            ) : (
              filteredArbitrage.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-sky-500/60 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="text-sky-700 dark:text-sky-400 font-semibold">
                            {item.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num font-bold text-slate-800 dark:text-slate-200">
                            {item.estimatedPrice}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <Briefcase className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        الأدوات المجانية المستخدمة:{" "}
                      </span>
                      {item.freeToolsNeeded.join(" · ")}
                    </div>

                    <div className="p-3.5 rounded-lg bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900/70 space-y-1.5">
                      <div className="text-xs font-bold text-sky-950 dark:text-sky-200">
                        الخدمة التي تبيعها:
                      </div>
                      <p className="text-xs text-sky-900 dark:text-sky-300 leading-relaxed">
                        {item.serviceToSell}
                      </p>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        القيمة المضافة للعميل:{" "}
                      </span>
                      {item.valueAdded}
                    </div>

                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        أماكن البيع المناسبة:{" "}
                      </span>
                      {item.whereToSell.join(" · ")}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        copyServicePitch(item.id, item.title, item.serviceToSell, item.valueAdded)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-slate-900 dark:bg-sky-700 hover:bg-slate-800 dark:hover:bg-sky-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          تم نسخ عرض الخدمة
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          نسخ عرض الخدمة الجاهز
                        </>
                      )}
                    </button>

                    {item.learningLink && (
                      <a
                        href={item.learningLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors"
                      >
                        تعلّم الأداة
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
