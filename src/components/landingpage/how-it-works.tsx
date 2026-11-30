"use client";

import { steps } from "@/constants/constants";
import { motion } from "framer-motion";
import SectionHeading from "./section-heading";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.1, staggerChildren: 0.18 },
  },
};

const itemVariants = {
  hidden: { y: 28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function HowItWorks() {
  return (
    <div
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden rounded-[2.5rem] border border-[#ebd98d]/40 bg-white/50 px-6 py-16 shadow-[0_40px_100px_-60px_rgba(16,14,6,0.25)] backdrop-blur-sm md:px-12 md:py-24"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#ebd98d]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#d2b53b]/15 blur-3xl" />

      <div className="relative">
        <SectionHeading
          eyebrow="How it works"
          title="Simplicity at its Best"
          description="Three simple steps to finding your ideal living situation. No stress, no hassle."
        />

        <motion.ol
          className="relative mx-auto grid max-w-5xl gap-10 md:grid-cols-3 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Desktop connector, aligned to the centre of the step icons */}
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-8 hidden border-t-2 border-dashed border-[#d2b53b]/40 md:block"
          />

          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              variants={itemVariants}
              className="group relative flex gap-5 text-left md:flex-col md:items-center md:gap-0 md:text-center"
            >
              {/* Mobile connector */}
              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute -bottom-10 left-8 top-16 w-px -translate-x-1/2 border-l-2 border-dashed border-[#d2b53b]/40 md:hidden"
                />
              )}

              <div className="relative z-10 h-16 w-16 shrink-0 md:mb-8">
                <div className="absolute inset-0 rounded-full bg-[#d2b53b]/25 blur-xl transition-all duration-500 group-hover:bg-[#d2b53b]/40 group-hover:blur-2xl" />
                <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-[#ebd98d] bg-[#fbf9f1] shadow-lg transition-transform duration-500 group-hover:scale-110">
                  <step.icon className="h-7 w-7 text-[#bfa32a]" />
                </div>
                <span className="absolute -right-1.5 -top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#d2b53b] text-xs font-bold text-white shadow-md ring-2 ring-[#fbf9f1]">
                  {index + 1}
                </span>
              </div>

              <div>
                <h3 className="mb-2 text-xl font-bold text-[#100e06] transition-colors duration-300 group-hover:text-[#bfa32a] md:mb-3">
                  {step.title}
                </h3>
                <p className="max-w-sm leading-relaxed text-[#100e06]/65">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </div>
  );
}
