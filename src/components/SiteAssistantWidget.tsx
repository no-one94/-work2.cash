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

import {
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
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(items: ChatItem[]) {
  try {
    localStorage.setItem(BOT_HISTORY_KEY, JSON.stringify(items.slice(-30)));
    window.dispatchEvent(new CustomEvent(BOT_HISTORY_EVENT));
  } catch {
    // ignore
  }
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

  const quota = consumeDailyAiQuota();
  if (!quota.allowed) {
    throw new Error(
      `بلغت الحد اليومي المجاني للاستشارات الذكية (${getDailyAiQuota().limit} طلب يومياً لضمان استمرارية الموقع مجاناً للجميع). يمكنك تصفح «بنك الأفكار والشهادات» و«الاستوديوهات» بلا حدود، وسيُجدد رصيدك غداً.`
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
    return () => window.removeEventListener(BOT_HISTORY_EVENT, sync);
  }, []);

  const updateMessages = (updater: (prev: ChatItem[]) => ChatItem[]) => {
    setMessages((prev) => {
      const next = updater(prev);
      saveHistory(next);
      return next;
    });
  };

  return { messages, updateMessages };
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
  const { messages, updateMessages } = useSyncedBotMessages();
  const [input, setInput] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [dailyHours, setDailyHours] = useState("2 - 3 ساعات يومياً");
  const [englishLevel, setEnglishLevel] = useState("متوسط");
  const [extraSkillNote, setExtraSkillNote] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const sendQuestion = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    const userItem: ChatItem = {
      id: `u_${Date.now()}`,
      role: "user",
      text,
    };

    const prevSnapshot = messages;
    updateMessages((prev) => [...prev, userItem]);
    setInput("");
    setErrorMsg(null);
    setIsSending(true);

    try {
      const reply = await requestAssistantReply(text, prevSnapshot, "assistant", coachContext);
      const botItem: ChatItem = {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: reply,
      };
      updateMessages((prev) => [...prev, botItem]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
    } finally {
      setIsSending(false);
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
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
          <Bot className="w-4 h-4" />
          <span>بوت المساعدة الذكي ومطابق المهارات</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">
          اسأل عن أي موضوع في الموقع أو أدخل مهاراتك لتحصل على مسار الكسب الأنسب
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          يجيب البوت عن استفساراتك حول المنصات الموثوقة، خطط الطلاب، التخصصات المهنية، وطرق التصدير، كما يحلل مهاراتك ويقترح عليك خطة البدء المناسبة.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Right Column: Skill Matcher Form */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-teal-700" />
            <h3 className="text-base font-bold text-slate-900">
              مطابقة سريعة حسب مهاراتك (استشارة فورية)
            </h3>
          </div>

          <form onSubmit={handleMatchSkills} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 block">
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
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="space-y-1 text-xs block">
              <span className="text-slate-700 font-semibold block">
                أضف تفاصيل أو مهارات أخرى (اختياري):
              </span>
              <input
                type="text"
                value={extraSkillNote}
                onChange={(e) => setExtraSkillNote(e.target.value)}
                placeholder="مثلاً: أدرس صيدلة، أو أجيد مونتاج الفيديو، أو عندي هاتف فقط..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-700 font-semibold block">الوقت المتاح يومياً</span>
                <select
                  value={dailyHours}
                  onChange={(e) => setDailyHours(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="1 - 2 ساعة يومياً">1 – 2 ساعة يومياً</option>
                  <option value="2 - 3 ساعات يومياً">2 – 3 ساعات يومياً</option>
                  <option value="4 - 6 ساعات يومياً">4 – 6 ساعات يومياً</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-slate-700 font-semibold block">مستوى الإنجليزية</span>
                <select
                  value={englishLevel}
                  onChange={(e) => setEnglishLevel(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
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
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

          <div className="pt-3 border-t border-slate-100 space-y-2.5">
            <div className="p-3 rounded-lg bg-rose-50/70 border border-rose-200 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                <span>درع الحماية — افحص أي موقع أو عرض مشبوه</span>
              </div>
              <ul className="space-y-1 text-[11px] text-rose-800 leading-relaxed">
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
                className="w-full py-1.5 px-3 bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-50"
              >
                اختبر فحص «درع الحماية» الآن
              </button>
            </div>

            <div className="text-xs font-semibold text-slate-600">انتقل مباشرة إلى الأقسام:</div>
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
                  className="px-2.5 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right/Main Column: Interactive Chat Stream */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl flex flex-col h-[600px] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <MessageSquare className="w-4 h-4 text-teal-700 shrink-0" />
              <span className="text-sm font-bold text-slate-900 truncate">
                المحادثة مع بوت «ساعدني»
              </span>
              <span className="text-[11px] font-mono-num text-slate-500 whitespace-nowrap">
                · متبقي اليوم: {getDailyAiQuota().remaining}/{getDailyAiQuota().limit}
              </span>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  updateMessages(() => []);
                  setErrorMsg(null);
                }}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                مسح المحادثة
              </button>
            )}
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.length === 0 ? (
              <div className="space-y-4 py-2">
                <p className="text-sm text-slate-600 leading-relaxed">
                  اختر مهاراتك من اللوحة المجاورة أو اكتب أي سؤال حول المنصات أو الأدوات أو طرق الربح المناسبة لك وسيرد البوت فوراً:
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500">أمثلة أسئلة جاهزة:</div>
                  <div className="flex flex-col gap-2">
                    {QUICK_STARTERS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={isSending}
                        onClick={() => void sendQuestion(q)}
                        className="text-right px-3.5 py-2.5 text-xs text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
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
                  <div className="text-[11px] text-slate-400 px-1">
                    {msg.role === "user" ? "أنت" : "بوت ساعدني"}
                  </div>
                  <div
                    className={`rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-slate-900 text-white max-w-[90%]"
                        : "bg-slate-50 border border-slate-200 text-slate-800"
                    }`}
                  >
                    {msg.text}
                    {msg.role === "assistant" && (
                      <div className="mt-2 pt-2 border-t border-slate-200 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-teal-700" />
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
              <div className="flex items-center gap-2 text-xs text-slate-500 px-1">
                <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                <span>يبحث البوت في خطط وأدوات الموقع لإعطائك أنسب إجابة...</span>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mx-4 mb-2 px-3 py-2 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 shrink-0">
              {errorMsg}
            </div>
          )}

          {detectScamShieldKeywords(input).triggered && (
            <div className="mx-4 mb-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-900 flex items-center gap-2 shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>تم رصد كلمات مرتبطة بعروض مشبوهة — سيُفعَّل «درع الحماية» لتحليل الأمان عند الإرسال.</span>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك عن الموقع أو اذكر مهاراتك ليرشدك البوت..."
              maxLength={1200}
              className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="إرسال للبوت"
              className="p-2.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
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
  const [isOpen, setIsOpen] = useState(false);
  const { messages, updateMessages } = useSyncedBotMessages();
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isSending]);

  if (currentTab === "assistant") {
    return null;
  }

  const sendQuestion = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    const userItem: ChatItem = {
      id: `u_${Date.now()}`,
      role: "user",
      text,
    };

    const prevSnapshot = messages;
    updateMessages((prev) => [...prev, userItem]);
    setInput("");
    setErrorMsg(null);
    setIsSending(true);

    try {
      const reply = await requestAssistantReply(text, prevSnapshot, currentTab, coachContext);
      const botItem: ChatItem = {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: reply,
      };
      updateMessages((prev) => [...prev, botItem]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
    } finally {
      setIsSending(false);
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
    updateMessages(() => []);
    setErrorMsg(null);
  };

  return (
    <div className="no-print fixed bottom-20 lg:bottom-6 left-4 lg:left-5 z-40">
      {/* Closed Toggle Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] bg-slate-900 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-lg hover:bg-teal-800 transition-colors cursor-pointer"
        >
          <Bot className="w-4 h-4 text-teal-300 shrink-0" />
          <span className="hidden sm:inline">بوت ساعدني (اسأل أو اذكر مهاراتك)</span>
          <span className="sm:hidden">البوت الذكي</span>
        </button>
      )}

      {/* Open Chat Drawer */}
      {isOpen && (
        <section
          aria-label="مساعد ساعدني الذكي"
          className="w-[calc(100vw-2.5rem)] sm:w-[420px] h-[560px] max-h-[calc(100vh-3rem)] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <Bot className="w-4 h-4 text-teal-300 shrink-0" />
              <div className="truncate">
                <div className="text-sm font-bold truncate">بوت ساعدني — مستشار المهارات والموقع</div>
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
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto text-[11px] shrink-0">
            <span className="text-slate-500 whitespace-nowrap shrink-0">انتقال سريع:</span>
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
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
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
                <div className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-xl text-xs text-teal-950 leading-relaxed space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-teal-900">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>مرحباً بك في بوت «ساعدني»!</span>
                  </div>
                  <p>
                    أخبرني بمهاراتك، تخصصك، وقتك المتاح، أو اسألني عن أي منصة أو أداة في الموقع؛ وسأقترح عليك أنسب طريق للربح مع الخطوات العملية.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>جرّب سؤالاً أو مثال مهارات:</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {QUICK_STARTERS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={isSending}
                        onClick={() => void sendQuestion(q)}
                        className="text-right px-3 py-2 text-xs text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer leading-snug"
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
                  <div className="text-[11px] text-slate-400 px-1">
                    {msg.role === "user" ? "أنت" : "بوت ساعدني"}
                  </div>
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-slate-900 text-white max-w-[90%]"
                        : "bg-slate-50 border border-slate-200 text-slate-800"
                    }`}
                  >
                    {msg.text}
                    {msg.role === "assistant" && (
                      <div className="mt-2 pt-1.5 border-t border-slate-200 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-900 cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-teal-700" />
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
              <div className="flex items-center gap-2 text-xs text-slate-500 px-1">
                <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                <span>يبحث البوت عن أنسب طريقة ومنصة لمهاراتك...</span>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mx-3 mb-2 px-3 py-2 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 shrink-0">
              {errorMsg}
            </div>
          )}

          {detectScamShieldKeywords(input).triggered && (
            <div className="mx-3 mb-2 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-900 flex items-center gap-1.5 shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>سيُفعَّل «درع الحماية» لتحليل أي علامات احتيال في سؤالك.</span>
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك أو مهاراتك (مثلاً: أجيد Excel وتصميم Canva)..."
              maxLength={1200}
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="إرسال للبوت"
              className="p-2.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
