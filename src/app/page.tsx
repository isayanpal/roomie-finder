"use client";

import AnimatedHero from "@/components/landingpage/animated-hero";
import FeatureCard from "@/components/landingpage/feature-card";
import HowItWorks from "@/components/landingpage/how-it-works";
import SectionHeading from "@/components/landingpage/section-heading";
import { Button } from "@/components/ui/button";
import { features } from "@/constants/constants";
import { createClient } from "@/utils/supabase/client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [loggedInUser, setLoggedInUser] = useState<any | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setLoggedInUser(user);
    };
    getUser();
  }, []);

  const ctaHref = loggedInUser ? "/preferences" : "/auth";

  return (
    // -mt/pt 72px = sticky navbar height (pt-4 + h-14), so the background runs behind it
    <div className="relative left-[calc(-50vw+50%)] -mt-[72px] min-h-screen w-screen overflow-hidden pt-[72px] text-[#100e06]">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#100e06_1px,transparent_1px),linear-gradient(to_bottom,#100e06_1px,transparent_1px)] bg-[size:56px_56px] opacity-[0.035] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
        <div className="animate-blob absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#ebd98d] opacity-30 mix-blend-multiply blur-3xl motion-reduce:animate-none" />
        <div className="animate-blob animation-delay-2000 absolute -right-4 top-0 h-96 w-96 rounded-full bg-[#d2b53b] opacity-20 mix-blend-multiply blur-3xl motion-reduce:animate-none" />
        <div className="animate-blob animation-delay-4000 absolute -bottom-32 left-20 h-96 w-96 rounded-full bg-[#ebd060] opacity-20 mix-blend-multiply blur-3xl motion-reduce:animate-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <AnimatedHero ctaHref={ctaHref} />

        {/* Features */}
        <section className="py-20 md:py-28">
          <SectionHeading
            eyebrow="Features"
            title="Why Choose Roomie Finder?"
            description="We've reimagined the roommate hunting experience to be safe, simple, and effective."
          />

          <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                index={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="py-10 md:py-16">
          <HowItWorks />
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2.5rem] bg-[#100e06] px-6 py-20 text-center shadow-[0_50px_100px_-40px_rgba(16,14,6,0.6)] md:px-16 md:py-28"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ebd98d_1px,transparent_1px),linear-gradient(to_bottom,#ebd98d_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.06] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
              <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#d2b53b]/30 blur-3xl" />
              <div className="absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-[#ebd060]/20 blur-3xl" />
            </div>

            <div className="relative">
              <h2 className="mb-6 text-4xl font-bold leading-[1.05] tracking-tighter text-white sm:text-5xl md:text-6xl">
                Ready to find your <br />
                <span className="bg-gradient-to-r from-[#ebd060] to-[#d2b53b] bg-clip-text text-transparent">
                  perfect match?
                </span>
              </h2>
              <p className="mx-auto mb-10 max-w-xl text-lg font-light leading-relaxed text-white/65 md:text-xl">
                Join thousands of happy users who found their ideal living
                situation through Roomie Finder.
              </p>
              <Button
                asChild
                size="lg"
                className="group h-14 rounded-full bg-[#d2b53b] px-10 text-base font-semibold text-white [text-shadow:0_1px_2px_rgba(16,14,6,0.25)] shadow-[0_12px_40px_-10px_rgba(210,181,59,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ebd060] active:translate-y-0"
              >
                <Link href={ctaHref}>
                  Get Started Now
                  <ArrowRight className="ml-1 !size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
