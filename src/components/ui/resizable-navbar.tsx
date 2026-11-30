"use client";
import { cn } from "@/lib/utils";
import { Home, Menu, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import React, { useState } from "react";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

/** Glass surface shared by the desktop pill and the mobile bar once the page is scrolled. */
const GLASS_SHADOW =
  "0 1px 0 rgba(255, 255, 255, 0.8) inset, 0 10px 40px -12px rgba(16, 14, 6, 0.18)";

export const isActivePath = (pathname: string, link: string) =>
  pathname === link || pathname.startsWith(`${link}/`);

export const Navbar = ({ children, className }: NavbarProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 24);
  });

  return (
    <div className={cn("sticky top-0 z-50 w-full px-4 pt-4", className)}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </div>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      animate={{
        maxWidth: visible ? 960 : 1280,
        y: visible ? 0 : 4,
        boxShadow: visible ? GLASS_SHADOW : "0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ type: "spring", stiffness: 220, damping: 32 }}
      className={cn(
        "relative z-[60] mx-auto hidden h-14 w-full flex-row items-center justify-between rounded-full border border-transparent px-3 transition-[background-color,border-color,backdrop-filter] duration-300 lg:flex",
        visible && "border-[#ebd98d]/40 bg-[#fbf9f1]/75 backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const pathname = usePathname();

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Main"
      className={cn(
        "pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex",
        className,
      )}
    >
      {/* Segmented control: the gold pill slides to the active page */}
      <div
        onMouseLeave={() => setHovered(null)}
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#ebd98d]/50 bg-white/60 p-1 text-sm font-medium shadow-sm backdrop-blur-md"
      >
        {items.map((item, idx) => {
          const active = isActivePath(pathname, item.link);
          return (
            <Link
              key={item.link}
              href={item.link}
              onMouseEnter={() => setHovered(idx)}
              onFocus={() => setHovered(idx)}
              onBlur={() => setHovered(null)}
              onClick={onItemClick}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60",
                active
                  ? "font-semibold text-white [text-shadow:0_1px_2px_rgba(16,14,6,0.25)]"
                  : "text-[#100e06]/65 hover:text-[#100e06]",
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-[#d2b53b] shadow-[0_6px_16px_-6px_rgba(210,181,59,0.9)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {!active && hovered === idx && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 rounded-full bg-[#d2b53b]/15"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      animate={{
        boxShadow: visible ? GLASS_SHADOW : "0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ type: "spring", stiffness: 220, damping: 32 }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between rounded-2xl border border-transparent px-3 py-2 transition-[background-color,border-color,backdrop-filter] duration-300 lg:hidden",
        visible && "border-[#ebd98d]/40 bg-[#fbf9f1]/80 backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex h-10 w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
}: MobileNavMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={cn(
            "absolute inset-x-0 top-full z-50 mt-2 flex w-full flex-col items-stretch gap-1 rounded-2xl border border-[#ebd98d]/40 bg-[#fbf9f1]/95 p-3 shadow-[0_24px_60px_-20px_rgba(16,14,6,0.25)] backdrop-blur-xl",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  const Icon = isOpen ? X : Menu;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className="flex h-10 w-10 items-center justify-center rounded-full text-[#100e06] transition-colors hover:bg-[#d2b53b]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
    >
      <Icon className="h-5 w-5" />
    </button>
  );
};

export const NavbarLogo = () => {
  return (
    <Link
      href="/"
      className="group relative z-20 flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ebd060] to-[#d2b53b] shadow-[0_6px_16px_-6px_rgba(210,181,59,0.9)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <Home className="h-[18px] w-[18px] text-white" />
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-[#100e06]">
        Roomie Finder
      </span>
    </Link>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2b53b]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf9f1] active:translate-y-0 hover:-translate-y-0.5";

  const variantStyles = {
    primary:
      "bg-[#d2b53b] text-white [text-shadow:0_1px_2px_rgba(16,14,6,0.25)] shadow-[0_8px_20px_-8px_rgba(210,181,59,0.9)] hover:bg-[#c4a934]",
    secondary:
      "border border-[#100e06]/10 bg-white/60 text-[#100e06]/80 hover:border-[#d2b53b]/50 hover:bg-white hover:text-[#100e06]",
    dark: "bg-[#100e06] text-white hover:bg-[#2a2a2a]",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
