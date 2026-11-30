"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#bfa32a]">
        <span className="h-px w-6 bg-[#d2b53b]/60" />
        {eyebrow}
        <span className="h-px w-6 bg-[#d2b53b]/60" />
      </span>
      <h2 className="mb-5 text-4xl font-bold tracking-tight text-[#100e06] md:text-5xl">
        {title}
      </h2>
      <p className="text-base leading-relaxed text-[#100e06]/60 md:text-lg">
        {description}
      </p>
    </motion.div>
  );
}
