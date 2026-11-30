import AuthForm from "@/components/custom/AuthForm";
import PageShell from "@/components/layout/page-shell";
import { features } from "@/constants/constants";
import { ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function Auth() {
  return (
    <PageShell
      width="max-w-6xl"
      className="flex min-h-[calc(100vh-72px)] items-center py-10"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Brand panel - hidden on small screens to keep the sign-in focused */}
        <div className="hidden lg:block">
          <span className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#bfa32a]">
            <span className="h-px w-6 bg-[#d2b53b]/60" />
            Roomie Finder
          </span>
          <h1 className="mb-6 text-5xl font-bold leading-[1.08] tracking-tight text-[#100e06] xl:text-6xl">
            Find your perfect{" "}
            <span className="bg-gradient-to-r from-[#d2b53b] to-[#ebd060] bg-clip-text text-transparent">
              roomie
            </span>{" "}
            today.
          </h1>
          <p className="mb-10 max-w-md text-lg leading-relaxed text-[#100e06]/65">
            Join our community of verified roommates. Connect, chat, and find a
            place called home with people you trust.
          </p>

          <ul className="space-y-4">
            {features.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ebd060] to-[#d2b53b] shadow-[0_8px_20px_-8px_rgba(210,181,59,0.9)]">
                  <Icon className="h-5 w-5 text-white" />
                </span>
                <span className="font-medium text-[#100e06]/80">{title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Auth card */}
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="group mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#100e06]/60 transition-colors hover:text-[#100e06]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ebd98d]/40 bg-white/70 p-8 shadow-[0_40px_100px_-50px_rgba(16,14,6,0.35)] backdrop-blur-xl sm:p-10">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ebd98d] via-[#d2b53b] to-[#ebd98d]" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ebd98d]/40 blur-3xl" />

            <div className="relative">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ebd060] to-[#d2b53b] shadow-[0_12px_28px_-10px_rgba(210,181,59,0.9)]">
                <Home className="h-7 w-7 text-white" />
              </div>

              <div className="mb-8 text-center">
                <h2 className="mb-2 text-2xl font-bold tracking-tight text-[#100e06]">
                  Welcome Back
                </h2>
                <p className="text-sm text-[#100e06]/60">
                  Sign in to continue your search
                </p>
              </div>

              <AuthForm />

              <div className="mt-8 border-t border-[#100e06]/[0.07] pt-6">
                <p className="text-center text-xs leading-relaxed text-[#100e06]/45">
                  By continuing, you agree to our{" "}
                  <span className="cursor-pointer font-medium underline underline-offset-2 transition-colors hover:text-[#bfa32a]">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="cursor-pointer font-medium underline underline-offset-2 transition-colors hover:text-[#bfa32a]">
                    Privacy Policy
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
