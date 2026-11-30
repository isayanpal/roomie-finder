"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Loader2 } from "lucide-react";

interface StateCardProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  /** `loading` shows a spinner instead of the icon; `error` uses a red accent. */
  tone?: "default" | "loading" | "error";
  children?: React.ReactNode;
}

const toneStyles = {
  default: {
    ring: "border-[#ebd98d]/40",
    iconWrap: "bg-[#d2b53b]/15 text-[#bfa32a]",
  },
  loading: {
    ring: "border-[#ebd98d]/40",
    iconWrap: "bg-[#d2b53b]/15 text-[#bfa32a]",
  },
  error: {
    ring: "border-red-200/70",
    iconWrap: "bg-red-50 text-red-500",
  },
} as const;

/** Centered glass card used for loading, empty, error and auth-required states. */
export default function StateCard({
  icon: Icon,
  title,
  description,
  tone = "default",
  children,
}: StateCardProps) {
  const styles = toneStyles[tone];

  return (
    <div className="flex min-h-[55vh] items-center justify-center py-10">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        role={tone === "error" ? "alert" : tone === "loading" ? "status" : undefined}
        className={`w-full max-w-md rounded-[2rem] border bg-white/70 p-10 text-center shadow-[0_30px_80px_-40px_rgba(16,14,6,0.3)] backdrop-blur-xl ${styles.ring}`}
      >
        <div
          className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${styles.iconWrap}`}
        >
          {tone === "loading" ? (
            <Loader2 className="h-7 w-7 animate-spin" />
          ) : Icon ? (
            <Icon className="h-7 w-7" />
          ) : null}
        </div>
        <h2 className="mb-2 text-xl font-bold tracking-tight text-[#100e06]">
          {title}
        </h2>
        {description && (
          <p className="mx-auto max-w-xs leading-relaxed text-[#100e06]/60">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </motion.div>
    </div>
  );
}
