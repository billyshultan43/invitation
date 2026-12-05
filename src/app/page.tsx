import Link from "next/link";
import {
  ArrowUpRight,
  CalendarHeart,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";

const curatedCollections = [
  {
    title: "Javanese Royal Noir",
    subtitle: "Kemewahan Nuansa Hitam & Emas",
    description:
      "Perpaduan keanggunan klasik Jawa dengan tata letak editorial modern, detail kaligrafi, dan atmosfer intim yang berwibawa.",
    href: "/i/billy-rahma?to=Tamu+VIP",
    featured: true,
  },
  {
    title: "Editorial Multi-Tema",
    subtitle: "Kurasi Visual Berkelas",
    description:
      "Dirancang agar nyaman dibuka di ponsel maupun layar lebar dengan transisi halus, tipografi tajam, dan musik latar.",
    href: "/i/andika-sarah?to=Tamu+Undangan",
    featured: false,
  },
];

const highlights = [
  {
    icon: Users,
    title: "Personalisasi Nama Tamu",
    description:
      "Setiap tautan undangan dapat menampilkan sapaan nama tamu secara otomatis untuk kesan penyambutan yang lebih hangat.",
  },
  {
    icon: CalendarHeart,
    title: "Detail Acara & RSVP Terpadu",
    description:
      "Informasi akad/pemberkatan, resepsi, lokasi, hingga konfirmasi kehadiran dan ucapan tamu tersusun rapi dalam satu alur.",
  },
  {
    icon: Sparkles,
    title: "Pengalaman Mobile-First",
    description:
      "Dioptimalkan untuk layar ponsel dengan animasi lembut, tata letak seimbang, dan waktu muat yang responsif.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-ivory paper-grain text-charcoal">
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-5 pt-14 pb-16 md:px-10 md:pt-20 md:pb-24">
        <div className="rounded-3xl border hairline-gold bg-champagne/65 px-7 py-12 shadow-editorial md:px-14 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
            Studio Undangan Pernikahan Digital
          </p>

          <p className="mt-5 font-display text-2xl font-semibold tracking-[0.28em] uppercase text-gold md:text-3xl">
  HBLABS
</p>

          <h1 className="mt-2 max-w-2xl font-display text-4xl font-light leading-tight tracking-tight text-charcoal md:text-6xl">
            Undangan Pernikahan Digital yang Elegan &amp; Berkesan
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-secondary md:text-base">
            Hadirkan kabar bahagia Anda dalam balutan desain editorial yang tenang,
            personal, dan berkelas—mudah dibagikan dan nyaman dibuka oleh setiap tamu.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/i/billy-rahma?to=Tamu+VIP"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-md transition hover:opacity-95"
            >
              <span>Lihat Contoh Undangan</span>
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </Link>

            <a
              href="#koleksi"
              className="inline-flex items-center gap-2 rounded-full border hairline-gold bg-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:bg-champagne"
            >
              <MessageCircle className="h-4 w-4 text-burgundy" />
              <span>Jelajahi Koleksi</span>
            </a>
          </div>
        </div>
      </section>

      {/* Koleksi Pilihan */}
      <section
        id="koleksi"
        className="mx-auto max-w-5xl px-5 pb-16 md:px-10 md:pb-20"
      >
        <div className="mb-8 flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-burgundy">
              Koleksi Kurasi
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-charcoal md:text-4xl">
              Pilihan Nuansa Undangan
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-secondary md:text-sm">
            Setiap undangan disesuaikan dengan karakter acara dan cerita pasangan.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {curatedCollections.map((item) => (
            <article
              key={item.title}
              className={`flex flex-col justify-between rounded-3xl border hairline-gold p-7 md:p-9 ${
                item.featured
                  ? "bg-charcoal text-ivory shadow-editorial"
                  : "bg-ivory text-charcoal"
              }`}
            >
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                    item.featured ? "text-gold" : "text-burgundy"
                  }`}
                >
                  {item.subtitle}
                </p>
                <h3 className="mt-2 font-display text-2xl font-light md:text-3xl">
                  {item.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    item.featured ? "text-ivory/80" : "text-ink-secondary"
                  }`}
                >
                  {item.description}
                </p>
              </div>

              <div className="mt-7">
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                    item.featured
                      ? "bg-gold text-charcoal hover:opacity-95"
                      : "border hairline-gold bg-champagne/60 text-charcoal hover:bg-champagne"
                  }`}
                >
                  <span>Buka Pratinjau</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Keunggulan Fitur */}
      <section className="mx-auto max-w-5xl px-5 pb-20 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border hairline-gold bg-ivory p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border hairline-gold bg-champagne/70 text-burgundy">
                  <Icon className="h-4 w-4 text-gold" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-light text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t hairline-gold bg-champagne/40">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-ink-secondary sm:flex-row sm:items-center md:px-10">
          <div>
            <span className="font-script text-xl text-gold">HBLABS</span>
            <span className="mx-2 text-charcoal/30">•</span>
            <span>Digital Wedding Invitation Platform</span>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/i/billy-rahma?to=Tamu+VIP"
              className="transition hover:text-charcoal"
            >
              Demo Undangan
            </Link>
            <Link
              href="/dashboard"
              className="text-ink-secondary/70 transition hover:text-charcoal"
            >
              Pengelola
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}