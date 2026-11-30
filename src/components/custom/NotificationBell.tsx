"use client";
import { Unread } from "@/constants/interfaces";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";

const supabase = createClient();

export default function NotificationBell({
  align = "right",
}: {
  align?: "left" | "right";
}) {
  const [unread, setUnread] = useState<Unread[]>([]);
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<string>("");
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  // fetch unread grouped
  const fetchUnread = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    setUserId(user.id);

    const res = await fetch("/api/unreadMessages");
    if (res.ok) setUnread(await res.json());
  };

  useEffect(() => {
    fetchUnread();

    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "Message" },
        (payload: any) => {
          const msg = payload.new as any;
          if (msg.receiverId === userId) {
            setUnread((prev) => {
              const ex = prev.find((u) => u.senderId === msg.senderId);
              if (ex)
                return prev.map((u) =>
                  u.senderId === msg.senderId ? { ...u, count: u.count + 1 } : u
                );
              return [
                ...prev,
                { senderId: msg.senderId, count: 1, senderName: "..." },
              ];
            });
            toast.success("New message received");
          }
        }
      )
      .subscribe();

    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);

    return () => {
      supabase.removeChannel(channel);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [userId]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={
          unread.length > 0
            ? `Notifications, ${unread.length} unread`
            : "Notifications"
        }
        aria-expanded={open}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#100e06]/10 bg-white/60 text-[#100e06]/80 transition-all duration-200 hover:border-[#d2b53b]/50 hover:bg-white hover:text-[#100e06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
      >
        <Bell className="h-[18px] w-[18px]" />
        {unread.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#100e06] px-1 text-[11px] font-bold leading-none text-white ring-2 ring-[#fbf9f1]">
            {unread.length}
          </span>
        )}
      </button>

      {open && (
        <div
          className={`absolute mt-3 w-72 max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl border border-[#ebd98d]/50 bg-[#fbf9f1]/95 shadow-[0_24px_60px_-20px_rgba(16,14,6,0.3)] backdrop-blur-xl z-50 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#ebd98d]/40 px-4 py-3">
            <span className="text-sm font-semibold text-[#100e06]">
              Notifications
            </span>
            {unread.length > 0 && (
              <span className="rounded-full bg-[#d2b53b]/15 px-2 py-0.5 text-xs font-semibold text-[#8a7420]">
                {unread.length} new
              </span>
            )}
          </div>

          {unread.length === 0 && (
            <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d2b53b]/15">
                <Bell className="h-5 w-5 text-[#bfa32a]" />
              </span>
              <p className="text-sm text-[#100e06]/55">You&apos;re all caught up</p>
            </div>
          )}

          <div className="max-h-72 overflow-y-auto p-1.5">
            {unread.map((u) => {
              const name = u.senderName || u.senderId;
              return (
                <button
                  key={u.senderId}
                  onClick={() => {
                    router.push(`/chat/${u.senderId}`);
                    // you’d then mark read via API or in chat page
                    setUnread(unread.filter((x) => x.senderId !== u.senderId));
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#d2b53b]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ebd060] to-[#d2b53b] text-sm font-bold uppercase text-white">
                    {name.charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-[#100e06]">
                      {name}
                    </span>
                    <span className="block text-xs text-[#100e06]/55">
                      {u.count} new {u.count === 1 ? "message" : "messages"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
