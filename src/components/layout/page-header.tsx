"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  /** Highlighted (gold gradient) word(s) rendered after the title. */
  accent?: string;
  description?: string;
  eyebrow?: string;
  backHref?: string;
  backLabel?: string;
  /** Optional right-aligned actions (buttons). */
  actions?: React.ReactNode;
  align?: "center" | "left";
}

export default function PageHeader({
  title,
  accent,
  description,
  eyebrow,
  backHref,
  backLabel = "Back",
  actions,
  align = "center",
}: PageHeaderProps) {
  const centered = align === "center";

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-10 md:mb-12"
    >
      {(backHref || actions) && (
        <div className="mb-8 flex items-center justify-between gap-4">
          {backHref ? (
            <Link
              href={backHref}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#100e06]/10 bg-white/60 py-1.5 pl-1.5 pr-4 text-sm font-medium text-[#100e06]/75 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#d2b53b]/50 hover:bg-white hover:text-[#100e06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d2b53b]/15 text-[#8a7420] transition-colors group-hover:bg-[#d2b53b] group-hover:text-white">
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </span>
              {backLabel}
            </Link>
          ) : (
            <span />
          )}
          {actions}
        </div>
      )}

      <div
        className={centered ? "text-center" : "text-center md:text-left"}
      >
        {eyebrow && (
          <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#bfa32a]">
            <span className="h-px w-6 bg-[#d2b53b]/60" />
            {eyebrow}
            <span
              className={`h-px w-6 bg-[#d2b53b]/60 ${centered ? "" : "md:hidden"}`}
            />
          </span>
        )}
        <h1 className="text-4xl font-bold tracking-tight text-[#100e06] md:text-5xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="bg-gradient-to-r from-[#d2b53b] to-[#ebd060] bg-clip-text text-transparent">
                {accent}
              </span>
            </>
          )}
        </h1>
        {description && (
          <p
            className={`mt-4 max-w-xl text-base leading-relaxed text-[#100e06]/60 md:text-lg ${
              centered ? "mx-auto" : "mx-auto md:mx-0"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </motion.header>
  );
}
