"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, Search, Zap } from "lucide-react";
import Link from "next/link";
import HeroPreview from "./hero-preview";

const highlights = ["Smart matching", "Realtime chat", "Preference first"];

interface AnimatedHeroProps {
  ctaHref: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.15, staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AnimatedHero({ ctaHref }: AnimatedHeroProps) {
  return (
    <section className="grid items-center gap-16 pb-24 pt-16 md:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-32">
      <motion.div
        className="text-center lg:text-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ebd98d]/60 bg-white/60 px-4 py-2 shadow-sm backdrop-blur-sm">
            <Search className="h-4 w-4 text-[#d2b53b]" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#bfa32a]">
              Find Your Perfect Roommate
            </span>
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="mt-8 text-6xl font-bold leading-[1.02] tracking-tighter text-[#100e06] sm:text-7xl xl:text-8xl"
        >
          Roomie <br />
          <span className="bg-gradient-to-r from-[#d2b53b] to-[#ebd060] bg-clip-text text-transparent">
            Finder
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-8 max-w-xl text-lg font-light leading-relaxed text-[#100e06]/60 sm:text-xl lg:mx-0"
        >
          Connect with like-minded people and find your ideal living situation
          with ease and confidence.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
        >
          <Button
            asChild
            size="lg"
            className="h-14 rounded-full bg-[#d2b53b] px-9 text-base font-semibold text-white [text-shadow:0_1px_2px_rgba(16,14,6,0.25)] shadow-[0_12px_36px_-10px_rgba(210,181,59,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c4a934] hover:shadow-[0_16px_40px_-10px_rgba(210,181,59,0.8)] active:translate-y-0"
          >
            <Link href={ctaHref}>
              Get Started
              <Zap className="ml-1 !size-5 fill-current" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 rounded-full border-[#100e06]/15 bg-white/50 px-8 text-base font-medium text-[#100e06] shadow-none backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d2b53b]/60 hover:bg-white/80 hover:text-[#100e06] active:translate-y-0"
          >
            <a href="#how-it-works">See how it works</a>
          </Button>
        </motion.div>

        <motion.ul
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start"
        >
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm font-medium text-[#100e06]/65"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#d2b53b]/20">
                <Check className="h-3 w-3 text-[#bfa32a]" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroPreview />
      </motion.div>
    </section>
  );
}
