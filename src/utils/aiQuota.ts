const QUOTA_STORAGE_KEY = "saedni_ai_daily_quota_v1";
const CACHE_STORAGE_KEY = "saedni_ai_response_cache_v1";

export const DAILY_AI_LIMIT = 15;
export const AI_QUOTA_UPDATED_EVENT = "saedni-ai-quota-updated";

interface DailyQuotaState {
  date: string;
  used: number;
}

interface CacheEntry {
  key: string;
  value: string;
  ts: number;
}

function getTodayDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDailyAiQuota(): { used: number; remaining: number; limit: number } {
  const today = getTodayDate();
  try {
    const raw = localStorage.getItem(QUOTA_STORAGE_KEY);
    if (!raw) return { used: 0, remaining: DAILY_AI_LIMIT, limit: DAILY_AI_LIMIT };
    const parsed = JSON.parse(raw) as DailyQuotaState;
    if (parsed.date !== today || typeof parsed.used !== "number") {
      return { used: 0, remaining: DAILY_AI_LIMIT, limit: DAILY_AI_LIMIT };
    }
    const used = Math.max(0, Math.min(DAILY_AI_LIMIT, parsed.used));
    return { used, remaining: Math.max(0, DAILY_AI_LIMIT - used), limit: DAILY_AI_LIMIT };
  } catch {
    return { used: 0, remaining: DAILY_AI_LIMIT, limit: DAILY_AI_LIMIT };
  }
}

export function consumeDailyAiQuota(): { allowed: boolean; remaining: number } {
  const today = getTodayDate();
  const current = getDailyAiQuota();
  if (current.remaining <= 0) {
    return { allowed: false, remaining: 0 };
  }
  const nextUsed = current.used + 1;
  try {
    localStorage.setItem(
      QUOTA_STORAGE_KEY,
      JSON.stringify({ date: today, used: nextUsed } satisfies DailyQuotaState)
    );
    window.dispatchEvent(new CustomEvent(AI_QUOTA_UPDATED_EVENT));
  } catch {
    // ignore storage quota errors
  }
  return { allowed: true, remaining: Math.max(0, DAILY_AI_LIMIT - nextUsed) };
}

export function getCachedAiResponse(cacheKey: string): string | null {
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const entries = JSON.parse(raw) as CacheEntry[];
    if (!Array.isArray(entries)) return null;
    const now = Date.now();
    const match = entries.find(
      (item) => item.key === cacheKey && now - item.ts < 1000 * 60 * 60 * 12
    );
    return match ? match.value : null;
  } catch {
    return null;
  }
}

export function setCachedAiResponse(cacheKey: string, value: string): void {
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as CacheEntry[]) : [];
    const safeList = Array.isArray(existing) ? existing.filter((e) => e.key !== cacheKey) : [];
    safeList.unshift({ key: cacheKey, value, ts: Date.now() });
    localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(safeList.slice(0, 20)));
  } catch {
    // ignore storage quota errors
  }
}
