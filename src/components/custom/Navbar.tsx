"use client";

import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
  isActivePath,
} from "@/components/ui/resizable-navbar";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogIn, LogOut, User } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import NotificationBell from "./NotificationBell";
import UserMenu, { getUserDisplay } from "./UserMenu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import toast from "react-hot-toast";

export default function NavbarWithAuth() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  const [user, setUser] = useState<any | null>(null); // Use specific type if available
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = user
    ? [
        { name: "Preferences", link: "/preferences" },
        { name: "Match", link: "/match" },
        { name: "Chat History", link: "/chat/history" },
      ]
    : [];

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();
      if (error) {
        console.error("Error fetching session:", error.message);
      }
      setUser(session?.user || null);
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error during sign out:", error.message);
    } else {
      setUser(null);
      toast.success("Logged Out!");
      router.push("/auth");
    }
  };

  const siginRoute = () => {
    router.push("/auth");
  };

  const profileRoute = () => {
    router.push("/profile");
  };

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={navItems} />
        <div className="relative z-20 flex items-center gap-2">
          {user ? (
            <>
              <NotificationBell />
              <UserMenu
                user={user}
                onProfile={profileRoute}
                onLogout={handleLogout}
              />
            </>
          ) : (
            <NavbarButton onClick={siginRoute}>
              <LogIn className="h-4 w-4" />
              Sign In
            </NavbarButton>
          )}
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.link);
            return (
              <Link
                key={item.link}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] transition-colors ${
                  active
                    ? "bg-[#d2b53b]/15 font-semibold text-[#100e06]"
                    : "font-medium text-[#100e06]/70 hover:bg-[#d2b53b]/10 hover:text-[#100e06]"
                }`}
              >
                {item.name}
                {active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d2b53b]" />
                )}
              </Link>
            );
          })}

          <div
            className={`flex flex-col gap-2 ${
              navItems.length > 0
                ? "mt-2 border-t border-[#ebd98d]/40 pt-3"
                : ""
            }`}
          >
            {user ? (
              <>
                <div className="flex items-center gap-3 rounded-2xl border border-[#ebd98d]/40 bg-white/60 p-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={getUserDisplay(user).image}
                      alt={getUserDisplay(user).name}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-gradient-to-br from-[#d2b53b] to-[#ebd060] font-bold uppercase text-white">
                      {getUserDisplay(user).name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#100e06]">
                      {getUserDisplay(user).name}
                    </p>
                    <p className="truncate text-xs text-[#100e06]/55">
                      {getUserDisplay(user).email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-sm font-medium text-[#100e06]/60">
                    Notifications
                  </span>
                  <NotificationBell align="right" />
                </div>
                <NavbarButton
                  onClick={() => {
                    profileRoute();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full"
                >
                  <User className="h-4 w-4" />
                  Profile
                </NavbarButton>
                <NavbarButton
                  variant="secondary"
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </NavbarButton>
              </>
            ) : (
              <NavbarButton
                onClick={() => {
                  siginRoute();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </NavbarButton>
            )}
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
