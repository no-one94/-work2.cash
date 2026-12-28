import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  EARNING_CHANNELS_CATALOG,
  FIRST_WEEK_EXECUTION_SCHEDULE,
  GOOGLE_BUSINESS_PROFILE_PLAYBOOK,
  NEW_NOTES_TOOLKITS,
  SKILLS_CATALOG,
  type EarningChannelItem,
  type SkillProfileItem,
} from "../data/skillsVsChannelsMatrix";

type StudioSubTab = "matrix" | "gbp" | "toolkits" | "week1";
type MatrixLens = "skills-first" | "channels-first";

const FIRST_WEEK_CHECKS_KEY = "saedni_first_week_notes_v1";

export const SkillsVsMeansStudio: React.FC = () => {
  const [subTab, setSubTab] = useState<StudioSubTab>("matrix");
  const [lens, setLens] = useState<MatrixLens>("skills-first");
  const [skillCatFilter, setSkillCatFilter] = useState<string>("الكل");
  const [channelTypeFilter, setChannelTypeFilter] = useState<string>("الكل");

  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_CATALOG[0].id);
  const [selectedChannelId, setSelectedChannelId] = useState<string>(EARNING_CHANNELS_CATALOG[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [weekChecks, setWeekChecks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FIRST_WEEK_CHECKS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FIRST_WEEK_CHECKS_KEY, JSON.stringify(weekChecks));
    } catch {
      // ignore
    }
  }, [weekChecks]);

  const toggleWeekCheck = (id: string) => {
    setWeekChecks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredSkills = SKILLS_CATALOG.filter(
    (s) => skillCatFilter === "الكل" || s.category === skillCatFilter
  );
  const activeSkill: SkillProfileItem =
    filteredSkills.find((s) => s.id === selectedSkillId) || filteredSkills[0] || SKILLS_CATALOG[0];

  const filteredChannels = EARNING_CHANNELS_CATALOG.filter(
    (c) => channelTypeFilter === "الكل" || c.channelType === channelTypeFilter
  );
  const activeChannel: EarningChannelItem =
    filteredChannels.find((c) => c.id === selectedChannelId) ||
    filteredChannels[0] ||
    EARNING_CHANNELS_CATALOG[0];

  const unlockedChannelsForSkill = EARNING_CHANNELS_CATALOG.filter((ch) =>
    activeSkill.linkedChannelIds.includes(ch.id)
  );

  const requiredSkillsForChannel = SKILLS_CATALOG.filter((sk) =>
    activeChannel.requiredSkillIds.includes(sk.id)
  );

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Studio Intro + Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
              <ArrowLeftRight className="w-4 h-4" />
              <span>التمييز المنهجي: ما تتقنه (المهارة) vs كيف تحوّله لدخل (الوسيلة)</span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900">
              مصفوفة المهارات مقابل وسائل الكسب + دليل خرائط جوجل وأدوات AI
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              المهارة هي ما تملكه وتنفّذه بجودة عالية؛ أما وسيلة الكسب فهي السوق أو المنصة التي تدفع مقابل تلك المهارة. اربط كل مهارة بأفضل وسيلة دون تشتت.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setSubTab("matrix")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "matrix"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            التمييز التفاعلي (المهارات ↔ وسائل الكسب)
          </button>
          <button
            type="button"
            onClick={() => setSubTab("gbp")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "gbp"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            خدمة خرائط جوجل المحلية ($30–$70)
          </button>
          <button
            type="button"
            onClick={() => setSubTab("toolkits")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "toolkits"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            الأدوات وCLAUDE.md والتعلم المجاني
          </button>
          <button
            type="button"
            onClick={() => setSubTab("week1")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "week1"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            خطة الأسبوع الأول (3 مراحل)
          </button>
        </div>
      </div>

      {/* TAB 1: Interactive Skills vs Earning Channels Mapper */}
      {subTab === "matrix" && (
        <div className="space-y-5">
          {/* Lens Switch + Filters */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-700">ابدأ الاستعراض من:</span>
              <button
                type="button"
                onClick={() => setLens("skills-first")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lens === "skills-first"
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                1. المهارات ← وسائل الكسب المناسبة
              </button>
              <button
                type="button"
                onClick={() => setLens("channels-first")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lens === "channels-first"
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                2. وسائل الكسب ← المهارات المطلوبة
              </button>
            </div>

            {lens === "skills-first" ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {["الكل", "بيانات وتقنية", "محتوى ولغة", "تصميم وفيديو", "تسويق محلي وفحص"].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSkillCatFilter(cat)}
                      className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        skillCatFilter === cat
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "الكل",
                  "خدمة محلية مباشرة",
                  "عمل حر وخدمات",
                  "مهام ومنصات ذكية",
                  "أصول رقمية ومحتوى",
                ].map((tp) => (
                  <button
                    key={tp}
                    type="button"
                    onClick={() => setChannelTypeFilter(tp)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      channelTypeFilter === tp
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {tp}
                  </button>
                ))}
              </div>
            )}
          </div>

          {lens === "skills-first" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Skills List */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                <div className="px-4 py-3 bg-slate-50 text-xs font-bold text-slate-700">
                  اختر المهارة ({filteredSkills.length})
                </div>
                {filteredSkills.map((sk) => {
                  const selected = sk.id === activeSkill.id;
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      onClick={() => setSelectedSkillId(sk.id)}
                      className={`w-full text-right p-4 transition-colors cursor-pointer block ${
                        selected ? "bg-teal-50/70" : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                        <span className="font-semibold text-teal-700">{sk.category}</span>
                        <span className="text-slate-500">{sk.levelToStart}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 leading-snug">
                        {sk.order}. {sk.skillName}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Skill Details -> Unlocked Earning Channels */}
              <div className="lg:col-span-7 space-y-5">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="space-y-1.5 border-b border-slate-100 pb-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-teal-700">
                        المهارة · {activeSkill.category}
                      </span>
                      <span className="text-slate-500">الجاهزية: {activeSkill.levelToStart}</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">{activeSkill.skillName}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeSkill.whatItMeans}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-900">
                      المخرجات الملموسة التي تسلّمها أو تبيعها:
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pr-4">
                      {activeSkill.concreteDeliverables.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-700">
                    <span className="font-bold text-slate-900">الأدوات والـ AI المساعدة: </span>
                    {activeSkill.toolsAndAi}
                  </div>
                </div>

                {/* Unlocked Earning Means */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      وسائل الكسب التي تفتحها هذه المهارة ({unlockedChannelsForSkill.length})
                    </span>
                    <span className="text-[11px] text-slate-500">
                      اضغط على أي وسيلة لعرض خطة التنفيذ
                    </span>
                  </div>
                  <div className="divide-y divide-slate-200">
                    {unlockedChannelsForSkill.map((ch) => (
                      <div key={ch.id} className="p-4 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedChannelId(ch.id);
                              setLens("channels-first");
                            }}
                            className="text-sm font-bold text-teal-800 hover:underline text-right cursor-pointer"
                          >
                            {ch.channelName}
                          </button>
                          <span className="text-xs font-mono-num font-semibold text-slate-700">
                            {ch.realisticRange}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">
                          <span className="font-semibold text-slate-800">المنصات: </span>
                          {ch.platforms}
                        </p>
                        <p className="text-xs text-slate-700 leading-relaxed">{ch.howItPays}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Channels List */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                <div className="px-4 py-3 bg-slate-50 text-xs font-bold text-slate-700">
                  اختر وسيلة الكسب ({filteredChannels.length})
                </div>
                {filteredChannels.map((ch) => {
                  const selected = ch.id === activeChannel.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChannelId(ch.id)}
                      className={`w-full text-right p-4 transition-colors cursor-pointer block ${
                        selected ? "bg-teal-50/70" : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                        <span className="font-semibold text-teal-700">{ch.channelType}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 leading-snug">
                        {ch.order}. {ch.channelName}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">{ch.realisticRange}</div>
                    </button>
                  );
                })}
              </div>

              {/* Channel Details -> Required Skills */}
              <div className="lg:col-span-7 space-y-5">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="space-y-1.5 border-b border-slate-100 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-teal-700">
                        وسيلة الكسب · {activeChannel.channelType}
                      </span>
                      <span className="font-mono-num font-bold text-slate-800">
                        {activeChannel.realisticRange}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">
                      {activeChannel.channelName}
                    </h4>
                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-slate-800">المنصات والأماكن: </span>
                      {activeChannel.platforms}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-slate-900">كيف يتم الدفع؟</div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {activeChannel.howItPays}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <div className="text-xs font-bold text-slate-900">أول خطوة عملية اليوم:</div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {activeChannel.firstActionStep}
                    </p>
                  </div>

                  <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed">
                    <span className="font-bold">تنبيه أمان وواقعية: </span>
                    {activeChannel.trapWarning}
                  </div>
                </div>

                {/* Required Skills */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-900">
                    المهارات المطلوبة للنجاح في هذه الوسيلة ({requiredSkillsForChannel.length})
                  </div>
                  <div className="divide-y divide-slate-200">
                    {requiredSkillsForChannel.map((sk) => (
                      <div key={sk.id} className="p-4 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSkillId(sk.id);
                              setLens("skills-first");
                            }}
                            className="text-sm font-bold text-teal-800 hover:underline text-right cursor-pointer"
                          >
                            {sk.skillName}
                          </button>
                          <span className="text-[11px] text-slate-500">{sk.levelToStart}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{sk.whatItMeans}</p>
                        <p className="text-[11px] text-slate-500">
                          <span className="font-semibold text-slate-700">الأدوات: </span>
                          {sk.toolsAndAi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Google Business Profile Playbook */}
      {subTab === "gbp" && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
                  <MapPin className="w-4 h-4" />
                  <span>خدمة محلية حقيقية · بدون إعلانات مدفوعة</span>
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {GOOGLE_BUSINESS_PROFILE_PLAYBOOK.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                  {GOOGLE_BUSINESS_PROFILE_PLAYBOOK.subtitle}
                </p>
              </div>
              <a
                href="https://business.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
              >
                فتح business.google.com
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
              {GOOGLE_BUSINESS_PROFILE_PLAYBOOK.stages.map((st) => (
                <div key={st.stage} className="p-4 space-y-2">
                  <div className="text-sm font-bold text-slate-900">{st.stage}</div>
                  <ul className="space-y-1 text-xs text-slate-700 list-disc pr-4">
                    {st.points.map((pt, i) => (
                      <li key={i} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Trust & Anti-Scam Checklist */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>اختبار الثقة الـ 5 (سواء لكِ كمقدّم خدمة أو للعميل)</span>
              </div>
              <ol className="space-y-2 text-xs text-slate-700 list-decimal pr-4">
                {GOOGLE_BUSINESS_PROFILE_PLAYBOOK.trustCheckQuestions.map((q, i) => (
                  <li key={i} className="leading-relaxed">
                    {q}
                  </li>
                ))}
              </ol>
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-900 leading-relaxed">
                <strong>قاعدة أمان صارمة:</strong> لا تطلبي كلمة سر Gmail الخاص بصاحب المحل ولا كود التوثيق، ولا تحتجزي ملكية الملف في بريدكِ.
              </div>
            </div>

            {/* Copyable Transparent Service Ad */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h5 className="text-sm font-bold text-slate-900">
                    نص عرض خدمة خرائط جوجل (شفاف وجاهز للنسخ)
                  </h5>
                  <p className="text-xs text-slate-500">
                    مناسب لخمسات ومستقل أو مراسلة المحلات والعيادات القريبة.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("gbp_ad", GOOGLE_BUSINESS_PROFILE_PLAYBOOK.copyableOfferAd)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === "gbp_ad" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      تم النسخ
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      نسخ العرض
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {GOOGLE_BUSINESS_PROFILE_PLAYBOOK.copyableOfferAd}
              </pre>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">
                    برومبت Gemini لصياغة وصف المحل التجاري (حتى 700 حرف)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("gbp_prompt", GOOGLE_BUSINESS_PROFILE_PLAYBOOK.gbpDescriptionPrompt)
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                  >
                    {copiedId === "gbp_prompt" ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        تم النسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        نسخ البرومبت
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg text-xs text-teal-950 whitespace-pre-wrap font-sans leading-relaxed">
                  {GOOGLE_BUSINESS_PROFILE_PLAYBOOK.gbpDescriptionPrompt}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Antigravity Commands + 8 MCPs + AI APIs Reality + Take/Leave */}
      {subTab === "toolkits" && (
        <div className="space-y-6">
          {/* Antigravity Slash Commands */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Terminal className="w-4 h-4 text-teal-700" />
              <span>أوامر Google Antigravity العملية لبناء وفحص مشاريع العملاء</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NEW_NOTES_TOOLKITS.antigravityCommands.map((item) => (
                <div
                  key={item.cmd}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-teal-800" dir="ltr">
                      {item.cmd}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">{item.role}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.whatItDoes}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 8 Official GitHub MCPs + GitHub 4 URL Swaps */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Wrench className="w-4 h-4 text-teal-700" />
                <span>الـ 8 إضافات MCP الرسمية من GitHub + حيل تغيير الرابط</span>
              </div>
              <span className="text-xs text-amber-800 font-medium">
                لا تثبّت أي MCP من خارج GitHub الرسمي لأنها تحصل على صلاحيات على جهازك
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {NEW_NOTES_TOOLKITS.officialMcps8.map((mcp) => (
                <a
                  key={mcp.name}
                  href={mcp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center justify-between gap-1">
                      <span>{mcp.name}</span>
                      <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">{mcp.role}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-teal-700">المصدر الرسمي</span>
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <div className="text-xs font-bold text-slate-900">
                4 حيل سريعة لتغيير رابط أي مستودع على GitHub (للمشاريع العامة أو مشاريعك الخاصة فقط):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {NEW_NOTES_TOOLKITS.githubUrlTricks.map((item) => (
                  <div
                    key={item.trick}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1"
                  >
                    <div className="font-mono text-xs font-bold text-teal-800" dir="ltr">
                      {item.trick}
                    </div>
                    <p className="text-[11px] text-slate-600">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Copyable CLAUDE.md (Karpathy's 4 Rules) */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Code2 className="w-4 h-4 text-teal-700" />
                  <span>ملف CLAUDE.md — قواعد كارباثي الـ 4 لانضباط البرمجة بالـ AI</span>
                </div>
                <p className="text-xs text-slate-600">
                  ضعه في جذر مشروعك مع Claude Code أو Cursor أو Windsurf أو Antigravity لمنع تعديل ملفات غير مطلوبة وتقليل أخطاء الكود.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("claude_md", NEW_NOTES_TOOLKITS.karpathyClaudeMdTemplate)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === "claude_md" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    تم النسخ
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    نسخ CLAUDE.md
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {NEW_NOTES_TOOLKITS.karpathyClaudeMdTemplate}
            </pre>
            <p className="text-[11px] text-slate-500">
              إضافات مساندة على الكمبيوتر: <span className="font-mono" dir="ltr">npx skills add google-gemini/demolab</span> (تصميم وبحث) ومهارة <span className="font-mono" dir="ltr">watch-video</span> لتلخيص الفيديوهات لملفات عمل منظمة.
            </p>
          </div>

          {/* Free Certified & Visual Learning + Research Suite */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-2 text-sm font-bold text-slate-900">
                <BookOpen className="w-4 h-4 text-teal-700" />
                <span>منصات التعلم المجانية والشهادات والمحاكاة ($0)</span>
              </div>
              <div className="divide-y divide-slate-200">
                {NEW_NOTES_TOOLKITS.freeCertifiedAndVisualLearning.map((src) => (
                  <div key={src.name} className="p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">{src.name}</span>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
                      >
                        فتح المصدر
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{src.benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-2 text-sm font-bold text-slate-900">
                <Sparkles className="w-4 h-4 text-teal-700" />
                <span>حزمة البحث العلمي والإبداع المجاني</span>
              </div>
              <div className="divide-y divide-slate-200">
                {NEW_NOTES_TOOLKITS.academicAndCreativeSuite.map((item) => (
                  <div key={item.name} className="p-4 space-y-1">
                    <div className="text-xs font-bold text-slate-900">{item.name}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI APIs & Platforms Reality Check */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2 text-sm font-bold text-slate-900">
              <Sparkles className="w-4 h-4 text-teal-700" />
              <span>فرز الأدوات والمنصات الجديدة (الواقع مقابل التسويق)</span>
            </div>
            <div className="divide-y divide-slate-200">
              {NEW_NOTES_TOOLKITS.aiApisAndReality.map((item) => (
                <div key={item.name} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{item.name}</span>
                    <span className="text-xs font-semibold text-teal-700">{item.verdict}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Security, Anti-Phishing & Contract Guardrails */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2 text-sm font-bold text-slate-900">
              <ShieldCheck className="w-4 h-4 text-rose-700" />
              <span>قواعد الأمان الرقمي وعقود البرمجة (مهم جداً قبل التسجيل أو التعاقد)</span>
            </div>
            <div className="divide-y divide-slate-200">
              {NEW_NOTES_TOOLKITS.securityAndContractRules.map((rule) => (
                <div key={rule.title} className="p-4 space-y-1">
                  <div className="text-xs font-bold text-rose-900">{rule.title}</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{rule.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Take vs Leave Guardrails */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-teal-50/60 border border-teal-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-teal-900">
                <CheckCircle2 className="w-4 h-4 text-teal-700" />
                <span>خذه وابدأ به فوراً</span>
              </div>
              <ul className="space-y-2 text-xs text-teal-950 list-disc pr-4">
                {NEW_NOTES_TOOLKITS.takeAndLeaveRules.take.map((t, i) => (
                  <li key={i} className="leading-relaxed">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-900">
                <AlertTriangle className="w-4 h-4 text-rose-700" />
                <span>اتركه وتجنّبه تماماً</span>
              </div>
              <ul className="space-y-2 text-xs text-rose-950 list-disc pr-4">
                {NEW_NOTES_TOOLKITS.takeAndLeaveRules.leave.map((l, i) => (
                  <li key={i} className="leading-relaxed">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyable Clipping Hook Prompt */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-900">
                برومبت Gemini لصياغة 5 عناوين افتتاحية (Hook) لمقاطع Content Rewards وUGC
              </span>
              <button
                type="button"
                onClick={() => handleCopy("clip_prompt", NEW_NOTES_TOOLKITS.clippingHookPrompt)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === "clip_prompt" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    تم النسخ
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    نسخ البرومبت
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {NEW_NOTES_TOOLKITS.clippingHookPrompt}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 4: 3-Phase First Week Practical Schedule */}
      {subTab === "week1" && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold text-slate-900">
                خطة التطبيق للأسبوع الأول (مرتبة من الأسرع دخلاً إلى تسريع البناء والأمان)
              </h4>
              <p className="text-xs text-slate-500">
                اضغطي على كل يوم لتأكيد الإنجاز (يُحفظ تقدمكِ محلياً في المتصفح).
              </p>
            </div>
            <span className="text-xs font-mono-num font-bold text-teal-700">
              {weekChecks.filter((id) => FIRST_WEEK_EXECUTION_SCHEDULE.some((r) => r.id === id)).length} /{" "}
              {FIRST_WEEK_EXECUTION_SCHEDULE.length} مكتمل
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {FIRST_WEEK_EXECUTION_SCHEDULE.map((row) => {
              const isDone = weekChecks.includes(row.id);
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => toggleWeekCheck(row.id)}
                  className={`w-full text-right p-5 flex items-start gap-3 transition-colors cursor-pointer ${
                    isDone ? "bg-teal-50/50" : "hover:bg-slate-50"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-1" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  )}
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-slate-900">{row.dayLabel}</span>
                      <span className="text-teal-700 font-semibold">{row.phaseLabel}</span>
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isDone ? "text-slate-500 line-through" : "text-slate-800"
                      }`}
                    >
                      {row.task}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700">المخرج بنهاية اليوم: </span>
                      {row.deliverable}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
