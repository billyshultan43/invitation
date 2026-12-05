"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MailOpen,
  Menu,
  MessageSquareHeart,
  Palette,
  Settings,
  Users,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  userEmail: string;
  userName: string;
}

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/invitations", label: "My Invitations", icon: MailOpen },
  { href: "/dashboard/themes", label: "Theme Library", icon: Palette },
  { href: "/dashboard/guests", label: "Guest Management", icon: Users },
  { href: "/dashboard/rsvp-wishes", label: "RSVP & Wishes", icon: MessageSquareHeart },
  { href: "/dashboard/media", label: "Media Library", icon: ImageIcon },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar({ userEmail, userName }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const renderNavLinks = () => (
    <nav className="flex-1 space-y-1.5 px-4 py-6">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-medium tracking-wide transition",
              isActive
                ? "bg-burgundy text-ivory shadow-sm"
                : "text-ink-secondary hover:bg-champagne/70 hover:text-charcoal"
            )}
          >
            <Icon
              className={cn(
                "h-4 w-4 shrink-0",
                isActive ? "text-gold" : "text-gold/80"
              )}
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile Header Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b hairline-gold bg-ivory/95 px-5 py-3.5 backdrop-blur-md lg:hidden">
        <div>
          <p className="font-script text-2xl leading-none text-gold">Maison Élan</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
            Admin Studio
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border hairline-gold bg-champagne/50 text-charcoal"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-charcoal/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="flex h-full w-72 flex-col border-r hairline-gold bg-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b hairline-gold px-6 py-6">
              <p className="font-script text-3xl text-gold">Maison Élan</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-burgundy">
                Wedding Platform
              </p>
            </div>
            {renderNavLinks()}
            <div className="border-t hairline-gold p-4 space-y-2">
              <div className="rounded-xl bg-champagne/60 px-3.5 py-2.5">
                <p className="truncate text-xs font-semibold text-charcoal">{userName}</p>
                <p className="truncate text-[11px] text-ink-secondary">{userEmail}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-xl border hairline-gold px-4 py-2.5 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-ivory"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Keluar</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:shrink-0 lg:flex-col lg:border-r hairline-gold lg:bg-ivory/90">
        <div className="border-b hairline-gold px-7 py-7">
          <p className="font-script text-3xl text-gold">Maison Élan</p>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-burgundy">
            Editorial Studio
          </p>
        </div>

        {renderNavLinks()}

        <div className="border-t hairline-gold p-5 space-y-3">
          <Link
            href="/i/andika-sarah"
            target="_blank"
            className="flex items-center justify-between rounded-xl border hairline-gold bg-champagne/45 px-3.5 py-2.5 text-xs font-medium text-charcoal transition hover:bg-champagne"
          >
            <span>Lihat Demo Publik</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold" />
          </Link>

          <div className="rounded-2xl border hairline-gold bg-champagne/40 px-4 py-3">
            <p className="truncate text-xs font-semibold text-charcoal">{userName}</p>
            <p className="truncate text-[11px] text-ink-secondary">{userEmail}</p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-full border hairline-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-burgundy transition hover:bg-burgundy hover:text-ivory"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>
    </>
  );
}