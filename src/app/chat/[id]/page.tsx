"use client";

import type React from "react";

import PageShell from "@/components/layout/page-shell";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Loader2, MessageCircle, Send } from "lucide-react";

const supabase = createClient();

export default function ChatRoom() {
  const { id: otherId } = useParams();
  const [msgs, setMsgs] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [me, setMe] = useState<string>("");
  const [isSending, setIsSending] = useState(false);
  const [otherUser, setOtherUser] = useState<any>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Auth, initial data load, mark-read — runs once per otherId
  useEffect(() => {
    (async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          router.push("/auth");
          return;
        }
        setMe(user.id);

        const [userRes, , msgsRes] = await Promise.all([
          fetch(`/api/user/${otherId}`),
          fetch(`/api/messages`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ markRead: true, otherUserId: otherId }),
          }),
          fetch(`/api/messages?otherUserId=${otherId}`),
        ]);

        if (userRes.ok) setOtherUser(await userRes.json());
        if (msgsRes.ok) setMsgs(await msgsRes.json());
      } catch (error) {
        console.log("Error in chat initialization:", error);
      }
    })();
  }, [otherId]);

  // Realtime subscription — runs once per otherId+me, no msgs dep
  useEffect(() => {
    if (!me) return;

    const channel = supabase
      .channel(`msgs-${otherId}-${me}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "Message" },
        (payload) => {
          const m = payload.new;
          if (
            (m.senderId === me && m.receiverId === otherId) ||
            (m.senderId === otherId && m.receiverId === me)
          ) {
            setMsgs((prev) => {
              if (prev.some((msg) => msg.id === m.id)) return prev;
              return [...prev, m];
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [otherId, me]);

  useEffect(() => {
    const container = bottomRef.current?.parentElement;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [msgs]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const messageContent = input;
    setInput("");
    setIsSending(true);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiverId: otherId,
          content: messageContent,
        }),
      });

      if (res.ok) {
        const newMessage = await res.json();
        // Add immediately — don't rely on realtime firing for sender's own INSERT
        setMsgs((prev) =>
          prev.some((m) => m.id === newMessage.id) ? prev : [...prev, newMessage]
        );
      } else {
        const errorData = await res.json();
        console.error("Failed to send message:", errorData);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <PageShell width="max-w-3xl" className="py-6 md:py-8">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="flex h-[calc(100vh-220px)] min-h-[480px] flex-col overflow-hidden rounded-[2rem] border border-[#ebd98d]/40 bg-white/60 shadow-[0_40px_100px_-50px_rgba(16,14,6,0.35)] backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#ebd98d]/30 bg-white/70 px-4 py-3 sm:px-5">
          <Link
            href="/chat/history"
            className="group inline-flex items-center gap-2 rounded-full py-1 pr-3 text-sm font-medium text-[#100e06]/70 transition-colors hover:text-[#100e06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d2b53b]/15 text-[#8a7420] transition-colors group-hover:bg-[#d2b53b] group-hover:text-white">
              <ArrowLeft className="h-4 w-4" />
            </span>
            <span className="hidden sm:inline">Back to Chats</span>
          </Link>

          {otherUser && (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold leading-tight text-[#100e06]">
                  {otherUser.name}
                </p>
                <p className="text-xs text-[#100e06]/50">Roommate match</p>
              </div>
              <div className="rounded-full bg-gradient-to-tr from-[#d2b53b] to-[#ebd060] p-0.5">
                <Avatar className="h-10 w-10 border-2 border-white">
                  <AvatarImage
                    src={otherUser.image || undefined}
                    alt={otherUser.name}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-gradient-to-br from-[#d2b53b] to-[#ebd060] font-bold text-white">
                    {otherUser.name?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-2 overflow-y-auto bg-[#fbf9f1]/50 p-4 sm:p-6">
          {msgs.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d2b53b]/15 text-[#bfa32a]">
                <MessageCircle className="h-6 w-6" />
              </span>
              <p className="text-sm font-medium text-[#100e06]/55">
                {otherUser
                  ? `Say hi to ${otherUser.name} to start the conversation`
                  : "No messages yet"}
              </p>
            </div>
          )}

          <AnimatePresence initial={false}>
            {msgs.map((m, index) => {
              const mine = m.senderId === me;
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(index * 0.03, 0.4),
                  }}
                  className={`flex ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] whitespace-pre-wrap break-words px-4 py-2.5 text-[15px] leading-relaxed shadow-sm sm:max-w-[70%] ${
                      mine
                        ? "rounded-2xl rounded-br-md bg-[#d2b53b] text-white"
                        : "rounded-2xl rounded-bl-md border border-[#ebd98d]/40 bg-white text-[#100e06]"
                    }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Composer */}
        <form
          onSubmit={send}
          className="flex items-center gap-2 border-t border-[#ebd98d]/30 bg-white/70 p-3 sm:p-4"
        >
          <input
            className="h-12 flex-1 rounded-full border border-[#100e06]/10 bg-white px-5 text-sm text-[#100e06] shadow-sm transition-all placeholder:text-[#100e06]/35 focus:border-[#d2b53b]/60 focus:outline-none focus:ring-4 focus:ring-[#d2b53b]/15 disabled:opacity-60 sm:text-base"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            aria-label="Message"
            disabled={isSending}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            aria-label="Send message"
            disabled={isSending || !input.trim()}
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60 focus-visible:ring-offset-2 ${
              input.trim()
                ? "bg-[#d2b53b] text-white shadow-[0_8px_20px_-8px_rgba(210,181,59,0.9)]"
                : "bg-[#d2b53b]/20 text-[#100e06]/40"
            }`}
          >
            {isSending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </motion.button>
        </form>
      </motion.div>
    </PageShell>
  );
}
