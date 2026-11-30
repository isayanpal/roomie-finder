"use client";

import PageHeader from "@/components/layout/page-header";
import PageShell from "@/components/layout/page-shell";
import StateCard from "@/components/layout/state-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/constants/interfaces";
import { createClient } from "@/utils/supabase/client";
import { motion } from "framer-motion";
import { ChevronRight, Clock, Lock, MessageCircle, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

const supabase = createClient();

export default function ChatHistory() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const fetchChats = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setLoggedIn(false);
        setLoading(false);
        return;
      }

      setLoggedIn(true);
      const res = await fetch("/api/chatHistory");
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
      setLoading(false);
    };

    fetchChats();
  }, []);

  if (loading) {
    return (
      <PageShell width="max-w-2xl">
        <StateCard tone="loading" title="Loading conversations..." />
      </PageShell>
    );
  }

  if (!loggedIn) {
    return (
      <PageShell width="max-w-2xl">
        <StateCard
          icon={Lock}
          title="Authentication Required"
          description="You must be logged in to view your chat history."
        >
          <Button asChild variant="gold" size="xl" className="w-full">
            <Link href="/auth">Go to Login</Link>
          </Button>
        </StateCard>
      </PageShell>
    );
  }

  return (
    <PageShell width="max-w-2xl">
      <PageHeader
        backHref="/match"
        eyebrow="Messages"
        title="Chats"
        accent="History"
        description="Your recent conversations and connections"
      />

      {users.length === 0 ? (
        <StateCard
          icon={Users}
          title="No Conversations Yet"
          description="Looks like you haven't started chatting yet. Find your perfect roomie to get started!"
        >
          <Button asChild variant="gold" size="xl" className="w-full">
            <Link href="/match">Find Matches</Link>
          </Button>
        </StateCard>
      ) : (
        <>
          <motion.ul
            className="space-y-3"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.07 } },
            }}
          >
            {users.map((user) => (
              <motion.li
                key={user.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <Link
                  href={`/chat/${user.id}`}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-[#ebd98d]/40 bg-white/70 p-4 shadow-[0_15px_40px_-30px_rgba(16,14,6,0.35)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d2b53b]/60 hover:bg-white hover:shadow-[0_25px_50px_-30px_rgba(210,181,59,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
                >
                  <div className="relative shrink-0 rounded-full bg-gradient-to-tr from-[#d2b53b] to-[#ebd060] p-0.5 shadow-md">
                    <Avatar className="h-14 w-14 border-2 border-white">
                      <AvatarImage
                        src={user.image || undefined}
                        alt={user.name}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-gradient-to-br from-[#d2b53b] to-[#ebd060] text-lg font-bold text-white">
                        {user.name?.[0] || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <h3 className="truncate text-base font-bold text-[#100e06] transition-colors group-hover:text-[#8a7420]">
                        {user.name}
                      </h3>
                      {user.lastMessageTime && (
                        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#d2b53b]/10 px-2.5 py-1 text-xs font-medium text-[#100e06]/50">
                          <Clock className="h-3 w-3" />
                          {user.lastMessageTime}
                        </span>
                      )}
                    </div>

                    {user.lastMessage ? (
                      <p className="truncate text-sm text-[#100e06]/65">
                        {user.lastMessage}
                      </p>
                    ) : (
                      <p className="flex items-center gap-1.5 text-sm font-medium italic text-[#8a7420]">
                        <MessageCircle className="h-3.5 w-3.5" />
                        Start the conversation
                      </p>
                    )}
                  </div>

                  <ChevronRight className="h-5 w-5 shrink-0 text-[#d2b53b]/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#d2b53b]" />
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="py-10 text-center"
          >
            <Button asChild variant="soft" size="xl">
              <Link href="/match">
                <Users className="h-4 w-4" />
                Discover more roommates
              </Link>
            </Button>
          </motion.div>
        </>
      )}
    </PageShell>
  );
}
