import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  Briefcase,
  Check,
  Copy,
  Loader2,
  Maximize2,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";

import { useLanguage } from "../i18n/LanguageContext";
import {
  AI_QUOTA_UPDATED_EVENT,
  consumeDailyAiQuota,
  getCachedAiResponse,
  getDailyAiQuota,
  setCachedAiResponse,
} from "../utils/aiQuota";
import {
  buildScamShieldFallbackReply,
  detectScamShieldKeywords,
  GOLDEN_SCAM_RULES,
} from "../utils/scamShield";

export type SiteTab =
  | "home"
  | "dashboard"
  | "plan"
  | "directory"
  | "skills"
  | "training"
  | "ledger"
  | "new"
  | "studios"
  | "community"
  | "assistant";

export interface UserCoachContext {
  currentDay: number;
  targetAmount: number;
  availableCapital: number;
  userSkills: string | string[];
  completedTasks: number;
  earnedAmount: number;
  daysInactive: number;
  failedProposals?: number;
  lastAction: string;
}

interface ChatItem {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const BOT_HISTORY_KEY = "saedni_global_bot_history_v1";
const BOT_HISTORY_EVENT = "saedni-bot-history-updated";

const QUICK_STARTERS = [
  "وجدت موقعاً يعد بربح 15$ يومياً من مشاهدة فيديوهات ويطلب 5$ رسوم تفعيل للسحب، هل هو حقيقي؟",
  "أريد العمل في التسويق الرقمي أو إدخال البيانات لكن تنقصني شهادة وخبرة، بماذا أبدأ مجاناً؟",
  "هل هناك مواقع موثوقة لمهام مصغرة أو استطلاعات تدفع عبر Payoneer؟ وما عوائدها الواقعية؟",
  "مهاراتي: لغة عربية وتنسيق ملفات، ما أنسب طريقة كسب لي؟",
  "لدي خلفية تصميم Canva وPhotopea، كيف أبيع على Payhip وخمسات؟",
];

const SKILL_CHIPS = [
  "اللغة العربية والتدقيق",
  "Excel وتنظيف البيانات",
  "Python وأتمتة الويب",
  "تصميم Canva وPhotopea",
  "التفريغ الصوتي والمونتاج",
  "هندسة (صناعية/مدنية/معمارية)",
  "علم النفس والإرشاد التربوي",
  "اختبار المواقع وتجربة المستخدم",
  "مبتدئ بدون خبرة سابقة",
];

function loadSavedHistory(): ChatItem[] {
  try {
    const raw = localStorage.getItem(BOT_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ChatItem =>
        Boolean(
          item &&
            typeof item === "object" &&
            typeof item.id === "string" &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.text === "string"
        )
    );
  } catch {
    return [];
  }
}

function persistHistory(items: ChatItem[]): ChatItem[] {
  const trimmed = items.slice(-30);
  try {
    localStorage.setItem(BOT_HISTORY_KEY, JSON.stringify(trimmed));
    window.dispatchEvent(new CustomEvent(BOT_HISTORY_EVENT));
  } catch {
    // ignore storage quota errors
  }
  return trimmed;
}

async function requestAssistantReply(
  text: string,
  history: ChatItem[],
  activeTab: SiteTab,
  coachContext?: UserCoachContext
): Promise<string> {
  const skillsDigest = Array.isArray(coachContext?.userSkills)
    ? coachContext.userSkills.join(",")
    : coachContext?.userSkills || "";
  const ctxKey = coachContext
    ? `${coachContext.currentDay}_${coachContext.targetAmount}_${coachContext.completedTasks}_${Math.round(coachContext.earnedAmount)}_${coachContext.daysInactive}_${coachContext.failedProposals ?? 0}_${skillsDigest.slice(0, 40)}`
    : "noctx";
  const normalizedKey = `assistant_${activeTab}_${ctxKey}_${text.trim().toLowerCase()}`;
  const cached = getCachedAiResponse(normalizedKey);
  if (cached) {
    return cached;
  }

  // Check quota availability before hitting the backend, but only consume it
  // once the server returns a valid reply so failed requests never drain quota.
  const quotaBefore = getDailyAiQuota();
  if (quotaBefore.remaining <= 0) {
    if (detectScamShieldKeywords(text).triggered) {
      return buildScamShieldFallbackReply(text);
    }
    throw new Error(
      `بلغت الحد اليومي المجاني للاستشارات الذكية (${quotaBefore.limit} طلب يومياً لضمان استمرارية الموقع مجاناً للجميع). يمكنك تصفح «بنك الأفكار والشهادات» و«الاستوديوهات» بلا حدود، وسيُجدد رصيدك غداً.`
    );
  }

  try {
    const res = await fetch("/api/assistant/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: text,
        activeTab,
        coachContext,
        history: history.slice(-8).map((m) => ({ role: m.role, text: m.text })),
      }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      reply?: string;
      error?: string;
    };

    if (!res.ok || !data.reply) {
      if (detectScamShieldKeywords(text).triggered) {
        return buildScamShieldFallbackReply(text);
      }
      throw new Error(data.error || "تعذر الاتصال بالمساعد الذكي حالياً.");
    }

    consumeDailyAiQuota();
    setCachedAiResponse(normalizedKey, data.reply);
    return data.reply;
  } catch (error) {
    if (detectScamShieldKeywords(text).triggered) {
      return buildScamShieldFallbackReply(text);
    }
    throw error;
  }
}

function useSyncedBotMessages() {
  const [messages, setMessages] = useState<ChatItem[]>(() => loadSavedHistory());

  useEffect(() => {
    const sync = () => {
      setMessages(loadSavedHistory());
    };
    window.addEventListener(BOT_HISTORY_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(BOT_HISTORY_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const appendMessage = (item: ChatItem) => {
    const next = persistHistory([...loadSavedHistory(), item]);
    setMessages(next);
  };

  const clearMessages = () => {
    const next = persistHistory([]);
    setMessages(next);
  };

  return { messages, appendMessage, clearMessages };
}

function useDailyAiQuotaState() {
  const [quota, setQuota] = useState(() => getDailyAiQuota());

  useEffect(() => {
    const sync = () => setQuota(getDailyAiQuota());
    window.addEventListener(AI_QUOTA_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(AI_QUOTA_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return quota;
}

/* ============================================================================
 * 1. Dedicated Full-Page Interactive Bot & Skill Matcher Section
 * ========================================================================== */
interface SiteAssistantPageProps {
  onNavigateTab: (tab: SiteTab) => void;
  coachContext?: UserCoachContext;
}

export const SiteAssistantPage: React.FC<SiteAssistantPageProps> = ({
  onNavigateTab,
  coachContext,
}) => {
  const { messages, appendMessage, clearMessages } = useSyncedBotMessages();
  const quota = useDailyAiQuotaState();
  const [input, setInput] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [dailyHours, setDailyHours] = useState("2 - 3 ساعات يومياً");
  const [englishLevel, setEnglishLevel] = useState("متوسط");
  const [extraSkillNote, setExtraSkillNote] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const requestGenRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const sendQuestion = async (rawText: string, options?: { skipUserEcho?: boolean }) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    const myGen = requestGenRef.current;
    const prevSnapshot = loadSavedHistory();

    if (!options?.skipUserEcho) {
      const userItem: ChatItem = {
        id: `u_${Date.now()}`,
        role: "user",
        text,
      };
      appendMessage(userItem);
      setInput("");
    }

    setErrorMsg(null);
    setLastFailedText(null);
    setIsSending(true);

    try {
      const reply = await requestAssistantReply(text, prevSnapshot, "assistant", coachContext);
      if (requestGenRef.current !== myGen) return;
      const botItem: ChatItem = {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: reply,
      };
      appendMessage(botItem);
    } catch (err) {
      if (requestGenRef.current !== myGen) return;
      setErrorMsg(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
      setLastFailedText(text);
    } finally {
      if (requestGenRef.current === myGen) {
        setIsSending(false);
      }
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleMatchSkills = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSkills.length === 0 && !extraSkillNote.trim()) return;
    const skillsList = [
      ...selectedSkills,
      ...(extraSkillNote.trim() ? [extraSkillNote.trim()] : []),
    ].join("، ");
    const composed = `اقترح لي أنسب طرق الكسب بناءً على ملفي الشخصي التالي:
- مهاراتي وخلفيتي: ${skillsList}
- الوقت المتاح: ${dailyHours}
- مستوى الإنجليزية: ${englishLevel}
- رأس المال المتاح: من 0$ إلى 5$ كحد أقصى.
اذكر لي أفضل 3 طرق ومنصات مناسبة من الموقع مع الأسعار المتوقعة وأين أجد القوالب أو الأكواد الجاهزة داخل «ساعدني».`;
    void sendQuestion(composed);
  };

  const handleClear = () => {
    requestGenRef.current += 1;
    setIsSending(false);
    clearMessages();
    setErrorMsg(null);
    setLastFailedText(null);
  };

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
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 space-y-2 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
          <Bot className="w-4 h-4 shrink-0" />
          <span>بوت المساعدة الذكي ومطابق المهارات</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
          اسأل عن أي موضوع في الموقع أو أدخل مهاراتك لتحصل على مسار الكسب الأنسب
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          يجيب البوت عن استفساراتك حول المنصات الموثوقة، خطط الطلاب، التخصصات المهنية، وطرق التصدير، كما يحلل مهاراتك ويقترح عليك خطة البدء المناسبة.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Skill Matcher Form */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              مطابقة سريعة حسب مهاراتك (استشارة فورية)
            </h3>
          </div>

          <form onSubmit={handleMatchSkills} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                اختر مهارة واحدة أو أكثر:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SKILL_CHIPS.map((skill) => {
                  const active = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? "bg-teal-700 text-white font-semibold"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="space-y-1 text-xs block">
              <span className="text-slate-700 dark:text-slate-300 font-semibold block">
                أضف تفاصيل أو مهارات أخرى (اختياري):
              </span>
              <input
                type="text"
                value={extraSkillNote}
                onChange={(e) => setExtraSkillNote(e.target.value)}
                placeholder="مثلاً: أدرس صيدلة، أو أجيد مونتاج الفيديو، أو عندي هاتف فقط..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-700 dark:text-slate-300 font-semibold block">
                  الوقت المتاح يومياً
                </span>
                <select
                  value={dailyHours}
                  onChange={(e) => setDailyHours(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="1 - 2 ساعة يومياً">1 – 2 ساعة يومياً</option>
                  <option value="2 - 3 ساعات يومياً">2 – 3 ساعات يومياً</option>
                  <option value="4 - 6 ساعات يومياً">4 – 6 ساعات يومياً</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-slate-700 dark:text-slate-300 font-semibold block">
                  مستوى الإنجليزية
                </span>
                <select
                  value={englishLevel}
                  onChange={(e) => setEnglishLevel(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="أساسي / مبتدئ">أساسي / مبتدئ</option>
                  <option value="متوسط">متوسط</option>
                  <option value="جيد جداً / متقدم">جيد جداً / متقدم</option>
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSending || (selectedSkills.length === 0 && !extraSkillNote.trim())}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isSending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  جارٍ تحليل مهاراتك...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  اقترح أنسب طرق الكسب لمهاراتي
                </>
              )}
            </button>
          </form>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <div className="p-3 rounded-lg bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900 dark:text-rose-200">
                <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                <span>درع الحماية — افحص أي موقع أو عرض مشبوه</span>
              </div>
              <ul className="space-y-1 text-[11px] text-rose-800 dark:text-rose-200/90 leading-relaxed">
                {GOLDEN_SCAM_RULES.map((item) => (
                  <li key={item.title}>
                    <span className="font-semibold">{item.title}:</span> {item.rule}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={isSending}
                onClick={() =>
                  void sendQuestion(
                    "عرضت عليّ جهة ربح 20$ يومياً من مشاهدة فيديوهات ونسخ ولصق، مع دفع رسوم تفعيل حساب بسيطة، هل هذا حقيقي؟"
                  )
                }
                className="w-full py-2 px-3 bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-50"
              >
                اختبر فحص «درع الحماية» الآن
              </button>
            </div>

            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              انتقل مباشرة إلى الأقسام:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "directory" as SiteTab, label: "دليل المواقع" },
                { id: "skills" as SiteTab, label: "المهارات والشهادات" },
                { id: "training" as SiteTab, label: "منطقة التدريب" },
                { id: "community" as SiteTab, label: "الفرص والمجتمع" },
                { id: "new" as SiteTab, label: "حاسبة الهدف" },
                { id: "ledger" as SiteTab, label: "سجل الأرباح" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onNavigateTab(t.id)}
                  className="px-2.5 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Chat Stream */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl flex flex-col h-[600px] overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <MessageSquare className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                المحادثة مع بوت «ساعدني»
              </span>
              <span className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                · {quota.remaining}/{quota.limit}
              </span>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                مسح المحادثة
              </button>
            )}
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.length === 0 ? (
              <div className="space-y-4 py-2">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  اختر مهاراتك من اللوحة المجاورة أو اكتب أي سؤال حول المنصات أو الأدوات أو طرق الربح المناسبة لك وسيرد البوت فوراً:
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    أمثلة أسئلة جاهزة:
                  </div>
                  <div className="flex flex-col gap-2">
                    {QUICK_STARTERS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={isSending}
                        onClick={() => void sendQuestion(q)}
                        className="text-start px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-1 ${
                    msg.role === "user" ? "items-start" : "items-stretch"
                  }`}
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
                    {msg.role === "user" ? "أنت" : "بوت ساعدني"}
                  </div>
                  <div
                    className={`rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line break-words ${
                      msg.role === "user"
                        ? "bg-slate-900 dark:bg-teal-700 text-white max-w-[90%]"
                        : "bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
                    }`}
                  >
                    {msg.text}
                    {msg.role === "assistant" && (
                      <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.id, msg.text)}
                          className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                              تم النسخ
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              نسخ الرد
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {isSending && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-1">
                <Loader2 className="w-4 h-4 animate-spin text-teal-700 dark:text-teal-400" />
                <span>يبحث البوت في خطط وأدوات الموقع لإعطائك أنسب إجابة...</span>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mx-4 mb-2 px-3 py-2 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-lg text-xs text-rose-700 dark:text-rose-200 flex items-center justify-between gap-2 shrink-0">
              <span className="min-w-0 break-words">{errorMsg}</span>
              {lastFailedText && (
                <button
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendQuestion(lastFailedText, { skipUserEcho: true })}
                  className="px-2.5 py-1 bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  إعادة المحاولة
                </button>
              )}
            </div>
          )}

          {detectScamShieldKeywords(input).triggered && (
            <div className="mx-4 mb-2 px-3 py-2 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-lg text-[11px] text-amber-900 dark:text-amber-200 flex items-center gap-2 shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>تم رصد كلمات مرتبطة بعروض مشبوهة — سيُفعَّل «درع الحماية» لتحليل الأمان عند الإرسال.</span>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="p-3.5 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك عن الموقع أو اذكر مهاراتك ليرشدك البوت..."
              maxLength={1200}
              className="flex-1 min-w-0 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white dark:focus:bg-slate-900"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="إرسال للبوت"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. Floating Global Assistant Widget (available on all other tabs)
 * ========================================================================== */
interface SiteAssistantWidgetProps {
  currentTab: SiteTab;
  onNavigateTab: (tab: SiteTab) => void;
  coachContext?: UserCoachContext;
}

export const SiteAssistantWidget: React.FC<SiteAssistantWidgetProps> = ({
  currentTab,
  onNavigateTab,
  coachContext,
}) => {
  const { isRtl } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const { messages, appendMessage, clearMessages } = useSyncedBotMessages();
  const quota = useDailyAiQuotaState();
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const requestGenRef = useRef(0);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isSending]);

  if (currentTab === "assistant") {
    return null;
  }

  const sendQuestion = async (rawText: string, options?: { skipUserEcho?: boolean }) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    const myGen = requestGenRef.current;
    const prevSnapshot = loadSavedHistory();

    if (!options?.skipUserEcho) {
      const userItem: ChatItem = {
        id: `u_${Date.now()}`,
        role: "user",
        text,
      };
      appendMessage(userItem);
      setInput("");
    }

    setErrorMsg(null);
    setLastFailedText(null);
    setIsSending(true);

    try {
      const reply = await requestAssistantReply(text, prevSnapshot, currentTab, coachContext);
      if (requestGenRef.current !== myGen) return;
      const botItem: ChatItem = {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: reply,
      };
      appendMessage(botItem);
    } catch (err) {
      if (requestGenRef.current !== myGen) return;
      setErrorMsg(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
      setLastFailedText(text);
    } finally {
      if (requestGenRef.current === myGen) {
        setIsSending(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const handleClear = () => {
    requestGenRef.current += 1;
    setIsSending(false);
    clearMessages();
    setErrorMsg(null);
    setLastFailedText(null);
  };

  return (
    <div
      className={`no-print fixed bottom-20 lg:bottom-6 ${
        isRtl ? "left-4 lg:left-5" : "right-4 lg:right-5"
      } ${isOpen ? "z-50" : "z-40"}`}
    >
      {/* Closed Toggle Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] bg-slate-900 dark:bg-teal-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-lg hover:bg-teal-800 dark:hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-500 transition-colors cursor-pointer"
        >
          <Bot className="w-4 h-4 text-teal-300 dark:text-white shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">
            بوت ساعدني (اسأل أو اذكر مهاراتك)
          </span>
          <span className="sm:hidden whitespace-nowrap">البوت الذكي</span>
        </button>
      )}

      {/* Open Chat Drawer */}
      {isOpen && (
        <section
          aria-label="مساعد ساعدني الذكي"
          className="w-[calc(100vw-2rem)] sm:w-[420px] h-[540px] max-h-[calc(100dvh-6.5rem)] lg:max-h-[calc(100dvh-3rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="px-4 py-3.5 bg-slate-900 dark:bg-slate-950 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <Bot className="w-4 h-4 text-teal-300 shrink-0" />
              <div className="truncate">
                <div className="text-sm font-bold truncate flex items-center gap-1.5">
                  <span className="truncate">بوت ساعدني</span>
                  <span className="text-[11px] font-mono-num font-normal text-slate-300 shrink-0">
                    {quota.remaining}/{quota.limit}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 truncate">
                  اسأل عن أي موضوع أو اكتب مهاراتك ليرشدك للطريق الأنسب
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onNavigateTab("assistant");
                }}
                title="فتح الصفحة الكاملة للبوت"
                aria-label="فتح الصفحة الكاملة للبوت"
                className="p-1.5 text-slate-300 hover:text-white rounded-md cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title="محادثة جديدة"
                  aria-label="محادثة جديدة"
                  className="p-1.5 text-slate-300 hover:text-white rounded-md cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="إغلاق"
                aria-label="إغلاق البوت"
                className="p-1.5 text-slate-300 hover:text-white rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Site Navigation Bar */}
          <div className="px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-[11px] shrink-0">
            <span className="text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
              انتقال سريع:
            </span>
            {[
              { id: "dashboard" as SiteTab, label: "لوحة التحكم" },
              { id: "training" as SiteTab, label: "منطقة التدريب" },
              { id: "studios" as SiteTab, label: "الاستوديوهات" },
              { id: "community" as SiteTab, label: "الفرص والمجتمع" },
              { id: "directory" as SiteTab, label: "دليل المواقع" },
              { id: "skills" as SiteTab, label: "المهارات" },
              { id: "new" as SiteTab, label: "حاسبة الهدف" },
              { id: "ledger" as SiteTab, label: "سجل الأرباح" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigateTab(t.id)}
                className={`px-2 py-1 rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  currentTab === t.id
                    ? "bg-teal-700 text-white font-semibold"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Messages Body */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.length === 0 ? (
              <div className="space-y-4 py-1">
                <div className="p-3.5 bg-teal-50/70 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 rounded-xl text-xs text-teal-950 dark:text-teal-100 leading-relaxed space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-teal-900 dark:text-teal-200">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>مرحباً بك في بوت «ساعدني»!</span>
                  </div>
                  <p>
                    أخبرني بمهاراتك، تخصصك، وقتك المتاح، أو اسألني عن أي منصة أو أداة في الموقع؛ وسأقترح عليك أنسب طريق للربح مع الخطوات العملية.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>جرّب سؤالاً أو مثال مهارات:</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {QUICK_STARTERS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={isSending}
                        onClick={() => void sendQuestion(q)}
                        className="text-start px-3 py-2 text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer leading-snug disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-1 ${
                    msg.role === "user" ? "items-start" : "items-stretch"
                  }`}
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
                    {msg.role === "user" ? "أنت" : "بوت ساعدني"}
                  </div>
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line break-words ${
                      msg.role === "user"
                        ? "bg-slate-900 dark:bg-teal-700 text-white max-w-[90%]"
                        : "bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
                    }`}
                  >
                    {msg.text}
                    {msg.role === "assistant" && (
                      <div className="mt-2 pt-1.5 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.id, msg.text)}
                          className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-teal-700 dark:text-teal-400" />
                              تم النسخ
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              نسخ الرد
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {isSending && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-1">
                <Loader2 className="w-4 h-4 animate-spin text-teal-700 dark:text-teal-400" />
                <span>يبحث البوت عن أنسب طريقة ومنصة لمهاراتك...</span>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mx-3 mb-2 px-3 py-2 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-lg text-xs text-rose-700 dark:text-rose-200 flex items-center justify-between gap-2 shrink-0">
              <span className="min-w-0 break-words">{errorMsg}</span>
              {lastFailedText && (
                <button
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendQuestion(lastFailedText, { skipUserEcho: true })}
                  className="px-2 py-1 bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  إعادة المحاولة
                </button>
              )}
            </div>
          )}

          {detectScamShieldKeywords(input).triggered && (
            <div className="mx-3 mb-2 px-3 py-1.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-lg text-[11px] text-amber-900 dark:text-amber-200 flex items-center gap-1.5 shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>سيُفعَّل «درع الحماية» لتحليل أي علامات احتيال في سؤالك.</span>
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك أو مهاراتك (مثلاً: أجيد Excel وتصميم Canva)..."
              maxLength={1200}
              className="flex-1 min-w-0 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white dark:focus:bg-slate-900"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="إرسال للبوت"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
