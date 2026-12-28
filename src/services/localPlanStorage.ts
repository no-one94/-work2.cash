import type {
  CoachMessage,
  EarningEntry,
  GeneratedPlanResponse,
  PlanConfigInput,
  StoredPlan,
  StoredStep,
} from "../types/plan";

const STORAGE_KEY = "saedni_local_workspace_v1";

interface LocalWorkspaceData {
  plans: StoredPlan[];
  stepsByPlan: Record<string, StoredStep[]>;
  earningsByPlan: Record<string, EarningEntry[]>;
  messagesByPlan: Record<string, CoachMessage[]>;
}

function readWorkspace(): LocalWorkspaceData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { plans: [], stepsByPlan: {}, earningsByPlan: {}, messagesByPlan: {} };
    }
    const parsed = JSON.parse(raw) as Partial<LocalWorkspaceData>;
    return {
      plans: Array.isArray(parsed.plans) ? parsed.plans : [],
      stepsByPlan: parsed.stepsByPlan && typeof parsed.stepsByPlan === "object" ? parsed.stepsByPlan : {},
      earningsByPlan: parsed.earningsByPlan && typeof parsed.earningsByPlan === "object" ? parsed.earningsByPlan : {},
      messagesByPlan: parsed.messagesByPlan && typeof parsed.messagesByPlan === "object" ? parsed.messagesByPlan : {},
    };
  } catch {
    return { plans: [], stepsByPlan: {}, earningsByPlan: {}, messagesByPlan: {} };
  }
}

function writeWorkspace(data: LocalWorkspaceData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function loadLocalPlans(): StoredPlan[] {
  return readWorkspace().plans;
}

export function loadLocalPlanDetails(planId: string): {
  steps: StoredStep[];
  earnings: EarningEntry[];
  messages: CoachMessage[];
} {
  const ws = readWorkspace();
  return {
    steps: ws.stepsByPlan[planId] ?? [],
    earnings: ws.earningsByPlan[planId] ?? [],
    messages: ws.messagesByPlan[planId] ?? [],
  };
}

export function createLocalPlanWithSteps(
  config: PlanConfigInput,
  generated: GeneratedPlanResponse
): { plan: StoredPlan; steps: StoredStep[] } {
  const ws = readWorkspace();
  const planId = makeId("local_plan");
  const nowIso = new Date().toISOString();

  const plan: StoredPlan = {
    id: planId,
    ownerId: "local",
    planTitle: generated.planTitle,
    expenseLabel: config.expenseLabel.trim() || "مصاريف شهرية عاجلة",
    targetAmount: Math.min(5000, Math.max(5, Number(config.targetAmount) || 100)),
    capitalBudget: Math.min(5, Math.max(0, Number(config.capitalBudget) || 0)),
    dailyHours: config.dailyHours,
    device: config.device,
    languageLevel: config.languageLevel,
    payoutMethod: config.payoutMethod,
    summary: generated.summary,
    safetyReminder: generated.safetyReminder,
    status: "active",
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const steps: StoredStep[] = [];
  let order = 0;
  for (const day of generated.days) {
    for (const s of day.steps) {
      steps.push({
        id: makeId(`d${day.dayNumber}_s${order}`),
        ownerId: "local",
        planId,
        dayNumber: day.dayNumber,
        stepOrder: order,
        title: s.title,
        platformName: s.platformName,
        platformUrl: s.platformUrl,
        estimatedMinutes: s.estimatedMinutes,
        expectedEarningUsd: s.expectedEarningUsd,
        capitalCostUsd: s.capitalCostUsd,
        instructions: s.instructions,
        quickTemplate: s.quickTemplate,
        verificationTip: s.verificationTip,
        completed: false,
        createdAt: nowIso,
        updatedAt: nowIso,
      });
      order += 1;
    }
  }

  ws.plans = [plan, ...ws.plans].slice(0, 15);
  ws.stepsByPlan[planId] = steps;
  ws.earningsByPlan[planId] = [];
  ws.messagesByPlan[planId] = [];
  writeWorkspace(ws);

  return { plan, steps };
}

export function toggleLocalStepCompleted(planId: string, stepId: string, completed: boolean): void {
  const ws = readWorkspace();
  const list = ws.stepsByPlan[planId] ?? [];
  ws.stepsByPlan[planId] = list.map((s) =>
    s.id === stepId ? { ...s, completed, updatedAt: new Date().toISOString() } : s
  );
  writeWorkspace(ws);
}

export function markLocalPlanCompleted(planId: string): void {
  const ws = readWorkspace();
  ws.plans = ws.plans.map((p) =>
    p.id === planId ? { ...p, status: "completed", updatedAt: new Date().toISOString() } : p
  );
  writeWorkspace(ws);
}

export function deleteLocalPlan(planId: string): void {
  const ws = readWorkspace();
  ws.plans = ws.plans.filter((p) => p.id !== planId);
  delete ws.stepsByPlan[planId];
  delete ws.earningsByPlan[planId];
  delete ws.messagesByPlan[planId];
  writeWorkspace(ws);
}

export function addLocalEarningEntry(
  planId: string,
  entry: {
    entryType: "earning" | "capital";
    amountUsd: number;
    platformName: string;
    note: string;
    dayNumber: number;
  }
): EarningEntry {
  const ws = readWorkspace();
  const created: EarningEntry = {
    id: makeId("local_earn"),
    ownerId: "local",
    planId,
    entryType: entry.entryType,
    amountUsd: entry.amountUsd,
    platformName: entry.platformName,
    note: entry.note,
    dayNumber: entry.dayNumber,
    createdAt: new Date().toISOString(),
  };
  ws.earningsByPlan[planId] = [created, ...(ws.earningsByPlan[planId] ?? [])];
  writeWorkspace(ws);
  return created;
}

export function removeLocalEarningEntry(planId: string, entryId: string): void {
  const ws = readWorkspace();
  ws.earningsByPlan[planId] = (ws.earningsByPlan[planId] ?? []).filter((e) => e.id !== entryId);
  writeWorkspace(ws);
}

export function saveLocalCoachMessage(
  planId: string,
  message: {
    role: "user" | "assistant";
    text: string;
    stepTitle: string;
  }
): CoachMessage {
  const ws = readWorkspace();
  const created: CoachMessage = {
    id: makeId("local_msg"),
    ownerId: "local",
    planId,
    role: message.role,
    text: message.text,
    stepTitle: message.stepTitle,
    createdAt: new Date().toISOString(),
  };
  ws.messagesByPlan[planId] = [...(ws.messagesByPlan[planId] ?? []), created];
  writeWorkspace(ws);
  return created;
}
