"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Plus,
  Search,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export interface GuestItem {
  id: string;
  invitation_id: string;
  name: string;
  phone?: string | null;
  slug?: string | null;
  created_at?: string;
}

interface GuestLinkManagerProps {
  invitationId: string;
  invitationSlug: string;
  groomName: string;
  brideName: string;
}

const DEFAULT_WA_TEMPLATE = `Assalamu'alaikum Wr. Wb.
Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *{nama}* untuk hadir serta memberikan doa restu pada acara pernikahan kami:

*{groom} & {bride}*

Detail waktu, lokasi, dan konfirmasi kehadiran dapat diakses melalui tautan undangan digital berikut:
{link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.
Terima kasih.`;

function toGuestSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  return digits;
}

export function GuestLinkManager({
  invitationId,
  invitationSlug,
  groomName,
  brideName,
}: GuestLinkManagerProps) {
  const [guests, setGuests] = useState<GuestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [singleName, setSingleName] = useState("");
  const [singlePhone, setSinglePhone] = useState("");
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkText, setBulkText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [origin, setOrigin] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [waTemplate, setWaTemplate] = useState(DEFAULT_WA_TEMPLATE);
  const [showTemplateEditor, setShowTemplateEditor] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    let active = true;
    const fetchGuests = async () => {
      setLoading(true);
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("guests")
          .select("id, invitation_id, name, phone, slug, created_at")
          .eq("invitation_id", invitationId)
          .order("created_at", { ascending: false });

        if (active && data) {
          setGuests(data as GuestItem[]);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (invitationId) fetchGuests();
    return () => {
      active = false;
    };
  }, [invitationId]);

  const buildGuestUrl = (guestName: string) => {
    const base = origin || "http://localhost:3000";
    return `${base}/i/${invitationSlug}?to=${encodeURIComponent(guestName)}`;
  };

  const buildWhatsappMessage = (guestName: string) => {
    const link = buildGuestUrl(guestName);
    return waTemplate
      .replace(/\{nama\}/gi, guestName)
      .replace(/\{groom\}/gi, groomName)
      .replace(/\{bride\}/gi, brideName)
      .replace(/\{link\}/gi, link);
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = singleName.trim();
    if (!cleanName) return;

    setSaving(true);
    try {
      const supabase = createClient();
      const { data } = await supabase
        .from("guests")
        .insert({
          invitation_id: invitationId,
          name: cleanName,
          phone: normalizePhone(singlePhone) || null,
          slug: toGuestSlug(cleanName),
        })
        .select("id, invitation_id, name, phone, slug, created_at")
        .single();

      if (data) {
        setGuests((prev) => [data as GuestItem, ...prev]);
        setSingleName("");
        setSinglePhone("");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleAddBulk = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = bulkText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) return;

    setSaving(true);
    try {
      const rows = lines.map((line) => {
        const [rawName, rawPhone] = line.split("|").map((s) => s.trim());
        return {
          invitation_id: invitationId,
          name: rawName,
          phone: rawPhone ? normalizePhone(rawPhone) : null,
          slug: toGuestSlug(rawName),
        };
      });

      const supabase = createClient();
      const { data } = await supabase
        .from("guests")
        .insert(rows)
        .select("id, invitation_id, name, phone, slug, created_at");

      if (data) {
        setGuests((prev) => [...(data as GuestItem[]), ...prev]);
        setBulkText("");
        setBulkMode(false);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteGuest = async (id: string) => {
    const supabase = createClient();
    await supabase.from("guests").delete().eq("id", id);
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  const filteredGuests = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return guests;
    return guests.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        (g.phone && g.phone.toLowerCase().includes(q))
    );
  }, [guests, searchQuery]);

  return (
    <div className="space-y-6 rounded-3xl border border-[#D4AF37]/30 bg-[#0E0B08] p-6 text-[#F5EFE6] shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/20 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Guest Link &amp; WhatsApp Blaster
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold">
            Daftar Tamu Undangan ({guests.length})
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTemplateEditor((v) => !v)}
            className="rounded-full border border-[#D4AF37]/40 bg-[#17120C] px-3.5 py-1.5 text-xs font-medium text-[#F3D88B] transition hover:border-[#D4AF37]"
          >
            {showTemplateEditor ? "Tutup Template WA" : "Edit Template WA"}
          </button>

          <button
            type="button"
            onClick={() => setBulkMode((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#17120C] px-3.5 py-1.5 text-xs font-medium text-[#F3D88B] transition hover:border-[#D4AF37]"
          >
            <Users className="h-3.5 w-3.5" />
            <span>{bulkMode ? "Mode Satuan" : "Tambah Banyak Sekaligus"}</span>
          </button>
        </div>
      </div>

      {/* Editor Template Pesan WhatsApp */}
      {showTemplateEditor && (
        <div className="space-y-2 rounded-2xl border border-[#D4AF37]/30 bg-[#14100B] p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#D4AF37]">
              Format Pesan Pengantar WhatsApp
            </span>
            <span className="text-[11px] text-[#B8AFA2]">
              Variabel otomatis: <code>{"{nama}"}</code>,{" "}
              <code>{"{groom}"}</code>, <code>{"{bride}"}</code>,{" "}
              <code>{"{link}"}</code>
            </span>
          </div>
          <textarea
            rows={7}
            value={waTemplate}
            onChange={(e) => setWaTemplate(e.target.value)}
            className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#0A0908] p-3 text-xs leading-relaxed text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      )}

      {/* Form Input Tamu */}
      {bulkMode ? (
        <form onSubmit={handleAddBulk} className="space-y-3">
          <p className="text-xs text-[#B8AFA2]">
            Masukkan satu nama tamu per baris. Tambahkan pemisah{" "}
            <code className="text-[#D4AF37]">|</code> jika ingin menyertakan
            nomor WA (contoh: <code>Bpk. Hendra &amp; Keluarga | 08123456789</code>).
          </p>
          <textarea
            rows={5}
            required
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={`Budi Santoso\nBpk. Andi & Keluarga | 081234567890\nSiti Rahmawati & Partner`}
            className="w-full rounded-2xl border border-[#D4AF37]/35 bg-[#0A0908] p-3.5 text-xs text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C89F3C] to-[#E5C158] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0908] transition hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            <span>{saving ? "Menyimpan..." : "Generate Semua Link Tamu"}</span>
          </button>
        </form>
      ) : (
        <form
          onSubmit={handleAddSingle}
          className="grid grid-cols-1 gap-3 sm:grid-cols-12"
        >
          <input
            type="text"
            required
            value={singleName}
            onChange={(e) => setSingleName(e.target.value)}
            placeholder="Nama Tamu (misal: Bpk. Budi & Keluarga)"
            className="rounded-xl border border-[#D4AF37]/35 bg-[#0A0908] px-3.5 py-2.5 text-xs text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none sm:col-span-6"
          />
          <input
            type="text"
            value={singlePhone}
            onChange={(e) => setSinglePhone(e.target.value)}
            placeholder="No. WhatsApp (opsional, misal: 0812...)"
            className="rounded-xl border border-[#D4AF37]/35 bg-[#0A0908] px-3.5 py-2.5 text-xs text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none sm:col-span-3"
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C89F3C] to-[#E5C158] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0908] transition hover:brightness-110 sm:col-span-3"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>{saving ? "Menyimpan..." : "Tambah Tamu"}</span>
          </button>
        </form>
      )}

      {/* Search Bar */}
      {guests.length > 0 && (
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#B8AFA2]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama atau nomor WhatsApp tamu..."
            className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0A0908] py-2 pr-3.5 pl-9 text-xs text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      )}

      {/* Tabel / Daftar Link Tamu */}
      {loading ? (
        <p className="py-6 text-center text-xs text-[#B8AFA2]">
          Memuat daftar tamu...
        </p>
      ) : filteredGuests.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-[#D4AF37]/25 py-8 text-center text-xs text-[#B8AFA2]">
          Belum ada tamu terdaftar. Tambahkan nama tamu di atas untuk membuat link
          undangan personal.
        </p>
      ) : (
        <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
          {filteredGuests.map((guest) => {
            const guestUrl = buildGuestUrl(guest.name);
            const waText = buildWhatsappMessage(guest.name);
            const waHref = guest.phone
              ? `https://wa.me/${guest.phone}?text=${encodeURIComponent(waText)}`
              : `https://wa.me/?text=${encodeURIComponent(waText)}`;

            return (
              <div
                key={guest.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#130F0B] p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-display text-sm font-semibold text-[#F5EFE6]">
                      {guest.name}
                    </p>
                    {guest.phone && (
                      <span className="rounded-full bg-[#D4AF37]/15 px-2 py-0.5 font-mono text-[10px] text-[#D4AF37]">
                        +{guest.phone}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate font-mono text-[11px] text-[#B8AFA2]">
                    {guestUrl}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(`link-${guest.id}`, guestUrl)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#0A0908] px-3 py-1.5 text-[11px] font-medium text-[#F5EFE6] transition hover:border-[#D4AF37]"
                  >
                    {copiedKey === `link-${guest.id}` ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Link Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#D4AF37]" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(`msg-${guest.id}`, waText)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#0A0908] px-3 py-1.5 text-[11px] font-medium text-[#F3D88B] transition hover:border-[#D4AF37]"
                  >
                    {copiedKey === `msg-${guest.id}` ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Pesan Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Salin Teks</span>
                      </>
                    )}
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-3 w-3" />
                    <span>Kirim WA</span>
                  </a>

                  <a
                    href={guestUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Buka pratinjau link tamu"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#B8AFA2] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleDeleteGuest(guest.id)}
                    title="Hapus tamu"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-red-500/30 text-red-400 transition hover:bg-red-500/15"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}