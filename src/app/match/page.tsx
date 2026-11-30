"use client";

import { MatchCard } from "@/components/custom/MatchCard";
import { NumberTicker } from "@/components/magicui/number-ticker";
import PageHeader from "@/components/layout/page-header";
import PageShell from "@/components/layout/page-shell";
import StateCard from "@/components/layout/state-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Settings,
  TrendingUp,
  Unplug,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ITEMS_PER_PAGE = 6;

export default function MatchPage() {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalNumberOfUsers, setTotalNumberOfUsers] = useState(0);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          setError("Please log in to see matches. Redirecting to login...");
          setTimeout(() => {
            window.location.href = "/auth";
          }, 2000);
          setLoading(false);
          return;
        }

        const [prefRes, matchesRes] = await Promise.all([
          fetch("/api/preferences"),
          fetch("/api/matches"),
        ]);

        if (!prefRes.ok) {
          throw new Error(
            `Failed to fetch preferences: ${prefRes.status} ${prefRes.statusText}`
          );
        }
        if (!matchesRes.ok) {
          throw new Error(
            `Failed to fetch matches: ${matchesRes.status} ${matchesRes.statusText}`
          );
        }

        const [pref, others] = await Promise.all([
          prefRes.json(),
          matchesRes.json(),
        ]);

        if (!Array.isArray(others)) {
          throw new Error("API /api/matches did not return an array.");
        }
        if (typeof pref.preferences !== "object" || pref.preferences === null) {
          throw new Error(
            "API /api/preferences did not return a valid preferences object."
          );
        }

        const score = (a: any, b: any) => {
          const keys = Object.keys(a);
          if (keys.length === 0) return 0;
          let c = 0;
          keys.forEach((k) => {
            if (a[k] === b[k]) c++;
          });
          return Math.round((c / keys.length) * 100);
        };

        setMatches(
          others.map((o: any) => ({
            ...o,
            matchPercent: score(pref.preferences, o.preferences),
          }))
        );
      } catch (err: any) {
        setError(
          err.message || "An unknown error occurred while fetching matches."
        );
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/users");

        if (!response.ok) {
          throw new Error(
            `Failed to fetch users: ${response.status} ${response.statusText}`
          );
        }

        const users = await response.json();
        const count = users.length;
        setTotalNumberOfUsers(count);
      } catch (error) {
        console.error("Error fetching users:", error);
        toast.error("Error in fetching other users");
      }
    };

    fetchUsers();
  }, []);

  const handleRetry = () => {
    window.location.reload();
  };

  // Pagination Logic
  const totalPages = Math.ceil(matches.length / ITEMS_PER_PAGE);
  const currentMatches = matches.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <PageShell>
      <PageHeader
        backHref="/"
        eyebrow="Matches"
        title="Discover"
        accent="Matches"
        description="Find your perfect roommate harmony"
      />

      <AnimatePresence mode="wait">
        {/* Loading State */}
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-label="Analyzing compatibility scores"
          >
            <div className="mb-8 text-center">
              <h2 className="text-xl font-bold text-[#100e06]">
                Curating Connections
              </h2>
              <p className="mt-1 animate-pulse text-[#100e06]/60">
                Analyzing compatibility scores...
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-[2rem] border border-[#ebd98d]/40 bg-white/60"
                >
                  <Skeleton className="h-24 rounded-none" />
                  <div className="-mt-12 px-6">
                    <Skeleton className="h-[88px] w-[88px] rounded-full border-4 border-white" />
                  </div>
                  <div className="space-y-3 p-6">
                    <Skeleton className="h-6 w-2/3" />
                    <Skeleton className="h-4 w-1/2" />
                    <div className="flex gap-2 pt-2">
                      <Skeleton className="h-7 w-24 rounded-full" />
                      <Skeleton className="h-7 w-20 rounded-full" />
                    </div>
                    <Skeleton className="mt-4 h-12 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Error State */}
        {!loading && error && (
          <motion.div key="error" exit={{ opacity: 0 }}>
            <StateCard
              tone="error"
              icon={Unplug}
              title="Connection Interrupted"
              description={error}
            >
              <Button
                onClick={handleRetry}
                variant="dark"
                size="xl"
                className="w-full"
              >
                <RefreshCw className="h-5 w-5" />
                Try Again
              </Button>
            </StateCard>
          </motion.div>
        )}

        {/* No Matches State */}
        {!loading && !error && matches.length === 0 && (
          <motion.div key="no-matches" exit={{ opacity: 0 }}>
            <StateCard
              icon={Users}
              title="Quiet on this front"
              description="We couldn't find exact matches for your current preferences. Tweaking your criteria often reveals hidden gems!"
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="gold" size="xl" className="flex-1">
                  <Link href="/preferences">
                    <Settings className="h-4 w-4" />
                    Update Preferences
                  </Link>
                </Button>
                <Button
                  variant="soft"
                  size="xl"
                  onClick={handleRetry}
                  className="flex-1"
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
              </div>
            </StateCard>
          </motion.div>
        )}

        {/* Matches Grid & Content */}
        {!loading && !error && matches.length > 0 && (
          <motion.div
            key="content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {/* Stats overview */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              <motion.div
                variants={itemVariants}
                className="group relative overflow-hidden rounded-3xl border border-[#ebd98d]/40 bg-white/60 p-6 shadow-[0_20px_50px_-35px_rgba(16,14,6,0.3)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#d2b53b]/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#d2b53b]/15 text-[#8a7420] transition-colors duration-300 group-hover:bg-[#d2b53b] group-hover:text-white">
                    <Users className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold tracking-tight text-[#100e06]">
                        <NumberTicker value={totalNumberOfUsers} />
                      </span>
                      {totalNumberOfUsers > 0 && (
                        <span className="flex items-center rounded-full bg-[#d2b53b]/15 px-2 py-0.5 text-xs font-bold text-[#8a7420]">
                          <TrendingUp className="mr-1 h-3 w-3" />+
                          {Math.round(totalNumberOfUsers * 0.55)}%
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#100e06]/50">
                      Community Members
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="group relative overflow-hidden rounded-3xl border border-[#ebd98d]/40 bg-white/60 p-6 shadow-[0_20px_50px_-35px_rgba(16,14,6,0.3)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#d2b53b]/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#d2b53b]/15 text-[#8a7420] transition-colors duration-300 group-hover:bg-[#d2b53b] group-hover:text-white">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold tracking-tight text-[#100e06]">
                        <NumberTicker value={matches.length} />
                      </span>
                      <span className="h-2 w-2 animate-pulse rounded-full bg-[#d2b53b] shadow-[0_0_10px_#d2b53b]" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#100e06]/50">
                      Active Matches
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="group relative overflow-hidden rounded-3xl bg-[#100e06] p-6 shadow-[0_30px_60px_-30px_rgba(16,14,6,0.6)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#d2b53b]/30 blur-2xl" />
                <div className="relative flex h-full flex-col justify-between gap-4">
                  <p className="font-semibold leading-snug text-white/90">
                    Refine your criteria for better results
                  </p>
                  <Button asChild variant="gold" className="h-11 w-full rounded-full">
                    <Link href="/preferences">
                      <Settings className="h-4 w-4" />
                      Edit Preferences
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Matches list */}
            <div className="space-y-8">
              <div className="flex items-end justify-between gap-4 border-b border-[#100e06]/[0.07] pb-4">
                <h2 className="text-2xl font-bold tracking-tight text-[#100e06]">
                  Top Picks for You
                </h2>
                <span className="rounded-full bg-[#d2b53b]/15 px-3 py-1 text-xs font-semibold text-[#8a7420]">
                  Showing {currentMatches.length} of {matches.length}
                </span>
              </div>

              <motion.div
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {currentMatches.map((m) => (
                    <motion.div
                      layout
                      key={m.userId}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <MatchCard
                        userId={m.userId}
                        userImage={m.userImage}
                        userName={m.userName}
                        matchPercent={m.matchPercent}
                        location={m.location}
                        gender={m.gender}
                        occupation={m.occupation}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <motion.nav
                  aria-label="Pagination"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 pt-6"
                >
                  <Button
                    variant="soft"
                    size="icon"
                    aria-label="Previous page"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="h-11 w-11 rounded-full disabled:opacity-30"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>

                  <div className="flex items-center gap-1.5 rounded-full border border-[#ebd98d]/40 bg-white/60 p-1.5 shadow-sm backdrop-blur-sm">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          aria-label={`Page ${page}`}
                          aria-current={currentPage === page ? "page" : undefined}
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60 ${
                            currentPage === page
                              ? "bg-[#d2b53b] text-white shadow-md shadow-[#d2b53b]/30"
                              : "text-[#100e06]/60 hover:bg-[#d2b53b]/15 hover:text-[#100e06]"
                          }`}
                        >
                          {page}
                        </button>
                      )
                    )}
                  </div>

                  <Button
                    variant="soft"
                    size="icon"
                    aria-label="Next page"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="h-11 w-11 rounded-full disabled:opacity-30"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </motion.nav>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
