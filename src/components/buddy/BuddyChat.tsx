import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCheck,
  Loader2,
  MessageCircleHeart,
  Send,
  Smile,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { BuddyPairMessage, BuddyPairStatus } from "../../services/buddyPairService";
import { SafetyNotice } from "./SafetyNotice";

interface BuddyChatProps {
  pairId: string;
  pairStatus: BuddyPairStatus;
  currentUserId: string;
  partnerName: string;
  messages: BuddyPairMessage[];
  loadingMessages: boolean;
  onSendMessage: (text: string) => Promise<void>;
}

const ENCOURAGEMENT_EMOJIS = ["👍", "💪", "🚀", "🎉", "🌟", "👏", "🔥", "✅"];

const ICEBREAKERS = [
  { ar: "أهلاً! متحمس نبدأ هدفنا معاً 🚀", en: "Hey! Excited to reach our goal together 🚀" },
  { ar: "ما هي خطوتك الأولى اليوم؟ 💪", en: "What is your main task for today? 💪" },
  { ar: "أنهيت خطوة اليوم، بالتوفيق لك! 🌟", en: "Finished my step today, wishing you luck! 🌟" },
];

export const BuddyChat: React.FC<BuddyChatProps> = ({
  pairId,
  pairStatus,
  currentUserId,
  partnerName,
  messages,
  loadingMessages,
  onSendMessage,
}) => {
  const { t, lang } = useLanguage();
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSend = async (textToSend?: string) => {
    const clean = (textToSend ?? draft).trim();
    if (!clean || sending || pairStatus !== "active") return;
    setSendError(null);
    setSending(true);
    try {
      await onSendMessage(clean);
      if (!textToSend) {
        setDraft("");
      }
      setEmojiOpen(false);
    } catch (err) {
      setSendError(
        err instanceof Error ? err.message : t("تعذر إرسال الرسالة.", "Could not send message.")
      );
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleSend();
  };

  const formatTime = (ms: number) => {
    try {
      return new Date(ms).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  const isActive = pairStatus === "active";

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <MessageCircleHeart className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {t("دردشة التشجيع الخاصة مع", "Private Buddy Chat with")} {partnerName || t("رفيقك", "Your Buddy")}
            </h4>
          </div>
        </div>
        <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
          {isActive ? t("مباشر الآن", "Live Sync") : t("للقراءة فقط", "Read Only")}
        </span>
      </div>

      {/* Messages Feed */}
      <div className="h-[340px] sm:h-[380px] overflow-y-auto p-4 space-y-3 bg-slate-50/60 dark:bg-slate-950/30">
        {loadingMessages ? (
          <div className="h-full flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
            <span>{t("جارٍ تحميل الرسائل...", "Loading messages...")}</span>
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 px-3">
            <div className="space-y-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {t("ابدأ بتشجيع رفيقك الآن!", "Say hello and encourage your buddy!")}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
                {t(
                  "رسالة قصيرة يومياً ترفع نسبة الالتزام والإنجاز. اختر رسالة سريعة أو اكتب رسالتك:",
                  "A short daily check-in keeps both of you moving forward. Pick a quick starter or write yours:"
                )}
              </p>
            </div>
            {isActive && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {ICEBREAKERS.map((chip) => {
                  const text = t(chip.ar, chip.en);
                  return (
                    <button
                      key={chip.ar}
                      type="button"
                      disabled={sending}
                      onClick={() => void handleSend(text)}
                      className="px-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-600 rounded-xl text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      {text}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <>
            {messages.map((msg) => {
              const isMine = msg.senderId === currentUserId;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[82%] ${
                    isMine ? "ms-auto items-end" : "me-auto items-start"
                  }`}
                >
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed break-words ${
                      isMine
                        ? "bg-teal-700 text-white rounded-ee-sm"
                        : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-es-sm"
                    }`}
                  >
                    {!isMine && (
                      <span className="block text-[10px] font-bold text-teal-700 dark:text-teal-400 mb-0.5">
                        {msg.senderName}
                      </span>
                    )}
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  <div className="mt-1 px-1 flex items-center gap-1 text-[10px] text-slate-400 font-mono-num">
                    <span>{formatTime(msg.timestampMs)}</span>
                    {isMine && (
                      msg.isRead ? (
                        <CheckCheck className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Check className="w-3 h-3 text-slate-400" />
                      )
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </>
        )}
      </div>

      {sendError && (
        <div className="px-4 py-2 bg-rose-50 dark:bg-rose-950/60 border-t border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
          {sendError}
        </div>
      )}

      {/* Input Area */}
      <form
        onSubmit={handleSubmit}
        className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative"
      >
        {emojiOpen && (
          <div className="absolute bottom-full mb-2 start-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-2 flex items-center gap-1 z-20">
            {ENCOURAGEMENT_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  setDraft((prev) => `${prev}${emoji}`.slice(0, 1000));
                  setEmojiOpen(false);
                }}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center text-base cursor-pointer"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!isActive}
            onClick={() => setEmojiOpen((v) => !v)}
            aria-label={t("إضافة رمز تشجيعي", "Add encouragement emoji")}
            className="p-2.5 text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400 bg-slate-100 dark:bg-slate-800 rounded-xl disabled:opacity-50 cursor-pointer"
          >
            <Smile className="w-4 h-4" />
          </button>

          <input
            type="text"
            maxLength={1000}
            disabled={!isActive || sending}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={
              isActive
                ? t("اكتب رسالة تشجيع لرفيقك...", "Write an encouraging message...")
                : t("انتهت هذه الشراكة", "This pairing has completed")
            }
            className="flex-1 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600 disabled:opacity-60"
          />

          <button
            type="submit"
            disabled={!isActive || sending || !draft.trim()}
            aria-label={t("إرسال", "Send")}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl disabled:opacity-50 transition-colors cursor-pointer shrink-0"
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span className="hidden sm:inline">{t("إرسال", "Send")}</span>
          </button>
        </div>
      </form>

      <SafetyNotice pairId={pairId} reporterId={currentUserId} />
    </div>
  );
};
