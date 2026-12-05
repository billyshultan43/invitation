"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { GuestRecord, InvitationRecord } from "@/types/database";
import { slugify } from "@/lib/utils";

export default function GuestManagementPage() {
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [selectedInvId, setSelectedInvId] = useState<string>("");
  const [guests, setGuests] = useState<GuestRecord[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Umum");
  const [maxPax, setMaxPax] = useState(2);
  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const loadInvitations = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("invitations")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      const list = (data ?? []) as InvitationRecord[];
      setInvitations(list);
      if (list.length > 0) {
        setSelectedInvId(list[0].id);
      }
    };

    loadInvitations();
  }, []);

  const loadGuests = useCallback(async () => {
    if (!selectedInvId) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("guests")
      .select("*")
      .eq("invitation_id", selectedInvId)
      .order("created_at", { ascending: false });

    setGuests((data ?? []) as GuestRecord[]);
  }, [selectedInvId]);

  useEffect(() => {
    loadGuests();
  }, [loadGuests]);

  const activeInvitation = invitations.find((i) => i.id === selectedInvId);

  const buildGuestUrl = (guest: GuestRecord) => {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "http://localhost:3000";
    return `${origin}/i/${activeInvitation?.slug || ""}?to=${guest.slug_code}`;
  };

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvId || !name.trim()) return;
    setSaving(true);

    const supabase = createClient();
    const baseCode = slugify(name);
    const uniqueSuffix = Math.floor(100 + Math.random() * 900);
    const slugCode = `${baseCode}-${uniqueSuffix}`;

    const { error } = await supabase.from("guests").insert({
      invitation_id: selectedInvId,
      name: name.trim(),
      slug_code: slugCode,
      phone: phone.trim() || null,
      category,
      max_pax: maxPax,
    });

    if (!error) {
      setName("");
      setPhone("");
      await loadGuests();
    }
    setSaving(false);
  };

  const handleCopyLink = async (guest: GuestRecord) => {
    const url = buildGuestUrl(guest);
    await navigator.clipboard.writeText(url);
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShareWhatsApp = async (guest: GuestRecord) => {
    if (!activeInvitation) return;
    const url = buildGuestUrl(guest);
    const text = `Kepada Yth. *${guest.name}*\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:\n\n*${activeInvitation.groom_name} & ${activeInvitation.bride_name}*\n\nInfo lengkap & konfirmasi kehadiran:\n${url}\n\nMerupakan suatu kehormatan bagi kami apabila Anda berkenan hadir. Terima kasih.`;

    const cleanPhone = (guest.phone || "").replace(/[^\d]/g, "");
    const formattedPhone = cleanPhone.startsWith("0")
      ? `62${cleanPhone.slice(1)}`
      : cleanPhone;

    const waUrl = formattedPhone
      ? `https://wa.me/${formattedPhone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;

    window.open(waUrl, "_blank");

    const supabase = createClient();
    await supabase
      .from("guests")
      .update({ wa_sent: true })
      .eq("id", guest.id);
    setGuests((prev) =>
      prev.map((g) => (g.id === guest.id ? { ...g, wa_sent: true } : g))
    );
  };

  const handleDeleteGuest = async (id: string) => {
    const supabase = createClient();
    await supabase.from("guests").delete().eq("id", id);
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Personalized Invitations
          </p>
          <h1 className="mt-1 font-display text-3xl font-normal text-charcoal sm:text-4xl">
            Guest Management
          </h1>
        </div>

        {invitations.length > 0 && (
          <div className="w-full sm:w-64">
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
              Pilih Undangan
            </label>
            <select
              value={selectedInvId}
              onChange={(e) => setSelectedInvId(e.target.value)}
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3.5 py-2.5 text-xs font-medium text-charcoal"
            >
              {invitations.map((inv) => (
                <option key={inv.id} value={inv.id}>
                  {inv.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {invitations.length === 0 ? (
        <div className="rounded-3xl border hairline-gold bg-champagne/40 p-10 text-center text-xs text-ink-secondary">
          Buat undangan terlebih dahulu di menu <strong>My Invitations</strong> sebelum menambahkan tamu.
        </div>
      ) : (
        <>
          {/* Form Tambah Tamu */}
          <form
            onSubmit={handleAddGuest}
            className="grid grid-cols-1 gap-3 rounded-3xl border hairline-gold bg-champagne/45 p-6 sm:grid-cols-12"
          >
            <div className="sm:col-span-4">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                Nama Tamu
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Bapak Dimas & Keluarga"
                className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3.5 py-2.5 text-xs text-charcoal focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                No. WhatsApp
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812xxxxxxxx"
                className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3.5 py-2.5 text-xs text-charcoal focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2.5 text-xs text-charcoal"
              >
                <option value="Umum">Umum</option>
                <option value="VIP">VIP</option>
                <option value="Keluarga">Keluarga</option>
                <option value="Rekan Kerja">Rekan Kerja</option>
              </select>
            </div>

            <div className="sm:col-span-1">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                Pax
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={maxPax}
                onChange={(e) => setMaxPax(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-2.5 py-2.5 text-xs text-charcoal"
              />
            </div>

            <div className="flex items-end sm:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-burgundy px-4 py-2.5 text-xs font-semibold text-ivory hover:opacity-95 disabled:opacity-60"
              >
                <Plus className="h-3.5 w-3.5 text-gold" />
                <span>Tambah</span>
              </button>
            </div>
          </form>

          {/* Tabel Daftar Tamu */}
          <div className="overflow-hidden rounded-3xl border hairline-gold bg-ivory shadow-editorial">
            <div className="flex items-center justify-between border-b hairline-gold px-6 py-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal">
                <Users className="h-4 w-4 text-gold" />
                <span>Total {guests.length} Tamu Terdaftar</span>
              </div>
            </div>

            {guests.length === 0 ? (
              <p className="p-8 text-center text-xs text-ink-secondary">
                Belum ada tamu pada undangan ini. Tambahkan tamu di formulir atas.
              </p>
            ) : (
              <div className="divide-y divide-gold/20">
                {guests.map((guest) => (
                  <div
                    key={guest.id}
                    className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm text-charcoal">
                          {guest.name}
                        </p>
                        <span className="rounded-full bg-champagne px-2.5 py-0.5 text-[10px] font-medium text-burgundy">
                          {guest.category} • {guest.max_pax} Pax
                        </span>
                        {guest.wa_sent && (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-800">
                            WA Terkirim
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                        ?to={guest.slug_code}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(guest)}
                        className="inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-champagne/50 px-3.5 py-1.5 text-xs font-medium text-charcoal hover:bg-champagne"
                      >
                        {copiedId === guest.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-gold" />
                            <span>Salin Link</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleShareWhatsApp(guest)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-800"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Kirim WA</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteGuest(guest.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                        title="Hapus tamu"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}