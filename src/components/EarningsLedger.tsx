import React, { useMemo, useState } from "react";
import {
  PlusCircle,
  Trash2,
  Loader2,
  BarChart3,
  Download,
  Printer,
  Copy,
  Check,
  FileText,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { EarningEntry, StoredPlan, StoredStep } from "../types/plan";
import { PlatformFeeCalculator } from "./PlatformFeeCalculator";

interface EarningsLedgerProps {
  plan: StoredPlan;
  steps?: StoredStep[];
  entries: EarningEntry[];
  onAddEntry: (entry: {
    entryType: "earning" | "capital";
    amountUsd: number;
    platformName: string;
    note: string;
    dayNumber: number;
  }) => Promise<void>;
  onDeleteEntry: (entryId: string) => Promise<void>;
  defaultPlatform?: string;
  defaultDay?: number;
  defaultAmount?: number;
}

interface DayChartRow {
  dayLabel: string;
  dayNumber: number;
  earned: number;
  dailyTarget: number;
  cumulativeEarned: number;
}

export const EarningsLedger: React.FC<EarningsLedgerProps> = ({
  plan,
  steps = [],
  entries,
  onAddEntry,
  onDeleteEntry,
  defaultPlatform = "خمسات",
  defaultDay = 1,
  defaultAmount = 10,
}) => {
  const [entryType, setEntryType] = useState<"earning" | "capital">("earning");
  const [amountUsd, setAmountUsd] = useState<number>(defaultAmount);
  const [platformName, setPlatformName] = useState<string>(defaultPlatform);
  const [dayNumber, setDayNumber] = useState<number>(defaultDay);
  const [note, setNote] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);

  const totalEarned = entries
    .filter((e) => e.entryType === "earning")
    .reduce((sum, e) => sum + e.amountUsd, 0);
  const totalCapital = entries
    .filter((e) => e.entryType === "capital")
    .reduce((sum, e) => sum + e.amountUsd, 0);
  const netProfit = Math.round((totalEarned - totalCapital) * 100) / 100;
  const remainingToGoal = Math.max(0, Math.round((plan.targetAmount - totalEarned) * 100) / 100);

  const chartData = useMemo<DayChartRow[]>(() => {
    const target = Math.max(5, Number(plan.targetAmount) || 100);
    const dayTargets: Record<number, number> = {
      1: Math.round(target * 0.25 * 10) / 10,
      2: Math.round(target * 0.4 * 10) / 10,
      3: Math.round((target - Math.round(target * 0.25 * 10) / 10 - Math.round(target * 0.4 * 10) / 10) * 10) / 10,
    };

    const labels: Record<number, string> = {
      1: "اليوم 1",
      2: "اليوم 2",
      3: "اليوم 3",
    };

    let running = 0;
    return [1, 2, 3].map((day) => {
      const dayEarned =
        Math.round(
          entries
            .filter((e) => e.entryType === "earning" && e.dayNumber === day)
            .reduce((sum, e) => sum + e.amountUsd, 0) * 100
        ) / 100;
      running = Math.round((running + dayEarned) * 100) / 100;
      return {
        dayLabel: labels[day],
        dayNumber: day,
        earned: dayEarned,
        dailyTarget: dayTargets[day],
        cumulativeEarned: running,
      };
    });
  }, [entries, plan.targetAmount]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving || amountUsd <= 0) return;
    setIsSaving(true);
    try {
      await onAddEntry({
        entryType,
        amountUsd,
        platformName: platformName.trim() || "منصة عمل حر",
        note: note.trim(),
        dayNumber,
      });
      setNote("");
    } finally {
      setIsSaving(false);
    }
  };

  const completedStepsCount = steps.filter((s) => s.completed).length;

  const buildPlainTextReport = (): string => {
    const dateStr = new Date().toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const lines: string[] = [
      "==================================================",
      `تقرير خطة الـ 3 أيام وسجل الأرباح — ${plan.planTitle}`,
      "==================================================",
      `تاريخ التصدير: ${dateStr}`,
      `المصروف المستهدف: ${plan.expenseLabel}`,
      `حالة الخطة: ${plan.status === "completed" ? "مكتملة" : "قيد التنفيذ"}`,
      `الهدف المالي: $${plan.targetAmount.toFixed(2)}`,
      `سقف رأس المال: $${plan.capitalBudget.toFixed(2)}`,
      `وسيلة السحب: ${plan.payoutMethod}`,
      "",
      "--- الملخص المالي ---",
      `إجمالي الأرباح المسجلة: $${totalEarned.toFixed(2)}`,
      `رأس المال المصروف: $${totalCapital.toFixed(2)}`,
      `الصافي الفعلي: $${netProfit.toFixed(2)}`,
      `المتبقي لتحقيق الهدف: $${remainingToGoal.toFixed(2)}`,
      "",
      "--- التقدّم اليومي ---",
      ...chartData.map(
        (d) =>
          `${d.dayLabel}: المسجل $${d.earned.toFixed(2)} | التراكمي $${d.cumulativeEarned.toFixed(2)} | الهدف المقترح $${d.dailyTarget.toFixed(2)}`
      ),
    ];

    if (steps.length > 0) {
      lines.push("", `--- ملخص خطوات العمل (${completedStepsCount}/${steps.length} مكتملة) ---`);
      for (const dayNum of [1, 2, 3]) {
        const daySteps = steps.filter((s) => s.dayNumber === dayNum);
        if (daySteps.length > 0) {
          lines.push(`اليوم ${dayNum}:`);
          daySteps.forEach((st) => {
            lines.push(
              `  [${st.completed ? "✓" : " "}] ${st.title} (${st.platformName}) — متوقع $${st.expectedEarningUsd}`
            );
          });
        }
      }
    }

    lines.push("", `--- سجل العمليات المالية (${entries.length}) ---`);
    if (entries.length === 0) {
      lines.push("لا توجد عمليات مالية مسجلة حتى الآن.");
    } else {
      entries.forEach((entry, idx) => {
        const typeLabel = entry.entryType === "earning" ? "ربح" : "رأس مال";
        const sign = entry.entryType === "earning" ? "+" : "-";
        lines.push(
          `${idx + 1}. اليوم ${entry.dayNumber} | ${entry.platformName} | ${typeLabel} | ${sign}$${entry.amountUsd.toFixed(2)}${entry.note ? ` | ملاحظة: ${entry.note}` : ""}`
        );
      });
    }

    lines.push("", "==================================================");
    return lines.join("\n");
  };

  const handleDownloadText = () => {
    const content = "\uFEFF" + buildPlainTextReport();
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const datePart = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `saedni_earnings_report_${datePart}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyTextReport = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextReport());
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Export Toolbar (Hidden when printing) */}
      <div className="no-print bg-white border border-slate-200 rounded-xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <FileText className="w-4 h-4 text-teal-700 shrink-0" />
          <div>
            <div className="text-sm font-bold text-slate-900">
              تصدير ملخص الخطة وسجل الأرباح
            </div>
            <div className="text-xs text-slate-500">
              احفظي تقريراً منظماً بصيغة PDF (طباعة) أو ملف نصي UTF-8 لمتابعة إنجازكِ وأرشفتكِ.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            تصدير PDF (طباعة)
          </button>
          <button
            type="button"
            onClick={handleDownloadText}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            تحميل ملف نصي (.txt)
          </button>
          <button
            type="button"
            onClick={handleCopyTextReport}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
          >
            {copiedReport ? (
              <>
                <Check className="w-3.5 h-3.5 text-teal-700" />
                تم النسخ
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                نسخ التقرير
              </>
            )}
          </button>
        </div>
      </div>

      {/* Print-Only Executive Plan Header & Steps Summary */}
      <div className="print-only bg-white border border-slate-300 rounded-xl p-6 space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-teal-700">تقرير خطة الـ 3 أيام وسجل الأرباح</div>
            <h1 className="text-xl font-bold text-slate-900 mt-0.5">{plan.planTitle}</h1>
            <p className="text-xs text-slate-600 mt-1">
              المصروف: {plan.expenseLabel} · وسيلة السحب: {plan.payoutMethod} · الحالة:{" "}
              {plan.status === "completed" ? "مكتملة" : "قيد التنفيذ"}
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono-num">
            {new Date().toISOString().slice(0, 10)}
          </div>
        </div>

        {steps.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-900">
              ملخص تنفيذ خطوات الأيام الثلاثة ({completedStepsCount} من {steps.length} مكتملة):
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs">
              {steps.map((st) => (
                <div key={st.id} className="flex items-center justify-between gap-2 py-1 border-b border-slate-100">
                  <span className={st.completed ? "text-slate-900" : "text-slate-500"}>
                    [{st.completed ? "✓" : " "}] اليوم {st.dayNumber}: {st.title} ({st.platformName})
                  </span>
                  <span className="font-mono-num text-slate-700 shrink-0">
                    ${st.expectedEarningUsd}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* KPI Summary */}
      <div className="print-avoid-break bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <div className="text-xs text-slate-500">إجمالي الأرباح المسجلة</div>
          <div className="text-2xl font-bold text-emerald-700 font-mono-num">
            ${totalEarned.toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">رأس المال المصروف</div>
          <div className="text-2xl font-bold text-slate-900 font-mono-num">
            ${totalCapital.toFixed(2)} / ${plan.capitalBudget}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">الصافي الفعلي</div>
          <div className="text-2xl font-bold text-teal-700 font-mono-num">
            ${netProfit.toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">المتبقي لتحقيق ${plan.targetAmount}</div>
          <div className="text-2xl font-bold text-amber-700 font-mono-num">
            ${remainingToGoal.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Recharts 3-Day Progress Bar Chart */}
      <section className="print-avoid-break bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900">
              <BarChart3 className="w-4 h-4 text-teal-700" />
              تقدّم الأرباح عبر الأيام الثلاثة نحو هدف ${plan.targetAmount}
            </div>
            <p className="text-xs text-slate-500">
              مقارنة الأرباح الفعلية المسجلة والتراكمي اليومي مقابل الهدف المخطط لكل يوم.
            </p>
          </div>
          <div className="text-xs text-slate-600 font-mono-num">
            الإنجاز الحالي: ${totalEarned.toFixed(2)} / ${plan.targetAmount}
          </div>
        </div>

        <div className="w-full h-72" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 16, right: 20, left: 4, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="dayLabel"
                tick={{ fill: "#334155", fontSize: 12 }}
                axisLine={{ stroke: "#CBD5E1" }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val) => `$${val}`}
                tick={{ fill: "#475569", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={52}
              />
              <Tooltip
                cursor={{ fill: "#F8FAFC" }}
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  borderRadius: "8px",
                  fontSize: "12px",
                  direction: "rtl",
                  textAlign: "right",
                }}
                formatter={(value: unknown, name: unknown) => {
                  const num = Number(value) || 0;
                  const label =
                    name === "earned"
                      ? "ربح اليوم المسجل"
                      : name === "cumulativeEarned"
                        ? "الإجمالي التراكمي"
                        : "الهدف اليومي المقترح";
                  return [`$${num.toFixed(2)}`, label];
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                formatter={(value: string) => {
                  if (value === "earned") return "ربح اليوم المسجل";
                  if (value === "cumulativeEarned") return "الإجمالي التراكمي";
                  return "الهدف اليومي المقترح";
                }}
              />
              <ReferenceLine
                y={plan.targetAmount}
                stroke="#D97706"
                strokeDasharray="4 4"
                label={{
                  value: `الهدف الكلي $${plan.targetAmount}`,
                  position: "insideTopRight",
                  fill: "#B45309",
                  fontSize: 11,
                }}
              />
              <Bar
                dataKey="dailyTarget"
                name="dailyTarget"
                fill="#CBD5E1"
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
              <Bar
                dataKey="earned"
                name="earned"
                fill="#0F766E"
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
              <Bar
                dataKey="cumulativeEarned"
                name="cumulativeEarned"
                fill="#16A34A"
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Interactive Platform Commission & Net Earnings Calculator (Hidden on Print) */}
      <div className="no-print">
        <PlatformFeeCalculator
          remainingToGoal={remainingToGoal}
          onApplyToLedgerForm={(platform, netAmount) => {
            setEntryType("earning");
            setPlatformName(platform);
            setAmountUsd(netAmount);
          }}
        />
      </div>

      {/* Add Entry Form (Hidden on Print) */}
      <form onSubmit={handleSubmit} className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900">تسجيل ربح جديد أو مصروف رأس مال</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">النوع</label>
            <select
              value={entryType}
              onChange={(e) => setEntryType(e.target.value as "earning" | "capital")}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
            >
              <option value="earning">ربح مكتسب (+)</option>
              <option value="capital">رأس مال مدفوع (-)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">المبلغ ($)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              max={entryType === "capital" ? 5 : 5000}
              required
              value={amountUsd}
              onChange={(e) => setAmountUsd(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-mono-num text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">المنصة</label>
            <input
              type="text"
              required
              maxLength={100}
              value={platformName}
              onChange={(e) => setPlatformName(e.target.value)}
              placeholder="مثال: خمسات، Prolific"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">اليوم</label>
            <select
              value={dayNumber}
              onChange={(e) => setDayNumber(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
            >
              <option value={1}>اليوم الأول</option>
              <option value={2}>اليوم الثاني</option>
              <option value={3}>اليوم الثالث</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">ملاحظة قصيرة</label>
            <input
              type="text"
              maxLength={200}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="مثال: أول اختبار مقبول"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-700 text-white text-sm font-semibold rounded-lg hover:bg-teal-800 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <PlusCircle className="w-4 h-4" />
            )}
            إضافة للسجل
          </button>
        </div>
      </form>

      {/* Ledger Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">سجل العمليات المالية</h3>
          <span className="text-xs text-slate-500 font-mono-num">{entries.length} عملية</span>
        </div>

        {entries.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            لم تسجّل أي أرباح بعد. عند إنجاز أول مهمة أو استلام أول طلب، سجّل المبلغ هنا لمتابعة تقدّمك في الرسم البياني نحو الهدف.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">اليوم</th>
                  <th className="py-3 px-4 font-semibold">المنصة</th>
                  <th className="py-3 px-4 font-semibold">النوع</th>
                  <th className="py-3 px-4 font-semibold">الملاحظة</th>
                  <th className="py-3 px-4 font-semibold text-left">المبلغ</th>
                  <th className="no-print py-3 px-4 font-semibold text-left">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {entries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono-num text-slate-700">اليوم {entry.dayNumber}</td>
                    <td className="py-3 px-4 font-medium text-slate-900">{entry.platformName}</td>
                    <td className="py-3 px-4 text-xs">
                      <span
                        className={
                          entry.entryType === "earning"
                            ? "text-emerald-700 font-semibold"
                            : "text-amber-700 font-semibold"
                        }
                      >
                        {entry.entryType === "earning" ? "ربح" : "رأس مال"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{entry.note || "—"}</td>
                    <td
                      className={`py-3 px-4 text-left font-mono-num font-bold ${
                        entry.entryType === "earning" ? "text-emerald-700" : "text-amber-700"
                      }`}
                    >
                      {entry.entryType === "earning" ? "+" : "-"}${entry.amountUsd.toFixed(2)}
                    </td>
                    <td className="no-print py-3 px-4 text-left">
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        aria-label="حذف العملية"
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
