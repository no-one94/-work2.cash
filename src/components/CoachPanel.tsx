import React, { useEffect, useRef, useState } from "react";
import { Send, Loader2, Copy, Check, X, MessageSquare, ShieldAlert } from "lucide-react";
import type { CoachMessage, StoredStep } from "../types/plan";
import { detectScamShieldKeywords } from "../utils/scamShield";

interface CoachPanelProps {
  messages: CoachMessage[];
  pinnedStep: StoredStep | null;
  onClearPinnedStep: () => void;
  onSendMessage: (question: string) => Promise<void>;
  isSending: boolean;
  errorMessage: string | null;
}

const QUICK_PROMPTS = [
  "وجدت موقعاً يطلب رسوم تفعيل للسحب بعد مشاهدة فيديوهات، هل هو احتيال؟",
  "اكتب لي عرضاً احترافياً أقدمه لعميل الآن",
  "هذا الموقع غير متاح في بلدي، ما البديل السريع؟",
  "كيف أجتاز اختبار التأهيل دون رفض؟",
  "كيف أسحب أرباحي بأقل رسوم ممكنة؟",
];

export const CoachPanel: React.FC<CoachPanelProps> = ({
  messages,
  pinnedStep,
  onClearPinnedStep,
  onSendMessage,
  isSending,
  errorMessage,
}) => {
  const [input, setInput] = useState("");
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput("");
    try {
      await onSendMessage(trimmed);
    } catch {
      setInput(trimmed);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgId(id);
      setTimeout(() => setCopiedMsgId(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <aside className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl flex flex-col h-[620px] overflow-hidden shadow-sm">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <MessageSquare className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
            المرشد الشخصي خطوة بخطوة
          </h3>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
          متاح طوال الـ 3 أيام
        </span>
      </div>

      {/* Pinned Step Context */}
      {pinnedStep && (
        <div className="px-4 py-2.5 bg-teal-50 dark:bg-teal-950/50 border-b border-teal-100 dark:border-teal-800 flex items-center justify-between gap-2 shrink-0">
          <div className="text-xs text-teal-900 dark:text-teal-200 truncate">
            <span className="font-semibold">تستشير حول: </span>
            {pinnedStep.title} ({pinnedStep.platformName})
          </div>
          <button
            type="button"
            onClick={onClearPinnedStep}
            aria-label="إلغاء ربط الخطوة"
            className="text-teal-700 dark:text-teal-300 hover:text-teal-900 dark:hover:text-teal-100 p-1 rounded cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="space-y-4 py-4">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              أنا هنا لأمشي معك خطوة بخطوة. اسألني إذا واجهت صعوبة في التسجيل، أو أردت كتابة وصف خدمة يجذب المشترين، أو أردت بديلاً سريعاً لأي موقع.
            </p>
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                أسئلة سريعة شائعة:
              </div>
              <div className="flex flex-col gap-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={isSending}
                    onClick={() => void onSendMessage(q).catch(() => {})}
                    className="text-start px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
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
                {msg.role === "user" ? "أنت" : "مرشد ساعدني"}
                {msg.stepTitle ? ` · ${msg.stepTitle}` : ""}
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
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 cursor-pointer"
                    >
                      {copiedMsgId === msg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-2">
            <Loader2 className="w-4 h-4 animate-spin text-teal-700 dark:text-teal-400" />
            <span>المرشد يجهز لك الخطوات العملية...</span>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="mx-4 mb-2 px-3 py-2 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-lg text-xs text-rose-700 dark:text-rose-200 shrink-0">
          {errorMessage}
        </div>
      )}

      {detectScamShieldKeywords(input).triggered && (
        <div className="mx-4 mb-2 px-3 py-2 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-lg text-[11px] text-amber-900 dark:text-amber-200 flex items-center gap-2 shrink-0">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>تم تفعيل تنبيه «درع الحماية» لفحص أي مؤشرات احتيال عند الإرسال.</span>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="p-3.5 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب سؤالك أو المشكلة التي واجهتها..."
          maxLength={800}
          className="flex-1 min-w-0 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white dark:focus:bg-slate-900"
        />
        <button
          type="submit"
          disabled={isSending || !input.trim()}
          aria-label="إرسال للمرشد"
          className="min-h-[40px] min-w-[40px] flex items-center justify-center bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </aside>
  );
};
