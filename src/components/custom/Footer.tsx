import { Github, Home } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#ebd98d]/40 bg-white/40 backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d2b53b]/50 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ebd060] to-[#d2b53b] transition-transform duration-300 group-hover:-rotate-6">
            <Home className="h-4 w-4 text-white" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#100e06]">
            Roomie Finder
          </span>
        </Link>

        <div className="flex items-center gap-2 text-sm text-[#100e06]/60">
          <span>Built by</span>
          <Link
            href="https://github.com/isayanpal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ebd98d]/60 bg-white/70 px-3 py-1.5 font-medium text-[#8a7420] transition-all hover:border-[#d2b53b]/60 hover:bg-white hover:text-[#100e06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
          >
            <Github className="h-4 w-4" />
            @isayanpal
          </Link>
          <span className="hidden sm:inline">- Follow on GitHub</span>
        </div>
      </div>
    </footer>
  );
}
