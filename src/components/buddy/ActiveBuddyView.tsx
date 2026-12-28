import React, { useEffect, useRef, useState } from "react";
import { MessageSquare, Target } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import {
  markBuddyMessagesRead,
  sendBuddyMessage,
  subscribeBuddyMessages,
  type BuddyPair,
  type BuddyPairMessage,
  type BuddyProgress,
} from "../../services/buddyPairService";
import { BuddyChat } from "./BuddyChat";
import { SharedProgress } from "./SharedProgress";

interface ActiveBuddyViewProps {
  pair: BuddyPair;
  currentUserId: string;
  currentUserName: string;
  liveEarnedAmount: number;
  liveCompletedTasks: number;
  isSyncing: boolean;
  onSyncProgress: (progress: BuddyProgress) => Promise<void>;
  onUpdateStatus: (nextStatus: "completed" | "archived") => Promise<void>;
  onError: (err: Error) => void;
}

export const ActiveBuddyView: React.FC<ActiveBuddyViewProps> = ({
  pair,
  currentUserId,
  currentUserName,
  liveEarnedAmount,
  liveCompletedTasks,
  isSyncing,
  onSyncProgress,
  onUpdateStatus,
  onError,
}) => {
  const { t } = useLanguage();
  const [mobileTab, setMobileTab] = useState<"progress" | "chat">("progress");
  const [messages, setMessages] = useState<BuddyPairMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const markedIdsRef = useRef<Set<string>>(new Set());

  const mySlot: "user1" | "user2" = pair.user1Id === currentUserId ? "user1" : "user2";
  const partnerName = mySlot === "user1" ? pair.user2Name : pair.user1Name;

  useEffect(() => {
    setLoadingMessages(true);
    markedIdsRef.current.clear();
    const unsub = subscribeBuddyMessages(
      pair.id,
      (msgs) => {
        setMessages(msgs);
        setLoadingMessages(false);
      },
      (err) => {
        setLoadingMessages(false);
        onError(err);
      }
    );
    return () => unsub();
  }, [pair.id, onError]);

  const unreadFromPartner = messages.filter(
    (m) => m.senderId !== currentUserId && !m.isRead
  );

  // Mark incoming messages read when visible on desktop OR when mobile chat tab is active
  useEffect(() => {
    if (unreadFromPartner.length === 0) return;
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
    if (!isDesktop && mobileTab !== "chat") return;

    const toMark = unreadFromPartner
      .map((m) => m.id)
      .filter((id) => !markedIdsRef.current.has(id));
    if (toMark.length === 0) return;

    for (const id of toMark) markedIdsRef.current.add(id);
    void markBuddyMessagesRead(pair.id, toMark).catch(() => {
      for (const id of toMark) markedIdsRef.current.delete(id);
    });
  }, [unreadFromPartner, mobileTab, pair.id]);

  const handleSendMessage = async (text: string) => {
    await sendBuddyMessage(pair.id, currentUserId, currentUserName, text);
  };

  return (
    <div className="space-y-4">
      {/* Mobile Tab Switcher */}
      <div className="lg:hidden grid grid-cols-2 gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
        <button
          type="button"
          onClick={() => setMobileTab("progress")}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            mobileTab === "progress"
              ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          {t("التقدم المشترك", "Shared Progress")}
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("chat")}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            mobileTab === "chat"
              ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{t("الدردشة", "Buddy Chat")}</span>
          {unreadFromPartner.length > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-rose-600 text-white font-mono-num">
              {unreadFromPartner.length}
            </span>
          )}
        </button>
      </div>

      {/* Responsive Split Layout: Mobile Tabbed / Desktop Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={`lg:col-span-5 ${mobileTab === "progress" ? "block" : "hidden lg:block"}`}>
          <SharedProgress
            pair={pair}
            mySlot={mySlot}
            liveEarnedAmount={liveEarnedAmount}
            liveCompletedTasks={liveCompletedTasks}
            isSyncing={isSyncing}
            onSyncProgress={onSyncProgress}
            onUpdateStatus={onUpdateStatus}
          />
        </div>

        <div className={`lg:col-span-7 ${mobileTab === "chat" ? "block" : "hidden lg:block"}`}>
          <BuddyChat
            pairId={pair.id}
            pairStatus={pair.status}
            currentUserId={currentUserId}
            partnerName={partnerName}
            messages={messages}
            loadingMessages={loadingMessages}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
};
