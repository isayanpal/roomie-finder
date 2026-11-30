"use client";

import { Button } from "@/components/ui/button";
import { MatchCardProps } from "@/constants/interfaces";
import { motion } from "framer-motion";
import { Briefcase, MapPin, MessageCircle, User } from "lucide-react";
import Link from "next/link";
import type React from "react";

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Circular compatibility gauge shown in the card's top-right corner. */
function MatchGauge({ percent }: { percent: number }) {
  const value = Math.min(100, Math.max(0, percent ?? 0));

  return (
    <div
      className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur"
      role="img"
      aria-label={`${value}% match`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-1 -rotate-90">
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          strokeWidth="4"
          className="stroke-[#100e06]/[0.07]"
        />
        <motion.circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          className="stroke-[#d2b53b]"
          strokeDasharray={CIRCUMFERENCE}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          animate={{
            strokeDashoffset: CIRCUMFERENCE * (1 - value / 100),
          }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        />
      </svg>
      <div className="relative text-center leading-none">
        <span className="block text-[13px] font-bold text-[#100e06]">
          {value}%
        </span>
      </div>
    </div>
  );
}

export const MatchCard: React.FC<MatchCardProps> = ({
  userId,
  userImage,
  userName,
  matchPercent,
  location,
  gender,
  occupation,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group h-full"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#ebd98d]/40 bg-white/70 shadow-[0_20px_60px_-35px_rgba(16,14,6,0.3)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[#d2b53b]/60 hover:shadow-[0_35px_70px_-35px_rgba(210,181,59,0.55)]">
        {/* Cover */}
        <div className="relative h-24 bg-gradient-to-br from-[#ebd98d]/70 via-[#ebd060]/50 to-[#d2b53b]/60">
          <div className="absolute -right-6 -top-10 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
          <div className="absolute right-4 top-4">
            <MatchGauge percent={matchPercent} />
          </div>
        </div>

        {/* Avatar overlapping the cover */}
        <div className="relative -mt-12 px-6">
          <div className="inline-block rounded-full bg-gradient-to-tr from-[#d2b53b] to-[#ebd060] p-1 shadow-lg transition-transform duration-500 group-hover:scale-105">
            <img
              src={userImage || "/placeholder.svg"}
              alt={userName}
              className="h-20 w-20 rounded-full border-[3px] border-white bg-white object-cover"
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-grow flex-col px-6 pb-2 pt-4">
          <h3 className="truncate text-xl font-bold tracking-tight text-[#100e06]">
            {userName}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#100e06]/55">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#bfa32a]" />
            <span className="truncate">{occupation}</span>
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-[#100e06]/70">
            <span className="flex items-center gap-1.5 rounded-full border border-[#ebd98d]/60 bg-[#fbf9f1] px-3 py-1.5">
              <MapPin className="h-3 w-3 text-[#bfa32a]" />
              {location}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-[#ebd98d]/60 bg-[#fbf9f1] px-3 py-1.5 capitalize">
              <User className="h-3 w-3 text-[#bfa32a]" />
              {gender}
            </span>
          </div>
        </div>

        {/* Action */}
        <div className="p-6 pt-4">
          <Button asChild variant="gold" size="xl" className="w-full">
            <Link href={`/chat/${userId}`}>
              <MessageCircle className="h-4 w-4" />
              Connect
            </Link>
          </Button>
        </div>
      </div>
    </motion.article>
  );
};
