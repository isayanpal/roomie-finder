"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";

const traits = ["Non-smoker", "Early bird", "Pet friendly"];

const compatibility = [
  { label: "Budget", value: 92 },
  { label: "Lifestyle", value: 88 },
  { label: "Cleanliness", value: 96 },
];

/**
 * Decorative product preview shown beside the hero copy.
 * Purely illustrative - hidden from assistive tech.
 */
export default function HeroPreview() {
  const reduceMotion = useReducedMotion();

  const float = (distance: number, delay = 0) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: {
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut" as const,
            delay,
          },
        };

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[440px] w-full max-w-[420px] select-none lg:mx-0 lg:ml-auto"
    >
      {/* Glow behind the card stack */}
      <div className="absolute inset-6 rounded-full bg-[#ebd98d]/40 blur-3xl" />

      {/* Main match card */}
      <motion.div
        className="absolute right-0 top-10 w-[86%] rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[0_30px_80px_-30px_rgba(16,14,6,0.25)] backdrop-blur-xl"
        {...float(8)}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ebd060] to-[#d2b53b] text-lg font-bold text-white shadow-md">
            AM
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-[#100e06]">
              Alex M.
            </p>
            <p className="text-sm text-[#100e06]/55">Sample match</p>
          </div>
          <div className="rounded-full bg-[#d2b53b]/15 px-3 py-1.5 text-sm font-bold text-[#bfa32a]">
            94%
          </div>
        </div>

        <div className="mt-6 space-y-3.5">
          {compatibility.map(({ label, value }) => (
            <div key={label}>
              <div className="mb-1.5 flex justify-between text-xs font-medium text-[#100e06]/60">
                <span>{label}</span>
                <span>{value}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#100e06]/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#ebd060] to-[#d2b53b]"
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {traits.map((trait) => (
            <span
              key={trait}
              className="rounded-full border border-[#ebd98d]/60 bg-[#fbf9f1] px-3 py-1 text-xs font-medium text-[#100e06]/70"
            >
              {trait}
            </span>
          ))}
        </div>
      </motion.div>

      {/* New match badge */}
      <motion.div
        className="absolute left-0 top-0 flex items-center gap-2 rounded-2xl border border-white/70 bg-white/85 px-4 py-2.5 shadow-xl backdrop-blur-md"
        {...float(10, 1.5)}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d2b53b]/15">
          <Sparkles className="h-4 w-4 text-[#bfa32a]" />
        </span>
        <span className="text-sm font-semibold text-[#100e06]">New match</span>
      </motion.div>

      {/* Chat bubble */}
      <motion.div
        className="absolute bottom-2 left-0 flex max-w-[72%] items-start gap-3 rounded-2xl rounded-bl-md border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-md"
        {...float(12, 3)}
      >
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ebd060] to-[#d2b53b]">
          <MessageCircle className="h-4 w-4 text-white" />
        </span>
        <div>
          <p className="text-sm leading-snug text-[#100e06]">
            Hey! Still looking for a place?
          </p>
          <div className="mt-2 flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d2b53b]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#d2b53b]/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#d2b53b]/30" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
