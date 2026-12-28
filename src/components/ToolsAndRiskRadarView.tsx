import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  ExternalLink,
  Search,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  AI_CONTENT_DESIGN_TOOLS,
  CLARIFIED_NON_EARNING_MENTIONS,
  ENGINEERING_SIMULATION_TOOLS,
  GEMINI_PROMPT_SHORTCUTS,
  MCP_ADDONS_LIST,
  PLATFORM_RISK_RADAR,
  type CostTier,
  type RiskTier,
} from "../data/toolsAndRiskRadar";

interface ToolsCatalogViewProps {
  initialSection?: "all" | "engineering-edu" | "ai-content-service";
}

export const ToolsCatalogView: React.FC<ToolsCatalogViewProps> = ({
  initialSection = "all",
}) => {
  const [groupFilter, setGroupFilter] = useState<"all" | "engineering-edu" | "ai-content-service">(
    initialSection
  );
  const [costFilter, setCostFilter] = useState<"all" | CostTier>("all");
  const [search, setSearch] = useState("");
  const [copiedTable, setCopiedTable] = useState(false);

  const allTools = useMemo(
    () => [...ENGINEERING_SIMULATION_TOOLS, ...AI_CONTENT_DESIGN_TOOLS],
    []
  );

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allTools.filter((item) => {
      const matchGroup = groupFilter === "all" || item.group === groupFilter;
      const matchCost = costFilter === "all" || item.costTier === costFilter;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.serviceSummary.toLowerCase().includes(q) ||
        item.earningMechanism.toLowerCase().includes(q) ||
        (item.url ?? "").toLowerCase().includes(q);
      return matchGroup && matchCost && matchQuery;
    });
  }, [allTools, groupFilter, costFilter, search]);

  const handleCopyCompactTable = async () => {
    const header = "الاسم | الرابط | التكلفة | كسب مباشر؟ | الملاحظة";
    const divider = "--- | --- | --- | --- | ---";
    const rows = filteredTools.map((t) => {
      const direct = t.directEarning ? "نعم" : "لا (تعليمي أو عبر بيع خدمة)";
      const link = t.url ?? "لا يوجد رابط مستقل";
      return `${t.name} | ${link} | ${t.costLabel} | ${direct} | ${t.earningMechanism}`;
    });
    try {
      await navigator.clipboard.writeText([header, divider, ...rows].join("\n"));
      setCopiedTable(true);
      window.setTimeout(() => setCopiedTable(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls & Summary Table Copy */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
              <span>
                مختبرات المحاكاة الهندسية وأدوات AI والمحتوى (
                <span className="font-mono-num text-teal-700 dark:text-teal-400">
                  {filteredTools.length}
                </span>{" "}
                أداة)
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              تصنيف صادق يفرّق بين <strong>مواقع التعليم الهندسي</strong> (لا كسب مباشر فيها) و<strong>أدوات التصميم والذكاء الاصطناعي</strong> (تكسب منها فقط عند بيع خدمة للعميل، مع تنبيهات التكلفة والخصوصية).
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyCompactTable}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 dark:bg-teal-700 hover:bg-slate-800 dark:hover:bg-teal-600 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedTable ? (
              <>
                <Check className="w-3.5 h-3.5" />
                تم نسخ الجدول المختصر
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                نسخ جدول المختصر (الاسم والرابط والكسب)
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all" as const, label: `الكل (${allTools.length})` },
              {
                id: "engineering-edu" as const,
                label: `محاكاة هندسية وتعليم (${ENGINEERING_SIMULATION_TOOLS.length})`,
              },
              {
                id: "ai-content-service" as const,
                label: `أدوات AI ومحتوى وتصميم (${AI_CONTENT_DESIGN_TOOLS.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroupFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === tab.id
                    ? "bg-slate-900 dark:bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="تصفية حسب التكلفة"
              value={costFilter}
              onChange={(e) => setCostFilter(e.target.value as "all" | CostTier)}
              className="px-3 py-2 text-xs font-medium bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer"
            >
              <option value="all">كل مستويات التكلفة</option>
              <option value="مجاني">مجاني</option>
              <option value="Freemium / جزئي">Freemium / تجريبي</option>
              <option value="مدفوع / توكنز">مدفوع / توكنز</option>
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث باسم الأداة أو الخدمة..."
                className="w-full pr-9 pl-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Clean Data Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        {filteredTools.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              لا توجد أدوات مطابقة لبحثك الحالي.
            </p>
            <button
              type="button"
              onClick={() => {
                setGroupFilter("all");
                setCostFilter("all");
                setSearch("");
              }}
              className="px-4 py-2 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 cursor-pointer"
            >
              إعادة ضبط الفلاتر
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-4 whitespace-nowrap">الموقع / الأداة</th>
                  <th className="py-3 px-4 whitespace-nowrap">التصنيف والتكلفة</th>
                  <th className="py-3 px-4">ماذا يقدم؟</th>
                  <th className="py-3 px-4">آلية الكسب والخصوصية</th>
                  <th className="py-3 px-4 whitespace-nowrap">الرابط</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {filteredTools.map((tool) => (
                  <tr
                    key={tool.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors align-top"
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white min-w-[170px]">
                      <div>{tool.name}</div>
                      <div className="text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                        {tool.group === "engineering-edu"
                          ? "تعليم ومحاكاة · لا كسب مباشر"
                          : "أداة تنفيذ · كسب عبر بيع خدمة"}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 min-w-[160px] space-y-1">
                      <div className="text-slate-700 dark:text-slate-200 font-medium">
                        {tool.subCategory}
                      </div>
                      <div
                        className={`font-mono-num text-[11px] font-semibold ${
                          tool.costTier === "مجاني"
                            ? "text-emerald-700 dark:text-emerald-400"
                            : tool.costTier === "مدفوع / توكنز"
                            ? "text-rose-700 dark:text-rose-400"
                            : "text-amber-700 dark:text-amber-400"
                        }`}
                      >
                        {tool.costLabel}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 leading-relaxed min-w-[230px]">
                      {tool.serviceSummary}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300 leading-relaxed min-w-[240px] space-y-1.5">
                      <div>{tool.earningMechanism}</div>
                      {tool.privacyOrCautionNote && (
                        <div className="flex items-start gap-1.5 p-2 rounded-md bg-rose-50/70 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/60 text-[11px] text-rose-900 dark:text-rose-200">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          <span>{tool.privacyOrCautionNote}</span>
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {tool.url ? (
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold rounded-md transition-colors"
                        >
                          فتح
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[11px] text-slate-400">بدون رابط</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Gemini Prompt Shortcuts & MCP Add-ons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Terminal className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            اختصارات أوامر Gemini (ليست مواقع ولا أكواداً سرية)
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            هذه مجرد صيغ اختصار نصية تكتبها في بداية طلبك مع الموضوع لتنظيم المخرجات؛ لا يوجد لها روابط خارجية.
          </p>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {GEMINI_PROMPT_SHORTCUTS.map((sc) => (
              <div key={sc.command} className="py-3 first:pt-1 last:pb-0 space-y-1">
                <div className="flex items-center gap-2">
                  <code
                    dir="ltr"
                    className="px-2 py-0.5 text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-teal-800 dark:text-teal-300 rounded"
                  >
                    {sc.command}
                  </code>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {sc.title}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{sc.usage}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Wrench className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            إضافات MCP الإنتاجية (أدوات عمل وليست منصات كسب)
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            تُثبت داخل بيئة المطور لتسريع تنفيذ مواقع العملاء والتقارير والرسوم البيانية، وتُحمّل فقط من مستودعات GitHub الرسمية.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {MCP_ADDONS_LIST.map((addon) => (
              <div
                key={addon.name}
                className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs"
              >
                <div className="font-bold text-slate-900 dark:text-white">{addon.name}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                  {addon.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const HonestRiskRadarView: React.FC = () => {
  const [tierFilter, setTierFilter] = useState<"all" | RiskTier>("all");

  const filteredAssessments = useMemo(
    () =>
      PLATFORM_RISK_RADAR.filter((item) => tierFilter === "all" || item.tier === tierFilter),
    [tierFilter]
  );

  const counts = useMemo(
    () => ({
      all: PLATFORM_RISK_RADAR.length,
      realistic: PLATFORM_RISK_RADAR.filter((i) => i.tier === "realistic").length,
      moderate: PLATFORM_RISK_RADAR.filter((i) => i.tier === "moderate-risk").length,
      avoid: PLATFORM_RISK_RADAR.filter((i) => i.tier === "avoid-hype").length,
    }),
    []
  );

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <span>الرادار الصريح لتقييم فرص الكسب والمخاطر (بلا مجاملة أو تهويل)</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            تصنيف مباشر للمنصات والأساليب المتداولة في النوتات إلى 3 فئات واضحة: ما يستحق التجربة فعلاً، وما تحيط به قيود تشغيلية في الأردن والمنطقة، وما يجب تجنبه بسبب المبالغة أو مخاطر الخصوصية.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {[
            { id: "all" as const, label: `الكل (${counts.all})` },
            { id: "realistic" as const, label: `أولاً: واقعي وقابل للتطبيق (${counts.realistic})` },
            { id: "moderate-risk" as const, label: `ثانياً: قيود ومخاطر تشغيلية (${counts.moderate})` },
            { id: "avoid-hype" as const, label: `ثالثاً: مبالغ فيه / محذّر منه (${counts.avoid})` },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setTierFilter(btn.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tierFilter === btn.id
                  ? btn.id === "avoid-hype"
                    ? "bg-rose-700 text-white"
                    : btn.id === "moderate-risk"
                    ? "bg-amber-700 text-white"
                    : "bg-slate-900 dark:bg-teal-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAssessments.map((item) => {
          const isRealistic = item.tier === "realistic";
          const isModerate = item.tier === "moderate-risk";
          const cardSurface = isRealistic
            ? "bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-900/60"
            : isModerate
            ? "bg-white dark:bg-slate-900 border-amber-200 dark:border-amber-900/60"
            : "bg-white dark:bg-slate-900 border-rose-200 dark:border-rose-900/60";
          const statusClass = isRealistic
            ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800/70"
            : isModerate
            ? "bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800/70"
            : "bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-800/70";

          return (
            <div
              key={item.id}
              className={`border rounded-xl p-5 flex flex-col justify-between gap-3.5 ${cardSurface}`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold border ${statusClass}`}
                  >
                    {isRealistic ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : isModerate ? (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{item.tierLabel}</span>
                  </span>

                  {item.url && item.tier !== "avoid-hype" && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      الموقع
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {item.name}
                </h4>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">الخدمة: </span>
                  {item.service}
                </p>

                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {item.verdict}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {item.riskOrRealityDetails}
              </div>
            </div>
          );
        })}
      </div>

      {/* Clarified Non-Earning Mentions */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Sparkles className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          روابط وإشارات متفرقة تم فرزها (ليست منصات كسب)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {CLARIFIED_NON_EARNING_MENTIONS.map((m) => (
            <div
              key={m.name}
              className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs space-y-1"
            >
              <div className="font-bold text-slate-900 dark:text-white">{m.name}</div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {m.clarification}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
