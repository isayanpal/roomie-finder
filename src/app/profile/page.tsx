"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import PageHeader from "@/components/layout/page-header";
import PageShell from "@/components/layout/page-shell";
import StateCard from "@/components/layout/state-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProfileData } from "@/constants/interfaces";
import { motion } from "framer-motion";
import {
  Briefcase,
  Cigarette,
  Home,
  MapPin,
  Moon,
  Settings,
  User,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch("/api/profile");
      if (!res.ok) {
        console.error("Failed to fetch profile");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setProfile(data);
      setLoading(false);
    };

    fetchProfile();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 },
    },
  };

  if (loading) {
    return (
      <PageShell width="max-w-5xl">
        <div
          role="status"
          aria-label="Loading profile"
          className="grid gap-8 lg:grid-cols-12"
        >
          <div className="flex flex-col items-center gap-6 rounded-[2rem] border border-[#ebd98d]/40 bg-white/60 p-8 lg:col-span-4">
            <Skeleton className="h-32 w-32 rounded-full" />
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="mt-4 h-12 w-full rounded-full" />
          </div>
          <div className="space-y-6 lg:col-span-8">
            <Skeleton className="h-56 rounded-[2rem]" />
            <div className="grid gap-6 md:grid-cols-2">
              <Skeleton className="h-48 rounded-[2rem]" />
              <Skeleton className="h-48 rounded-[2rem]" />
            </div>
          </div>
        </div>
      </PageShell>
    );
  }

  if (!profile) {
    return (
      <PageShell width="max-w-5xl">
        <StateCard
          tone="error"
          icon={User}
          title="Profile Not Found"
          description="Failed to load profile information."
        >
          <Button asChild variant="dark" size="xl" className="w-full">
            <Link href="/">Go Home</Link>
          </Button>
        </StateCard>
      </PageShell>
    );
  }

  const detailTile =
    "rounded-2xl border border-[#ebd98d]/40 bg-white/70 p-4 transition-colors hover:border-[#d2b53b]/50";

  // Preference row component
  const PrefPill = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: any;
    label: string;
    value: string;
  }) => (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#ebd98d]/40 bg-white/70 p-3 transition-colors hover:border-[#d2b53b]/50">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d2b53b]/15 text-[#8a7420]">
          <Icon className="h-4 w-4" />
        </div>
        <span className="text-sm font-medium text-[#100e06]/70">{label}</span>
      </div>
      <span className="rounded-full bg-[#fbf9f1] px-3 py-1 text-sm font-semibold capitalize text-[#100e06] shadow-sm ring-1 ring-[#ebd98d]/50">
        {value}
      </span>
    </div>
  );

  const SectionHeading = ({
    icon: Icon,
    title,
  }: {
    icon: any;
    title: string;
  }) => (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ebd060] to-[#d2b53b] shadow-[0_8px_20px_-8px_rgba(210,181,59,0.9)]">
        <Icon className="h-5 w-5 text-white" />
      </div>
      <h2 className="text-lg font-bold tracking-tight text-[#100e06]">
        {title}
      </h2>
    </div>
  );

  return (
    <PageShell width="max-w-5xl">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <PageHeader
            backHref="/match"
            backLabel="Back to Feed"
            eyebrow="Profile View"
            title="Your"
            accent="Profile"
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: identity */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-6 lg:col-span-4"
          >
            <div className="group relative overflow-hidden rounded-[2rem] border border-[#ebd98d]/40 bg-white/70 p-8 shadow-[0_30px_80px_-45px_rgba(16,14,6,0.3)] backdrop-blur-xl">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-[#ebd98d]/60 via-[#ebd060]/40 to-[#d2b53b]/40" />

              <div className="relative flex flex-col items-center text-center">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="relative mb-5 mt-4"
                >
                  <Avatar className="h-32 w-32 shadow-xl ring-[6px] ring-white">
                    <AvatarImage
                      src={profile.profileImage || undefined}
                      alt={profile.name || "User"}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-gradient-to-br from-[#d2b53b] to-[#ebd060] text-4xl font-bold text-white">
                      {profile.name?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-white bg-[#d2b53b] shadow-sm"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                  </span>
                </motion.div>

                <h2 className="mb-1 text-2xl font-bold tracking-tight text-[#100e06]">
                  {profile.name}
                </h2>
                <p className="break-all text-sm font-medium text-[#100e06]/55">
                  {profile.email}
                </p>

                <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[#d2b53b]/40 to-transparent" />

                <Button asChild variant="dark" size="xl" className="w-full">
                  <Link href="/preferences">
                    <Settings className="h-4 w-4" />
                    Edit Preferences
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-[#100e06] p-6 shadow-[0_30px_60px_-30px_rgba(16,14,6,0.6)]">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#d2b53b]/30 blur-2xl" />
              <Zap className="absolute -bottom-4 -right-4 h-28 w-28 text-white/[0.06]" />
              <div className="relative">
                <h3 className="mb-1 text-lg font-bold text-white">
                  Looking for Roomie?
                </h3>
                <p className="mb-4 text-sm text-white/65">
                  Your profile is visible to others.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#d2b53b]/20 px-3 py-1 text-xs font-semibold text-[#ebd060]">
                  <span className="h-2 w-2 rounded-full bg-[#d2b53b]" />
                  Active Status
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: details */}
          <motion.div
            variants={itemVariants}
            className="space-y-6 lg:col-span-8"
          >
            <div className="rounded-[2rem] border border-[#ebd98d]/40 bg-white/60 p-6 backdrop-blur-md sm:p-8">
              <SectionHeading icon={User} title="Personal Details" />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className={detailTile}>
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#100e06]/40">
                    Occupation
                  </span>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-[#bfa32a]" />
                    <span className="text-lg font-semibold text-[#100e06]">
                      {profile.occupation}
                    </span>
                  </div>
                </div>
                <div className={detailTile}>
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#100e06]/40">
                    Location
                  </span>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#bfa32a]" />
                    <span className="text-lg font-semibold text-[#100e06]">
                      {profile.location}
                    </span>
                  </div>
                </div>
                <div className={`${detailTile} sm:col-span-2`}>
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#100e06]/40">
                    Gender
                  </span>
                  <span className="text-lg font-semibold capitalize text-[#100e06]">
                    {profile.gender}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] border border-[#ebd98d]/40 bg-white/60 p-6 backdrop-blur-md">
                <SectionHeading icon={Home} title="Living Habits" />
                <div className="space-y-3">
                  <PrefPill
                    icon={Home}
                    label="Cleanliness"
                    value={profile.preferences.cleanliness}
                  />
                  <PrefPill
                    icon={Moon}
                    label="Night Owl"
                    value={profile.preferences.nightOwl}
                  />
                </div>
              </div>

              <div className="rounded-[2rem] border border-[#ebd98d]/40 bg-white/60 p-6 backdrop-blur-md">
                <SectionHeading icon={Cigarette} title="Lifestyle" />
                <div className="space-y-3">
                  <PrefPill
                    icon={Cigarette}
                    label="Smoker"
                    value={profile.preferences.smoker}
                  />
                  {/* Placeholder for future lifestyle props */}
                  <div className="flex items-center justify-center rounded-2xl border border-dashed border-[#100e06]/10 p-4 text-xs text-[#100e06]/40">
                    More preferences coming soon
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </PageShell>
  );
}
