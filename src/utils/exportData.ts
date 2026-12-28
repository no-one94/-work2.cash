import type { EarningEntry, StoredPlan, StoredStep } from "../types/plan";
import type { UnlockedAchievementRecord } from "../services/achievements";

function escapeCsvCell(val: string | number): string {
  const s = String(val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function safeReadLocal(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function exportAllDataAsJson(
  plans: StoredPlan[],
  activePlan: StoredPlan | null,
  steps: StoredStep[],
  earnings: EarningEntry[],
  achievements: Record<string, UnlockedAchievementRecord>
): void {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: "Help me (ساعدني)",
    activePlanId: activePlan?.id ?? null,
    plans,
    activePlanSteps: steps,
    activePlanEarnings: earnings,
    unlockedAchievements: achievements,
    workbook: {
      weeklyTasks: safeReadLocal("saedni_wb_weekly_v1"),
      financeLog: safeReadLocal("saedni_wb_finance_v1"),
      clientsPipeline: safeReadLocal("saedni_wb_clients_v1"),
      vaultAndLearning: safeReadLocal("saedni_wb_vault_v1"),
    },
  };

  const datePart = new Date().toISOString().slice(0, 10);
  triggerDownload(
    `saedni_full_backup_${datePart}.json`,
    JSON.stringify(payload, null, 2),
    "application/json;charset=utf-8"
  );
}

export function exportPlansAndEarningsCsv(
  plans: StoredPlan[],
  activePlan: StoredPlan | null,
  earnings: EarningEntry[]
): void {
  const sections: string[] = [];

  sections.push(
    [
      "نوع السجل",
      "عنوان الخطة / المنصة",
      "التفاصيل / البند",
      "النوع",
      "المبلغ ($)",
      "الحالة / اليوم",
    ]
      .map(escapeCsvCell)
      .join(",")
  );

  plans.forEach((p) => {
    sections.push(
      [
        "خطة 3 أيام",
        p.planTitle,
        p.expenseLabel,
        `سقف رأس المال $${p.capitalBudget}`,
        p.targetAmount,
        p.status === "completed" ? "مكتملة" : "نشطة",
      ]
        .map(escapeCsvCell)
        .join(",")
    );
  });

  earnings.forEach((e) => {
    sections.push(
      [
        `حركة مالية (${activePlan?.planTitle || "الخطة النشطة"})`,
        e.platformName,
        e.note || "-",
        e.entryType === "earning" ? "دخل" : "رأس مال",
        e.amountUsd,
        `اليوم ${e.dayNumber}`,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
  });

  const datePart = new Date().toISOString().slice(0, 10);
  triggerDownload(
    `saedni_plans_earnings_${datePart}.csv`,
    "\uFEFF" + sections.join("\n"),
    "text/csv;charset=utf-8;"
  );
}
