import React, { useEffect, useMemo, useState } from "react";
import { Award, ExternalLink, GraduationCap, Lightbulb, Search } from "lucide-react";
import { FREE_CERTIFICATE_PLATFORMS } from "../../data/freeCertificates";
import { IDEA_BANK_ITEMS, type IdeaBankItem, type IdeaDifficulty } from "../../data/ideaBank";
import { useLanguage } from "../../i18n/LanguageContext";
import {
  isIdeasBankAdmin,
  loadIdeasBank,
  seedIdeasBankAsAdmin,
} from "../../services/ideasBankService";
import { IdeaDetailModal } from "./IdeaDetailModal";
import { IdeaGrid } from "./IdeaGrid";
import { SearchAndFilterBar } from "./SearchAndFilterBar";

export const IdeaBankPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [ideasCatalog, setIdeasCatalog] = useState<IdeaBankItem[]>(IDEA_BANK_ITEMS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [ideasViewMode, setIdeasViewMode] = useState<"ideas" | "certificates">("ideas");

  // Search & filters for Ideas
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<"الكل" | IdeaDifficulty>("الكل");
  const [selectedDemand, setSelectedDemand] = useState("all");
  const [selectedIdea, setSelectedIdea] = useState<IdeaBankItem | null>(null);

  // Certificates view filter
  const [certFilter, setCertFilter] = useState<"all" | "free_cert" | "arabic">("all");
  const [certSearch, setCertSearch] = useState("");
  const [adminSeedStatus, setAdminSeedStatus] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    loadIdeasBank()
      .then((items) => {
        if (active && items.length > 0) {
          setIdeasCatalog(items);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categoryOptions = useMemo(() => {
    const map = new Map<string, string>();
    ideasCatalog.forEach((item) => {
      if (!map.has(item.category)) {
        map.set(item.category, lang === "en" ? item.categoryEn : item.category);
      }
    });
    return Array.from(map.entries()).map(([value, label]) => ({ value, label }));
  }, [ideasCatalog, lang]);

  const demandOptions = useMemo(() => {
    const unique = Array.from(new Set(ideasCatalog.map((i) => i.marketDemand)));
    return unique.map((val) => ({
      value: val,
      label: `${t("الطلب:", "Demand:")} ${val}`,
    }));
  }, [ideasCatalog, t]);

  const filteredIdeas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ideasCatalog.filter((item) => {
      const matchCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchDifficulty =
        selectedDifficulty === "الكل" || item.difficulty === selectedDifficulty;
      const matchDemand = selectedDemand === "all" || item.marketDemand === selectedDemand;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.descriptionEn.toLowerCase().includes(q) ||
        item.freeLearningPath.courseTitle.toLowerCase().includes(q) ||
        item.freeLearningPath.platform.toLowerCase().includes(q) ||
        item.requiredSkills.some((sk) => sk.toLowerCase().includes(q)) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchCategory && matchDifficulty && matchDemand && matchQuery;
    });
  }, [ideasCatalog, searchQuery, selectedCategory, selectedDifficulty, selectedDemand]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "all" ||
    selectedDifficulty !== "الكل" ||
    selectedDemand !== "all";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedDifficulty("الكل");
    setSelectedDemand("all");
  };

  return (
    <div className="space-y-5">
      {/* Header + Sub-mode Switcher (Idea Bank <-> Top 10 Certificates) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
              <Award className="w-4 h-4" />
              <span>
                {t(
                  "بنك الأفكار المجانية 100% · مربوط بأفضل 10 منصات شهادات معتمدة",
                  "100% Free Idea Bank · Linked to Top 10 Free Certificate Platforms"
                )}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {ideasViewMode === "ideas"
                ? t(
                    "اختر فكرة عمل ثم افتح «مسار التعلم والشهادة المجانية» لبناء ثقة العميل",
                    "Pick an earning idea and open its free certificate learning path"
                  )
                : t(
                    "دليل أفضل 10 منصات تعليمية تقدم شهادات مجانية ومعترف بها عالمياً",
                    "Top 10 Platforms Offering Free & Recognized Certificates"
                  )}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setIdeasViewMode("ideas")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  ideasViewMode === "ideas"
                    ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {t("بنك الأفكار", "Ideas Bank")} ({ideasCatalog.length})
              </button>
              <button
                type="button"
                onClick={() => setIdeasViewMode("certificates")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  ideasViewMode === "certificates"
                    ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                {t("أفضل 10 منصات شهادات", "Top 10 Certificates")}
              </button>
            </div>

            {isIdeasBankAdmin() && (
              <button
                type="button"
                onClick={async () => {
                  try {
                    const count = await seedIdeasBankAsAdmin();
                    setAdminSeedStatus(`تمت مزامنة ${count} فكرة إلى Firestore بنجاح.`);
                  } catch (e) {
                    setAdminSeedStatus(e instanceof Error ? e.message : "تعذرت المزامنة.");
                  }
                }}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                {t("مزامنة إلى Firestore", "Sync to Firestore")}
              </button>
            )}
          </div>
        </div>

        {adminSeedStatus && (
          <div className="text-xs text-teal-800 dark:text-teal-200 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-lg px-3 py-2">
            {adminSeedStatus}
          </div>
        )}
      </div>

      {ideasViewMode === "ideas" ? (
        <>
          <SearchAndFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categoryOptions}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            selectedDemand={selectedDemand}
            onDemandChange={setSelectedDemand}
            demandOptions={demandOptions}
            onResetFilters={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span>
              {t("النتائج المعروضة:", "Showing:")}{" "}
              <strong className="font-mono-num text-slate-900 dark:text-white">
                {filteredIdeas.length}
              </strong>{" "}
              {t("من أصل", "of")}{" "}
              <span className="font-mono-num">{ideasCatalog.length}</span>{" "}
              {t("فكرة عملية", "ideas")}
            </span>
          </div>

          <IdeaGrid
            ideas={filteredIdeas}
            isLoading={isLoading}
            onSelectIdea={setSelectedIdea}
            onResetFilters={handleResetFilters}
          />

          <IdeaDetailModal idea={selectedIdea} onClose={() => setSelectedIdea(null)} />
        </>
      ) : (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all" as const, ar: "كل المنصات (10)", en: "All Platforms (10)" },
                { id: "free_cert" as const, ar: "شهادة مجانية 100%", en: "100% Free Certificate" },
                { id: "arabic" as const, ar: "تدعم اللغة العربية", en: "Arabic Available" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCertFilter(f.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    certFilter === f.id
                      ? "bg-slate-900 dark:bg-teal-700 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {t(f.ar, f.en)}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search
                className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  lang === "en" ? "left-3" : "right-3"
                }`}
              />
              <input
                type="text"
                value={certSearch}
                onChange={(e) => setCertSearch(e.target.value)}
                placeholder={t("ابحث في منصات الشهادات...", "Search certificate platforms...")}
                className={`w-full py-2 text-xs bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-lg focus:bg-white dark:focus:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                  lang === "en" ? "pl-9 pr-3" : "pr-9 pl-3"
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FREE_CERTIFICATE_PLATFORMS.filter((cert) => {
              const matchFilter =
                certFilter === "all" ||
                (certFilter === "free_cert" && cert.certificateFree) ||
                (certFilter === "arabic" && cert.language.includes("العربية"));
              const q = certSearch.trim().toLowerCase();
              const matchQuery =
                !q ||
                cert.platformName.toLowerCase().includes(q) ||
                cert.platformNameAr.toLowerCase().includes(q) ||
                cert.topCourse.toLowerCase().includes(q) ||
                cert.bestFor.some((b) => b.toLowerCase().includes(q));
              return matchFilter && matchQuery;
            }).map((cert, index) => (
              <div
                key={cert.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-num font-bold text-teal-700 dark:text-teal-400">
                      #{String(index + 1).padStart(2, "0")} · {cert.difficulty}
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        cert.certificateFree
                          ? "text-emerald-700 dark:text-emerald-300"
                          : "text-amber-700 dark:text-amber-300"
                      }`}
                    >
                      {cert.certificateFree
                        ? t("شهادة مجانية 100%", "100% Free Certificate")
                        : t("تعلّم مجاني (Audit)", "Free Audit Mode")}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === "en" ? cert.platformName : cert.platformNameAr}
                  </h4>

                  <div className="text-xs text-slate-700 dark:text-slate-200">
                    <span className="font-semibold">{t("أفضل دورة:", "Top Course:")} </span>
                    {cert.topCourse} ({cert.duration})
                  </div>

                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {cert.bestFor.join(" · ")}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {cert.notes}
                  </p>
                  <div className="text-[11px] text-teal-800 dark:text-teal-300 font-medium">
                    {t("فرص الدخل:", "Earning potential:")} {cert.earningPotential} ·{" "}
                    {t("اللغات:", "Languages:")} {cert.language.join(" / ")}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline inline-flex items-center gap-1"
                  >
                    {t("الموقع الرئيسي", "Platform Home")}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={cert.topCourseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-lg transition-colors"
                  >
                    {t("بدء الدورة المجانية", "Start Free Course")}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
