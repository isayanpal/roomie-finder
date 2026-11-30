"use client";

import { FeatureCardProps } from "@/constants/interfaces";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const preferenceChips = ["Budget", "Pets", "Schedule", "Cleanliness"];

/** Small decorative illustration for each feature, keyed by card position. */
function FeatureVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="flex flex-wrap gap-2">
        {preferenceChips.map((chip, i) => (
          <span
            key={chip}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              i % 2 === 0
                ? "border-[#d2b53b]/40 bg-[#d2b53b]/15 text-[#8a7420]"
                : "border-[#100e06]/10 bg-white/70 text-[#100e06]/60"
            }`}
          >
            {chip}
          </span>
        ))}
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex -space-x-3">
          {["from-[#ebd060] to-[#d2b53b]", "from-[#ebd98d] to-[#ebd060]", "from-[#d2b53b] to-[#bfa32a]"].map(
            (gradient, i) => (
              <span
                key={i}
                className={`h-9 w-9 rounded-full border-2 border-[#fbf9f1] bg-gradient-to-br ${gradient}`}
              />
            )
          )}
        </div>
        <div className="flex-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-[#100e06]/[0.06]">
            <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[#ebd060] to-[#d2b53b]" />
          </div>
        </div>
        <span className="text-xs font-bold text-[#bfa32a]">88%</span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm border border-[#100e06]/10 bg-white/80 px-3.5 py-2 text-xs text-[#100e06]/70">
        Hi there!
      </div>
      <div className="ml-auto flex w-fit max-w-[80%] items-center gap-1.5 rounded-2xl rounded-br-sm bg-[#d2b53b] px-3.5 py-2 text-xs font-medium text-white">
        <MessageCircle className="h-3 w-3" />
        Let&apos;s chat
      </div>
    </div>
  );
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: FeatureCardProps) {
  return (
    <motion.div
      className="group h-full"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#ebd98d]/40 bg-white/60 p-8 shadow-[0_1px_0_0_rgba(255,255,255,0.8)_inset,0_20px_50px_-30px_rgba(16,14,6,0.2)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-[#d2b53b]/60 hover:shadow-[0_30px_60px_-30px_rgba(210,181,59,0.45)]">
        {/* Hover glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ebd98d]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#ebd98d]/40" />

        <div className="relative mb-8 flex items-start justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ebd060] to-[#d2b53b] shadow-[0_10px_24px_-8px_rgba(210,181,59,0.8)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
            <Icon className="h-7 w-7 text-white" />
          </div>
          <span className="text-sm font-bold tabular-nums text-[#100e06]/20">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="relative mb-3 text-xl font-bold text-[#100e06]">
          {title}
        </h3>

        <p className="relative mb-8 flex-grow leading-relaxed text-[#100e06]/65">
          {description}
        </p>

        <div
          aria-hidden="true"
          className="relative border-t border-[#100e06]/[0.07] pt-6"
        >
          <FeatureVisual index={index} />
        </div>
      </div>
    </motion.div>
  );
}
