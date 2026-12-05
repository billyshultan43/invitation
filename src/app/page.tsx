import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  LayoutDashboard,
  Smartphone,
  Sparkles,
} from "lucide-react";

const palette = [
  { name: "Ivory Canvas", hex: "#FAF7F2", className: "bg-ivory border border-gold/40" },
  { name: "Champagne Silk", hex: "#EFE6D8", className: "bg-champagne border border-gold/40" },
  { name: "Deep Burgundy", hex: "#4A1525", className: "bg-burgundy text-ivory" },
  { name: "Dark Charcoal", hex: "#161618", className: "bg-charcoal text-ivory" },
  { name: "Burnished Gold", hex: "#C5A059", className: "bg-gold text-charcoal" },
];

const stackItems = [
  "Next.js 15 App Router + TypeScript Strict",
  "Tailwind CSS + 5-Theme Dynamic Engine",
  "GSAP 3 + ScrollTrigger + Lenis Smooth Scroll",
  "Supabase PostgreSQL + Auth + Storage Connected",
  "Multi-Tenant Admin Dashboard & Guest Personalization",
];

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-ivory paper-grain px-5 py-12 md:px-10">
      <div className="mx-auto max-w-3xl space-y-10">
        {/* Header Badge */}
        <header className="rounded-3xl border hairline-gold bg-champagne/60 p-8 md:p-10 shadow-editorial">
          <div className="inline-flex items-center gap-2 rounded-full border hairline-gold bg-ivory px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-burgundy">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Phase 7 Admin Dashboard Live
          </div>

          <p className="mt-6 font-script text-3xl text-gold">Maison Élan</p>
          <h1 className="mt-1 font-display text-4xl font-light tracking-tight text-charcoal md:text-5xl">
            Digital Wedding Invitation Platform
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary md:text-base">
            Platform undangan pernikahan digital editorial mewah dengan multi-tema,
            personalisasi tamu real-time, dan dashboard manajemen terpadu.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/i/andika-sarah?to=billy-partner"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-md transition hover:opacity-95"
            >
              <span>Buka Demo Undangan</span>
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full border hairline-gold bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal shadow-xs transition hover:bg-champagne"
            >
              <LayoutDashboard className="h-4 w-4 text-burgundy" />
              <span>Admin Dashboard</span>
            </Link>
          </div>
        </header>

        {/* Color System Verification */}
        <section className="rounded-3xl border hairline-gold bg-ivory p-7 md:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-secondary">
            <Layers className="h-4 w-4 text-gold" />
            Luxury Editorial Color System
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {palette.map((item) => (
              <div key={item.name} className="space-y-2">
                <div className={`h-16 w-full rounded-2xl ${item.className}`} />
                <div>
                  <p className="text-xs font-semibold text-charcoal">{item.name}</p>
                  <p className="font-mono text-[11px] text-ink-secondary">{item.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stack Verification */}
        <section className="rounded-3xl border hairline-gold bg-burgundy p-7 text-ivory md:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
            <Smartphone className="h-4 w-4" />
            Installed Core Stack
          </div>
          <ul className="mt-5 space-y-3">
            {stackItems.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-ivory/90">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}