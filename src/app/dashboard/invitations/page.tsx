"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { InvitationRecord, ThemeRecord } from "@/types/database";
import { formatIndonesianDate, slugify } from "@/lib/utils";

const DEFAULT_SECTIONS = [
  { section_key: "cover", title: "Opening Cover", subtitle: "The Wedding of", sort_order: 1 },
  { section_key: "hero", title: "Hero Portrait", subtitle: "Save The Date", sort_order: 2 },
  { section_key: "intro", title: "We Are Getting Married", subtitle: "Pembuka", sort_order: 3 },
  { section_key: "couple", title: "The Bride & Groom", subtitle: "Mempelai", sort_order: 4 },
  { section_key: "story", title: "Our Love Story", subtitle: "Kisah Cinta", sort_order: 5 },
  { section_key: "countdown", title: "Save The Date", subtitle: "Hitung Mundur", sort_order: 6 },
  { section_key: "event", title: "Wedding Events", subtitle: "Rangkaian Acara", sort_order: 7 },
  { section_key: "location", title: "Venue & Direction", subtitle: "Lokasi Acara", sort_order: 8 },
  { section_key: "gallery", title: "Captured Moments", subtitle: "Galeri Foto", sort_order: 9 },
  { section_key: "rsvp", title: "RSVP", subtitle: "Konfirmasi Kehadiran", sort_order: 10 },
  { section_key: "wishes", title: "Wedding Wishes", subtitle: "Doa & Ucapan", sort_order: 11 },
  { section_key: "gift", title: "Wedding Gift", subtitle: "Tanda Kasih", sort_order: 12 },
  { section_key: "closing", title: "Thank You", subtitle: "Penutup", sort_order: 13 },
] as const;

export default function MyInvitationsPage() {
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [themes, setThemes] = useState<ThemeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // Create Form State
  const [groomName, setGroomName] = useState("");
  const [brideName, setBrideName] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [weddingDate, setWeddingDate] = useState("2027-05-20T09:00");
  const [selectedThemeId, setSelectedThemeId] = useState("");
  const [creating, setCreating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const [invRes, themeRes] = await Promise.all([
      supabase
        .from("invitations")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("themes")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
    ]);

    setInvitations((invRes.data ?? []) as InvitationRecord[]);
    const loadedThemes = (themeRes.data ?? []) as ThemeRecord[];
    setThemes(loadedThemes);
    if (loadedThemes.length > 0 && !selectedThemeId) {
      setSelectedThemeId(loadedThemes[0].id);
    }
    setLoading(false);
  }, [selectedThemeId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error("Sesi login tidak ditemukan.");

      const finalSlug = slugify(customSlug || `${groomName}-${brideName}`);
      if (!finalSlug) throw new Error("Slug URL tidak valid.");

      const { data: newInv, error: invError } = await supabase
        .from("invitations")
        .insert({
          user_id: user.id,
          theme_id: selectedThemeId || themes[0]?.id,
          slug: finalSlug,
          title: `The Wedding of ${groomName.trim()} & ${brideName.trim()}`,
          groom_name: groomName.trim(),
          groom_full_name: groomName.trim(),
          bride_name: brideName.trim(),
          bride_full_name: brideName.trim(),
          wedding_date: new Date(weddingDate).toISOString(),
          quote_text:
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya.",
          quote_source: "QS. Ar-Rum: 21",
          is_published: true,
        })
        .select()
        .single();

      if (invError) throw invError;

      // Seed 13 sections + default Akad event
      const sectionsPayload = DEFAULT_SECTIONS.map((s) => ({
        invitation_id: newInv.id,
        section_key: s.section_key,
        title: s.title,
        subtitle: s.subtitle,
        sort_order: s.sort_order,
        is_enabled: true,
      }));

      const dateOnly = weddingDate.split("T")[0] || "2027-05-20";

      await Promise.all([
        supabase.from("invitation_sections").insert(sectionsPayload),
        supabase.from("events").insert({
          invitation_id: newInv.id,
          event_type: "akad",
          title: "Akad Nikah & Resepsi",
          event_date: dateOnly,
          start_time: "09:00:00",
          end_time: "13:00:00",
          timezone: "WIB",
          venue_name: "Grand Ballroom Hotel",
          venue_address: "Jl. Jenderal Sudirman No. 1, Jakarta",
          city: "Jakarta",
          sort_order: 1,
        }),
      ]);

      setModalOpen(false);
      setGroomName("");
      setBrideName("");
      setCustomSlug("");
      await loadData();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Gagal membuat undangan baru."
      );
    } finally {
      setCreating(false);
    }
  };

  const togglePublish = async (inv: InvitationRecord) => {
    const supabase = createClient();
    const { error } = await supabase
      .from("invitations")
      .update({ is_published: !inv.is_published })
      .eq("id", inv.id);

    if (!error) {
      setInvitations((prev) =>
        prev.map((item) =>
          item.id === inv.id ? { ...item, is_published: !inv.is_published } : item
        )
      );
    }
  };

  const handleDelete = async (inv: InvitationRecord) => {
    if (!confirm(`Hapus permanen undangan "${inv.title}"?`)) return;
    const supabase = createClient();
    const { error } = await supabase.from("invitations").delete().eq("id", inv.id);
    if (!error) {
      setInvitations((prev) => prev.filter((item) => item.id !== inv.id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Invitation Management
          </p>
          <h1 className="mt-1 font-display text-3xl font-normal text-charcoal sm:text-4xl">
            Daftar Undangan Saya
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory shadow-sm transition hover:opacity-95"
        >
          <Plus className="h-4 w-4 text-gold" />
          <span>Buat Undangan Baru</span>
        </button>
      </div>

      {loading ? (
        <p className="text-xs text-ink-secondary">Memuat daftar undangan...</p>
      ) : invitations.length === 0 ? (
        <div className="rounded-3xl border hairline-gold bg-champagne/40 p-12 text-center">
          <p className="font-display text-2xl text-charcoal">
            Belum Ada Undangan
          </p>
          <p className="mt-1.5 text-xs text-ink-secondary">
            Klik tombol <strong>Buat Undangan Baru</strong> untuk membuat URL undangan unik pertama Anda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {invitations.map((inv) => {
            const themeObj = themes.find((t) => t.id === inv.theme_id);
            return (
              <div
                key={inv.id}
                className="flex flex-col justify-between rounded-3xl border hairline-gold bg-ivory p-6 shadow-editorial"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full border hairline-gold bg-champagne/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-burgundy">
                      {themeObj?.name || "Luxury Editorial"}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                        inv.is_published
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {inv.is_published ? "Published" : "Draft"}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                    {inv.title}
                  </h2>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {formatIndonesianDate(inv.wedding_date)}
                  </p>
                  <p className="mt-2 font-mono text-xs text-burgundy">
                    domain.com/i/{inv.slug}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t hairline-gold pt-4">
                  <Link
                    href={`/editor/${inv.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-medium text-ivory hover:opacity-95"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-gold" />
                    <span>Editor</span>
                  </Link>

                  <Link
                    href={`/i/${inv.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-champagne/50 px-4 py-2 text-xs font-medium text-charcoal hover:bg-champagne"
                  >
                    <span>Buka</span>
                    <ExternalLink className="h-3.5 w-3.5 text-gold" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => togglePublish(inv)}
                    className="inline-flex items-center gap-1.5 rounded-full border hairline-gold px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-charcoal"
                    title="Ubah status publikasi"
                  >
                    {inv.is_published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Unpublish</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Publish</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(inv)}
                    className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                    title="Hapus undangan"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Create Invitation */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border hairline-gold bg-ivory p-7 shadow-2xl">
            <div className="flex items-center justify-between border-b hairline-gold pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
                  New Wedding Project
                </p>
                <h2 className="font-display text-2xl text-charcoal">
                  Buat Undangan Baru
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border hairline-gold text-ink-secondary hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateInvitation} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Nama Panggilan Pria
                  </label>
                  <input
                    type="text"
                    required
                    value={groomName}
                    onChange={(e) => {
                      setGroomName(e.target.value);
                      setCustomSlug(slugify(`${e.target.value}-${brideName}`));
                    }}
                    placeholder="Rizky"
                    className="mt-1.5 w-full rounded-xl border hairline-gold bg-champagne/30 px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Nama Panggilan Wanita
                  </label>
                  <input
                    type="text"
                    required
                    value={brideName}
                    onChange={(e) => {
                      setBrideName(e.target.value);
                      setCustomSlug(slugify(`${groomName}-${e.target.value}`));
                    }}
                    placeholder="Amanda"
                    className="mt-1.5 w-full rounded-xl border hairline-gold bg-champagne/30 px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                  Unique URL Slug
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border hairline-gold bg-champagne/30 px-3.5 py-2.5 text-sm">
                  <span className="text-ink-secondary">/i/</span>
                  <input
                    type="text"
                    required
                    value={customSlug}
                    onChange={(e) => setCustomSlug(slugify(e.target.value))}
                    placeholder="rizky-amanda"
                    className="ml-1 flex-1 bg-transparent font-mono text-burgundy focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Tanggal &amp; Jam Acara
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border hairline-gold bg-champagne/30 px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Pilih Tema Awal
                  </label>
                  <select
                    value={selectedThemeId}
                    onChange={(e) => setSelectedThemeId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border hairline-gold bg-champagne/30 px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                  >
                    {themes.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border hairline-gold px-5 py-2.5 text-xs font-medium text-ink-secondary"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory disabled:opacity-60"
                >
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  <span>{creating ? "Menyimpan..." : "Buat Undangan"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}