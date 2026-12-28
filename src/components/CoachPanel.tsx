import React, { useState } from "react";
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput("");
    await onSendMessage(trimmed);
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
    <aside className="bg-white border border-slate-200 rounded-xl flex flex-col h-[620px]">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-teal-700" />
          <h3 className="text-base font-bold text-slate-900">المرشد الشخصي خطوة بخطوة</h3>
        </div>
        <span className="text-xs text-slate-500">متاح طوال الـ 3 أيام</span>
      </div>

      {/* Pinned Step Context */}
      {pinnedStep && (
        <div className="px-4 py-2.5 bg-teal-50 border-b border-teal-100 flex items-center justify-between gap-2">
          <div className="text-xs text-teal-900 truncate">
            <span className="font-semibold">تستشير حول: </span>
            {pinnedStep.title} ({pinnedStep.platformName})
          </div>
          <button
            type="button"
            onClick={onClearPinnedStep}
            aria-label="إلغاء ربط الخطوة"
            className="text-teal-700 hover:text-teal-900 p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="space-y-4 py-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              أنا هنا لأمشي معك خطوة بخطوة. اسألني إذا واجهت صعوبة في التسجيل، أو أردت كتابة وصف خدمة يجذب المشترين، أو أردت بديلاً سريعاً لأي موقع.
            </p>
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500">أسئلة سريعة شائعة:</div>
              <div className="flex flex-col gap-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={isSending}
                    onClick={() => onSendMessage(q)}
                    className="text-right px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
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
                {msg.role === "user" ? "أنت" : "مرشد ساعدني"}
                {msg.stepTitle ? ` · ${msg.stepTitle}` : ""}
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
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      {copiedMsgId === msg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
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
          <div className="flex items-center gap-2 text-xs text-slate-500 px-2">
            <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
            <span>المرشد يجهز لك الخطوات العملية...</span>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="mx-4 mb-2 px-3 py-2 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700">
          {errorMessage}
        </div>
      )}

      {detectScamShieldKeywords(input).triggered && (
        <div className="mx-4 mb-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-900 flex items-center gap-2">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>تم تفعيل تنبيه «درع الحماية» لفحص أي مؤشرات احتيال عند الإرسال.</span>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-3.5 border-t border-slate-200 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب سؤالك أو المشكلة التي واجهتها..."
          maxLength={800}
          className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
        />
        <button
          type="submit"
          disabled={isSending || !input.trim()}
          aria-label="إرسال للمرشد"
          className="p-2.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </aside>
  );
};
