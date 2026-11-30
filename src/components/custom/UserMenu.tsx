"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogOut, User as UserIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface UserMenuProps {
  user: any;
  onProfile: () => void;
  onLogout: () => void;
}

export const getUserDisplay = (user: any) => {
  const meta = user?.user_metadata ?? {};
  const name: string = meta.full_name || meta.name || user?.email || "Account";
  const image: string | undefined = meta.avatar_url || meta.picture;
  return { name, email: user?.email as string | undefined, image };
};

/** Avatar button that opens a small account menu (Profile / Logout). */
export default function UserMenu({ user, onProfile, onLogout }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { name, email, image } = getUserDisplay(user);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const item =
    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60";

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-10 items-center gap-1.5 rounded-full border border-[#100e06]/10 bg-white/60 py-1 pl-1 pr-2.5 transition-all duration-200 hover:border-[#d2b53b]/50 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
      >
        <Avatar className="h-8 w-8">
          <AvatarImage src={image} alt={name} className="object-cover" />
          <AvatarFallback className="bg-gradient-to-br from-[#d2b53b] to-[#ebd060] text-sm font-bold uppercase text-white">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <ChevronDown
          className={`h-4 w-4 text-[#100e06]/50 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 z-50 mt-3 w-64 origin-top-right overflow-hidden rounded-2xl border border-[#ebd98d]/50 bg-[#fbf9f1]/95 shadow-[0_24px_60px_-20px_rgba(16,14,6,0.3)] backdrop-blur-xl"
          >
            <div className="border-b border-[#ebd98d]/40 px-4 py-3">
              <p className="truncate text-sm font-semibold text-[#100e06]">
                {name}
              </p>
              {email && (
                <p className="truncate text-xs text-[#100e06]/55">{email}</p>
              )}
            </div>
            <div className="p-1.5">
              <button
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onProfile();
                }}
                className={`${item} text-[#100e06]/80 hover:bg-[#d2b53b]/10 hover:text-[#100e06]`}
              >
                <UserIcon className="h-4 w-4 text-[#bfa32a]" />
                Profile
              </button>
              <button
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onLogout();
                }}
                className={`${item} text-[#100e06]/80 hover:bg-[#100e06]/[0.05] hover:text-[#100e06]`}
              >
                <LogOut className="h-4 w-4 text-[#100e06]/50" />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
