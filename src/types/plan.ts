export interface PlanConfigInput {
  targetAmount: number;
  expenseLabel: string;
  capitalBudget: number;
  dailyHours: string;
  device: string;
  languageLevel: string;
  skills: string[];
  payoutMethod: string;
}

export interface GeneratedStep {
  id: string;
  title: string;
  platformName: string;
  platformUrl: string;
  estimatedMinutes: number;
  expectedEarningUsd: number;
  capitalCostUsd: number;
  instructions: string;
  quickTemplate: string;
  verificationTip: string;
}

export interface GeneratedDay {
  dayNumber: number;
  title: string;
  focus: string;
  dailyTargetUsd: number;
  steps: GeneratedStep[];
}

export interface RecommendedPlatformSummary {
  name: string;
  url: string;
  roleInPlan: string;
  capitalNeededUsd: number;
  expectedShareUsd: number;
}

export interface GeneratedPlanResponse {
  planTitle: string;
  summary: string;
  safetyReminder: string;
  recommendedPlatforms: RecommendedPlatformSummary[];
  days: GeneratedDay[];
}

export interface StoredPlan {
  id: string;
  ownerId: string;
  planTitle: string;
  expenseLabel: string;
  targetAmount: number;
  capitalBudget: number;
  dailyHours: string;
  device: string;
  languageLevel: string;
  payoutMethod: string;
  summary: string;
  safetyReminder: string;
  status: "active" | "completed";
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StoredStep {
  id: string;
  ownerId: string;
  planId: string;
  dayNumber: number;
  stepOrder: number;
  title: string;
  platformName: string;
  platformUrl: string;
  estimatedMinutes: number;
  expectedEarningUsd: number;
  capitalCostUsd: number;
  instructions: string;
  quickTemplate: string;
  verificationTip: string;
  completed: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface EarningEntry {
  id: string;
  ownerId: string;
  planId: string;
  entryType: "earning" | "capital";
  amountUsd: number;
  platformName: string;
  note: string;
  dayNumber: number;
  createdAt?: unknown;
}

export interface CoachMessage {
  id: string;
  ownerId: string;
  planId: string;
  role: "user" | "assistant";
  text: string;
  stepTitle: string;
  createdAt?: unknown;
}
