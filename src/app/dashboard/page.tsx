import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  MailOpen,
  MessageSquareHeart,
  Plus,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatIndonesianDate } from "@/lib/utils";
import { GuestLinkManager } from "@/components/admin/GuestLinkManager";

export default async function DashboardOverviewPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: invitations } = await supabase
    .from("invitations")
    .select(
      "id, slug, title, groom_name, bride_name, wedding_date, is_published, created_at"
    )
    .eq("user_id", user?.id || "")
    .order("created_at", { ascending: false });

  const myInvitations = invitations ?? [];
  const invitationIds = myInvitations.map((i) => i.id);
  const activeInvitation = myInvitations[0];

  let totalGuests = 0;
  let totalAttendingPax = 0;
  let totalWishes = 0;

  if (invitationIds.length > 0) {
    const [guestsRes, rsvpsRes, wishesRes] = await Promise.all([
      supabase
        .from("guests")
        .select("id", { count: "exact", head: true })
        .in("invitation_id", invitationIds),
      supabase
        .from("rsvps")
        .select("attendance, pax")
        .in("invitation_id", invitationIds),
      supabase
        .from("wishes")
        .select("id", { count: "exact", head: true })
        .in("invitation_id", invitationIds),
    ]);

    totalGuests = guestsRes.count ?? 0;
    totalWishes = wishesRes.count ?? 0;
    totalAttendingPax = (rsvpsRes.data ?? [])
      .filter((r) => r.attendance === "hadir")
      .reduce((acc, item) => acc + (item.pax || 1), 0);
  }

  const stats = [
    {
      label: "Undangan Aktif",
      value: myInvitations.length,
      sub: `${myInvitations.filter((i) => i.is_published).length} Diterbitkan`,
      icon: MailOpen,
    },
    {
      label: "Total Tamu Undangan",
      value: totalGuests,
      sub: "Tamu terdaftar di direktori",
      icon: Users,
    },
    {
      label: "Konfirmasi Hadir (Pax)",
      value: totalAttendingPax,
      sub: "Total tamu terkonfirmasi",
      icon: CheckCircle2,
    },
    {
      label: "Ucapan & Doa Masuk",
      value: totalWishes,
      sub: "Pesan di buku tamu digital",
      icon: MessageSquareHeart,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Studio Overview
          </p>
          <h1 className="mt-1 font-display text-3xl font-normal text-charcoal sm:text-4xl">
            Ringkasan Platform
          </h1>
        </div>
        <Link
          href="/dashboard/invitations"
          className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory shadow-sm transition hover:opacity-95"
        >
          <Plus className="h-4 w-4 text-gold" />
          <span>Buat Undangan Baru</span>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-3xl border hairline-gold bg-champagne/45 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-secondary">
                  {stat.label}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border hairline-gold bg-ivory text-burgundy">
                  <Icon className="h-4 w-4 text-gold" />
                </div>
              </div>
              <p className="mt-4 font-display text-4xl font-semibold text-charcoal">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] text-ink-secondary">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Invitations List */}
      <section className="rounded-3xl border hairline-gold bg-ivory p-6 sm:p-8 shadow-editorial">
        <div className="flex items-center justify-between border-b hairline-gold pb-4">
          <div>
            <h2 className="font-display text-2xl font-normal text-charcoal">
              Undangan Terbaru Anda
            </h2>
            <p className="text-xs text-ink-secondary">
              Kelola konten, foto, dan status publikasi undangan Anda.
            </p>
          </div>
          <Link
            href="/dashboard/invitations"
            className="text-xs font-semibold uppercase tracking-wider text-burgundy hover:underline"
          >
            Lihat Semua
          </Link>
        </div>

        {myInvitations.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-display text-xl text-charcoal">
              Belum ada undangan pada akun Anda
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-ink-secondary">
              Mulai buat undangan pernikahan pertama Anda untuk mengatur pasangan,
              jadwal acara, galeri foto, dan membagikan tautan tamu personal.
            </p>
            <Link
              href="/dashboard/invitations"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-widest text-ivory"
            >
              <Plus className="h-4 w-4 text-gold" />
              <span>Buat Undangan Pertama</span>
            </Link>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-gold/20">
            {myInvitations.slice(0, 5).map((inv) => (
              <div
                key={inv.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-display text-xl font-semibold text-charcoal">
                      {inv.title}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        inv.is_published
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {inv.is_published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">
                    URL:{" "}
                    <span className="font-mono text-burgundy">/i/{inv.slug}</span>{" "}
                    • {formatIndonesianDate(inv.wedding_date)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/i/${inv.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-champagne/60 px-4 py-2 text-xs font-medium text-charcoal hover:bg-champagne"
                  >
                    <span>Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
                  </Link>
                  <Link
                    href={`/editor/${inv.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-medium text-ivory hover:opacity-95"
                  >
                    <span>Buka Editor</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Guest Link Generator & WhatsApp Share */}
      {activeInvitation && (
        <GuestLinkManager
          invitationId={activeInvitation.id}
          invitationSlug={activeInvitation.slug}
          groomName={activeInvitation.groom_name}
          brideName={activeInvitation.bride_name}
        />
      )}
    </div>
  );
}