import React, { Suspense, lazy, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  Layers,
  CalendarDays,
  BookmarkPlus,
  Sparkles,
  Trash2,
  Code2,
  ShieldCheck,
  Briefcase,
  ArrowLeftRight,
  Loader2,
  FolderKanban,
  Lightbulb,
  Award,
  GraduationCap,
} from "lucide-react";
import { IdeaBankPage } from "./idea-bank/IdeaBankPage";
import { GoogleAndArbitragePanel } from "./GoogleAndArbitragePanel";
import {
  FOUR_WEEK_CURRICULUM,
  GOLDEN_LEARNING_RULES,
  SKILLS_ARCHIVE_MAP,
  SKILL_MONETIZATION_MATRIX,
  type SkillArchiveItem,
  type SkillMonetizationItem,
} from "../data/skillsRoadmap";
import { useDebouncedLocalStorage } from "../utils/debouncedStorage";

const SkillsVsMeansStudio = lazy(() =>
  import("./SkillsVsMeansStudio").then((m) => ({ default: m.SkillsVsMeansStudio }))
);

const COMPLETED_SKILLS_STORAGE_KEY = "saedni_skills_applied_v1";
const TOOL_CARDS_STORAGE_KEY = "saedni_tool_cards_v1";
const READ_LATER_STORAGE_KEY = "saedni_read_later_v1";

interface ToolRefCard {
  id: string;
  toolName: string;
  whatItDoes: string;
  whenNeeded: string;
  topCommands: string;
}

interface ReadLaterItem {
  id: string;
  title: string;
  urlOrNote: string;
}

const DEFAULT_TOOL_CARDS: ToolRefCard[] = [
  {
    id: "card_deepwiki",
    toolName: "DeepWiki + اختصارات GitHub",
    whatItDoes: "تلخيص بنية أي مستودع برمجي عام بالذكاء الاصطناعي وقراءة التعديلات بسرعة.",
    whenNeeded: "عند استلام مشروع عميل جديد أو فحص مكتبة مفتوحة المصدر.",
    topCommands: "استبدال github.com بـ deepwiki.com | زر T للبحث | .patch للـ Commit",
  },
  {
    id: "card_photopea",
    toolName: "Photopea + Inkscape",
    whatItDoes: "تعديل ملفات PSD بالمتصفح ورسم شعارات SVG قابلة للتكبير مجاناً.",
    whenNeeded: "عند إعداد بطاقة خدمة، غلاف منشور، أو شعار وهوية بصرية.",
    topCommands: "Photopea: Save as PSD / Clipping Mask | Inkscape: Shift+Ctrl+C (Object to Path)",
  },
];

interface SkillsLearningHubProps {
  onOpenStudios?: () => void;
  onOpenTraining?: () => void;
}

export const SkillsLearningHub: React.FC<SkillsLearningHubProps> = ({
  onOpenStudios,
  onOpenTraining,
}) => {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_ARCHIVE_MAP[0].id);
  const [trackFilter, setTrackFilter] = useState<string>("الكل");
  const [activeSubView, setActiveSubView] = useState<
    "skillsVsMeans" | "googleAndArbitrage" | "ideas" | "monetize" | "weeks" | "map" | "rules"
  >("skillsVsMeans");
  const [selectedMonetizeId, setSelectedMonetizeId] = useState<string>(
    SKILL_MONETIZATION_MATRIX[0].id
  );
  const [monetizeFilter, setMonetizeFilter] = useState<string>("الكل");
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [expandedCodeId, setExpandedCodeId] = useState<string | null>("w1_auditor_v1");

  const [completedActions, setCompletedActions] = useDebouncedLocalStorage<string[]>(
    COMPLETED_SKILLS_STORAGE_KEY,
    []
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive 5-line cards & Read Later queue (debounced)
  const [toolCards, setToolCards] = useDebouncedLocalStorage<ToolRefCard[]>(
    TOOL_CARDS_STORAGE_KEY,
    DEFAULT_TOOL_CARDS
  );
  const [newCardName, setNewCardName] = useState("");
  const [newCardDoes, setNewCardDoes] = useState("");
  const [newCardWhen, setNewCardWhen] = useState("");
  const [newCardCmds, setNewCardCmds] = useState("");

  const [readLaterList, setReadLaterList] = useDebouncedLocalStorage<ReadLaterItem[]>(
    READ_LATER_STORAGE_KEY,
    []
  );
  const [newReadTitle, setNewReadTitle] = useState("");
  const [newReadNote, setNewReadNote] = useState("");

  const allChecklistIds = [
    ...SKILLS_ARCHIVE_MAP.flatMap((s) => s.appliedActions.map((a) => a.id)),
    ...FOUR_WEEK_CURRICULUM.flatMap((w) => w.checklist.map((c) => c.id)),
  ];
  const totalActions = allChecklistIds.length;
  const completedCount = completedActions.filter((id) => allChecklistIds.includes(id)).length;
  const progressPct = totalActions > 0 ? Math.round((completedCount / totalActions) * 100) : 0;

  const filteredSkills = SKILLS_ARCHIVE_MAP.filter(
    (item) => trackFilter === "الكل" || item.linkedTrack === trackFilter
  );

  const activeSkill: SkillArchiveItem =
    filteredSkills.find((s) => s.id === selectedSkillId) ||
    filteredSkills[0] ||
    SKILLS_ARCHIVE_MAP[0];

  const filteredMonetization = SKILL_MONETIZATION_MATRIX.filter(
    (item) => monetizeFilter === "الكل" || item.readinessStatus === monetizeFilter
  );

  const activeMonetizeItem: SkillMonetizationItem =
    filteredMonetization.find((m) => m.id === selectedMonetizeId) ||
    filteredMonetization[0] ||
    SKILL_MONETIZATION_MATRIX[0];

  const activeWeekData =
    FOUR_WEEK_CURRICULUM.find((w) => w.weekNumber === selectedWeek) || FOUR_WEEK_CURRICULUM[0];

  const toggleAction = (actionId: string) => {
    setCompletedActions((prev) =>
      prev.includes(actionId) ? prev.filter((id) => id !== actionId) : [...prev, actionId]
    );
  };

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleAddToolCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardName.trim() || !newCardDoes.trim()) return;
    setToolCards((prev) => [
      {
        id: `card_${Date.now()}`,
        toolName: newCardName.trim(),
        whatItDoes: newCardDoes.trim(),
        whenNeeded: newCardWhen.trim() || "عند الحاجة أثناء التنفيذ",
        topCommands: newCardCmds.trim() || "راجع الملاحظات",
      },
      ...prev,
    ]);
    setNewCardName("");
    setNewCardDoes("");
    setNewCardWhen("");
    setNewCardCmds("");
  };

  const handleAddReadLater = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReadTitle.trim()) return;
    setReadLaterList((prev) => [
      {
        id: `rl_${Date.now()}`,
        title: newReadTitle.trim(),
        urlOrNote: newReadNote.trim(),
      },
      ...prev,
    ]);
    setNewReadTitle("");
    setNewReadNote("");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Top Header & Progress Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
              <BookOpen className="w-4 h-4" />
              <span>محور المهارات والتعلّم التطبيقي ($0)</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">
              خريطة المهارات ومسار التنفيذ العملي (4 أسابيع)
            </h2>
            <p className="text-sm text-slate-600">
              منهج عملي بقاعدة 20% نظري / 80% تطبيق يجمع حيل GitHub، بايثون، السيرفر المستقل بـ SQLite، التصميم بـ Photopea/Inkscape، وخطة المحتوى.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 shrink-0 min-w-56 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">إنجاز المهام التطبيقية</span>
              <span className="font-mono-num font-bold text-teal-700">
                {completedCount} / {totalActions} ({progressPct}%)
              </span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-700 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSubView("skillsVsMeans")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === "skillsVsMeans"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              المهارات مقابل وسائل الكسب (+ خرائط جوجل)
            </button>
            <button
              type="button"
              onClick={() => setActiveSubView("googleAndArbitrage")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === "googleAndArbitrage"
                  ? "bg-emerald-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              شهادات جوجل ومصنع الخدمات
            </button>
            <button
              type="button"
              onClick={() => setActiveSubView("ideas")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === "ideas"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              بنك الأفكار والشهادات ($0)
            </button>
            <button
              type="button"
              onClick={() => setActiveSubView("monetize")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === "monetize"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              خريطة الربح والعروض الجاهزة
            </button>
            <button
              type="button"
              onClick={() => setActiveSubView("weeks")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === "weeks"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              مسار الـ 4 أسابيع التفصيلي
            </button>
            <button
              type="button"
              onClick={() => setActiveSubView("map")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === "map"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              خريطة المهارات الخمس
            </button>
            <button
              type="button"
              onClick={() => setActiveSubView("rules")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === "rules"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              القواعد الذهبية ومفكرة التعلّم
            </button>
            {onOpenTraining && (
              <button
                type="button"
                onClick={onOpenTraining}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                منطقة التدريب
              </button>
            )}
            {onOpenStudios && (
              <button
                type="button"
                onClick={onOpenStudios}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FolderKanban className="w-3.5 h-3.5" />
                الاستوديوهات (24)
              </button>
            )}
          </div>

          {activeSubView === "map" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {["الكل", "تقني وهندسي", "محتوى وتصميم", "إنتاجية ومصدر مفتوح"].map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setTrackFilter(track)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    trackFilter === track
                      ? "bg-teal-700 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {track}
                </button>
              ))}
            </div>
          )}

          {activeSubView === "monetize" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {["الكل", "جاهز للبيع فوراً", "مسرّع ربحية وتوفير", "ضوابط ومخاطر مستبعدة"].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setMonetizeFilter(st)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      monetizeFilter === st
                        ? "bg-teal-700 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </div>

      {/* VIEW 0: Unified Skill-to-Money Matrix & Ready Offer Packager */}
      {activeSubView === "monetize" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left/Right Master List */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {filteredMonetization.map((item) => {
              const isSelected = activeMonetizeItem.id === item.id;
              const statusColor =
                item.readinessStatus === "جاهز للبيع فوراً"
                  ? "text-teal-700"
                  : item.readinessStatus === "مسرّع ربحية وتوفير"
                  ? "text-slate-600"
                  : "text-amber-700";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedMonetizeId(item.id)}
                  className={`w-full text-right p-4 transition-colors cursor-pointer block ${
                    isSelected ? "bg-teal-50/60" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-mono-num font-bold text-slate-400">
                          {String(item.order).padStart(2, "0")}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${statusColor}`}>{item.readinessStatus}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 leading-snug">
                        {item.title}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-teal-700">
                    {activeMonetizeItem.readinessStatus}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeMonetizeItem.referenceLinks.map((lnk) => (
                      <a
                        key={lnk.url + lnk.label}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
                      >
                        {lnk.label}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-slate-900">
                  {activeMonetizeItem.title}
                </h3>
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">الأصل في الأرشيف: </span>
                  {activeMonetizeItem.archiveOrigin}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-900">المهارة المكتسبة:</div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {activeMonetizeItem.acquiredSkill}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                  <div className="text-xs font-bold text-slate-900">كيف يُكسب المال منها؟</div>
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc pr-4">
                    {activeMonetizeItem.howToEarn.map((h, i) => (
                      <li key={i} className="leading-relaxed">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                  <div className="text-xs font-bold text-slate-900">أين تُقدَّم وتُسوَّق؟</div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeMonetizeItem.whereToSell}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900">الطريقة التفصيلية خطوة بخطوة:</div>
                <ol className="space-y-2 text-xs text-slate-700 list-decimal pr-4">
                  {activeMonetizeItem.stepByStep.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed">
                <span className="font-bold">إرشادات مهمة: </span>
                {activeMonetizeItem.guidelines}
              </div>
            </div>

            {/* Ready-to-Publish 3-Tier Offer & Ad Copy (for sellable tracks) */}
            {activeMonetizeItem.readyOffer && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      عرض خدمة جاهز للنشر (3 باقات + إعلان)
                    </h4>
                    <p className="text-xs text-slate-500">
                      انسخيه مباشرة إلى خمسات أو مستقل أو واتساب/إنستغرام مع تعديل الروابط.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        `offer_${activeMonetizeItem.id}`,
                        `${activeMonetizeItem.readyOffer?.adCopy}\n\nالباقات:\n- ${activeMonetizeItem.readyOffer?.packageBasic}\n- ${activeMonetizeItem.readyOffer?.packageStandard}\n- ${activeMonetizeItem.readyOffer?.packagePro}\n\nملاحظة شفافة: ${activeMonetizeItem.readyOffer?.notIncluded}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    {copiedId === `offer_${activeMonetizeItem.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        تم نسخ العرض كاملاً
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        نسخ العرض والإعلان
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                    {activeMonetizeItem.readyOffer.packageBasic}
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                    {activeMonetizeItem.readyOffer.packageStandard}
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                    {activeMonetizeItem.readyOffer.packagePro}
                  </div>
                </div>

                <div className="text-xs text-slate-600">
                  <span className="font-bold text-slate-800">ما لا يشمله السعر: </span>
                  {activeMonetizeItem.readyOffer.notIncluded}
                </div>

                <div className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg text-xs text-slate-800 leading-relaxed">
                  <span className="font-bold text-teal-900 block mb-1">نص الإعلان الجاهز:</span>
                  {activeMonetizeItem.readyOffer.adCopy}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 1: 4-Week Detailed Curriculum with Copy-Ready Code & Prompts */}
      {activeSubView === "weeks" && (
        <div className="space-y-6">
          {/* Week Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FOUR_WEEK_CURRICULUM.map((week) => {
              const isSelected = week.weekNumber === selectedWeek;
              const weekDone = week.checklist.filter((c) =>
                completedActions.includes(c.id)
              ).length;
              return (
                <button
                  key={week.weekNumber}
                  type="button"
                  onClick={() => {
                    setSelectedWeek(week.weekNumber);
                    setExpandedCodeId(week.codeBlocks[0]?.id ?? null);
                  }}
                  className={`text-right p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-semibold ${
                        isSelected ? "text-teal-300" : "text-teal-700"
                      }`}
                    >
                      الأسبوع {week.weekNumber}
                    </span>
                    <span className="font-mono-num text-[11px] opacity-80">
                      {weekDone}/{week.checklist.length}
                    </span>
                  </div>
                  <div className="text-sm font-bold mt-1 leading-snug">
                    {week.title.replace(/^الأسبوع [^:]+:\s*/, "")}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Week Workbench */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left/Main Column: Overview, Steps & Checklist */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-teal-700">
                    {activeWeekData.sourceSummary}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{activeWeekData.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{activeWeekData.subtitle}</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700">
                  <span className="font-bold text-slate-900">المخرج بنهاية الأسبوع: </span>
                  {activeWeekData.deliverable}
                </div>

                {/* Week Checklist */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-900">قائمة الإنجاز العملية:</div>
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                    {activeWeekData.checklist.map((item) => {
                      const done = completedActions.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAction(item.id)}
                          className={`w-full text-right p-3.5 flex items-start gap-2.5 transition-colors cursor-pointer ${
                            done ? "bg-teal-50/50" : "hover:bg-slate-50"
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-xs leading-relaxed ${
                              done ? "text-slate-500 line-through" : "text-slate-800"
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Practical Step-by-Step Sections */}
              {activeWeekData.sections.map((section) => (
                <div
                  key={section.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <h4 className="text-sm font-bold text-slate-900">{section.title}</h4>
                  <ol className="space-y-2 text-xs text-slate-700 list-decimal pr-4">
                    {section.steps.map((st, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {st}
                      </li>
                    ))}
                  </ol>
                  {section.note && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed">
                      {section.note}
                    </div>
                  )}
                </div>
              ))}

              {/* Security & Execution Tips */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  <span>إرشادات التشغيل والأمان</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pr-4">
                  {activeWeekData.securityAndExecutionTips.map((tip, i) => (
                    <li key={i} className="leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Copyable Code & Prompt Blueprints */}
            <div className="lg:col-span-7 space-y-4">
              {activeWeekData.codeBlocks.map((block) => {
                const isExpanded = expandedCodeId === block.id;
                const isArabicText = block.language === "plaintext";
                return (
                  <div
                    key={block.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                  >
                    <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
                      <button
                        type="button"
                        onClick={() => setExpandedCodeId(isExpanded ? null : block.id)}
                        className="text-right flex-1 min-w-0 cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-teal-700 shrink-0" />
                          <span className="text-sm font-bold text-slate-900">{block.title}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{block.description}</p>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyText(block.id, block.code)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                        >
                          {copiedId === block.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              تم النسخ
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              نسخ الكود/القالب
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedCodeId(isExpanded ? null : block.id)}
                          className="px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          {isExpanded ? "طي" : "عرض"}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <pre
                        dir={isArabicText ? "rtl" : "ltr"}
                        className={`p-4 text-xs overflow-x-auto leading-relaxed ${
                          isArabicText
                            ? "bg-slate-50 text-slate-800 whitespace-pre-wrap font-sans"
                            : "bg-slate-900 text-slate-100 font-mono"
                        }`}
                      >
                        <code>{block.code}</code>
                      </pre>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Five Extracted Skills Table + Checklists */}
      {activeSubView === "map" && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                جدول المهارات المستخلصة وقيمتها العملية
              </h3>
              <span className="text-xs text-slate-500">
                اضغطي على أي مهارة لفتح خطتها التطبيقية أدناه
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-3 px-4 font-semibold">#</th>
                    <th className="py-3 px-4 font-semibold">المهارة</th>
                    <th className="py-3 px-4 font-semibold">المصدر الموثق في الأرشيف</th>
                    <th className="py-3 px-4 font-semibold">القيمة العملية المباشرة</th>
                    <th className="py-3 px-4 font-semibold text-left">التطبيق</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredSkills.map((item) => {
                    const isSelected = activeSkill.id === item.id;
                    const doneInSkill = item.appliedActions.filter((a) =>
                      completedActions.includes(a.id)
                    ).length;
                    return (
                      <tr
                        key={item.id}
                        onClick={() => setSelectedSkillId(item.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? "bg-teal-50/60" : "hover:bg-slate-50"
                        }`}
                      >
                        <td className="py-3.5 px-4 font-mono-num font-bold text-slate-500">
                          {item.order}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900">{item.skillTitle}</div>
                          <div className="text-[11px] text-teal-700 mt-0.5">{item.linkedTrack}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 leading-relaxed">
                          {item.archiveSource}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 leading-relaxed max-w-md">
                          {item.practicalValue}
                        </td>
                        <td className="py-3.5 px-4 text-left whitespace-nowrap">
                          <span className="font-mono-num font-semibold text-teal-700">
                            {doneInSkill}/{item.appliedActions.length}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-teal-700">
                    {activeSkill.linkedTrack} · مهارة رقم{" "}
                    <span className="font-mono-num">{activeSkill.order}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{activeSkill.skillTitle}</h3>
                  <p className="text-xs text-slate-500">{activeSkill.archiveSource}</p>
                </div>
                <a
                  href={activeSkill.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
                >
                  {activeSkill.sourceLabel}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-900">
                  خطوات التطبيق العملية (تُحفظ تلقائياً):
                </div>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {activeSkill.appliedActions.map((action) => {
                    const isDone = completedActions.includes(action.id);
                    return (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => toggleAction(action.id)}
                        className={`w-full text-right p-4 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                          isDone ? "bg-teal-50/50" : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-xs leading-relaxed ${
                              isDone ? "text-slate-500 line-through" : "text-slate-800 font-medium"
                            }`}
                          >
                            {action.label}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono-num text-slate-500 whitespace-nowrap shrink-0">
                          {action.estimatedTime}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900">صيغة التنفيذ السريعة</h4>
                  <button
                    type="button"
                    onClick={() => handleCopyText(activeSkill.id, activeSkill.quickPromptOrFormula)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                  >
                    {copiedId === activeSkill.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        تم النسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        نسخ الصيغة
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed">
                  {activeSkill.quickPromptOrFormula}
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>تنبيه واقعي قبل التطبيق</span>
                </div>
                <p className="text-xs text-amber-900 leading-relaxed">{activeSkill.realityCheck}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: Golden Rules + 5-Line Tool Cards + Read Later Parking Lot */}
      {activeSubView === "rules" && (
        <div className="space-y-6">
          {/* 3 Golden Rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GOLDEN_LEARNING_RULES.map((rule, idx) => (
              <div
                key={rule.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
              >
                <div className="text-xs font-mono-num font-bold text-teal-700">
                  قاعدة 0{idx + 1}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{rule.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{rule.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 5-Line Personal Tool Cards */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">
                  بطاقات التوثيق المختصر (5 أسطر لكل أداة)
                </h3>
                <p className="text-xs text-slate-500">
                  سجّلي ملخص كل أداة تتعلمينها هنا (تُحفظ تلقائياً في متصفحكِ) للرجوع إليها دون تشتت.
                </p>
              </div>

              <form onSubmit={handleAddToolCard} className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <input
                  type="text"
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  placeholder="اسم الأداة أو المساق (مثلاً: PocketBase)"
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <input
                  type="text"
                  value={newCardDoes}
                  onChange={(e) => setNewCardDoes(e.target.value)}
                  placeholder="ماذا تفعل؟ (جملة واحدة)"
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <input
                  type="text"
                  value={newCardWhen}
                  onChange={(e) => setNewCardWhen(e.target.value)}
                  placeholder="متى أحتاجها؟"
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <input
                  type="text"
                  value={newCardCmds}
                  onChange={(e) => setNewCardCmds(e.target.value)}
                  placeholder="أهم أمرين أو اختصارين فيها"
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 px-4 py-2 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors cursor-pointer"
                >
                  حفظ البطاقة المختصرة
                </button>
              </form>

              <div className="divide-y divide-slate-200">
                {toolCards.map((card) => (
                  <div key={card.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{card.toolName}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setToolCards((prev) => prev.filter((c) => c.id !== card.id))
                        }
                        aria-label="حذف البطاقة"
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-700">
                      <span className="font-semibold">الوظيفة: </span>
                      {card.whatItDoes}
                    </p>
                    <p className="text-xs text-slate-700">
                      <span className="font-semibold">متى أحتاجها: </span>
                      {card.whenNeeded}
                    </p>
                    <p className="text-xs text-teal-800 bg-teal-50 border border-teal-100 rounded-md px-2.5 py-1.5">
                      <span className="font-semibold">أهم الاختصارات: </span>
                      {card.topCommands}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Read Later Parking Lot */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <BookmarkPlus className="w-4 h-4 text-teal-700" />
                  <span>قائمة «للقراءة لاحقاً» (منع التشتت)</span>
                </div>
                <p className="text-xs text-slate-500">
                  ضعي هنا أي أداة أو دورة جديدة تصادفينها أثناء التنفيذ كي لا تقطعي مهمتكِ الحالية.
                </p>
              </div>

              <form onSubmit={handleAddReadLater} className="space-y-2.5">
                <input
                  type="text"
                  value={newReadTitle}
                  onChange={(e) => setNewReadTitle(e.target.value)}
                  placeholder="اسم الأداة أو الموضوع..."
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <input
                  type="text"
                  value={newReadNote}
                  onChange={(e) => setNewReadNote(e.target.value)}
                  placeholder="رابط أو سبب الحفظ (اختياري)"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  حفظ لوقت لاحق والعودة للعمل
                </button>
              </form>

              {readLaterList.length === 0 ? (
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-lg text-center text-xs text-slate-500">
                  القائمة فارغة حالياً — ممتاز، استمري بالتركيز على مهمتكِ الحالية.
                </div>
              ) : (
                <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {readLaterList.map((item) => (
                    <li
                      key={item.id}
                      className="p-3 flex items-start justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{item.title}</div>
                        {item.urlOrNote && (
                          <div className="text-slate-500 mt-0.5 break-all">{item.urlOrNote}</div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setReadLaterList((prev) => prev.filter((x) => x.id !== item.id))
                        }
                        aria-label="إزالة من القائمة"
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 8: Skills vs Earning Means Matrix (Lazy Loaded) */}
      {activeSubView === "skillsVsMeans" && (
        <Suspense
          fallback={
            <div className="bg-white border border-slate-200 rounded-xl p-10 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-5 h-5 animate-spin text-teal-700" />
              <span>جارٍ تحميل مصفوفة المهارات...</span>
            </div>
          }
        >
          <SkillsVsMeansStudio />
        </Suspense>
      )}

      {/* VIEW 9: Modular Idea Bank + Top 10 Free Certificate Platforms */}
      {activeSubView === "ideas" && <IdeaBankPage />}

      {/* VIEW 10: Google Ecosystem Free Certs & Service Arbitrage */}
      {activeSubView === "googleAndArbitrage" && <GoogleAndArbitragePanel />}
    </div>
  );
};
