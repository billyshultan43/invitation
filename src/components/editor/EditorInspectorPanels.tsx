"use client";

import React, { useState } from "react";
import { Plus, Trash2, Upload } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type {
  EventRecord,
  GiftAccountRecord,
  InvitationMediaRecord,
  InvitationRecord,
  MediaType,
} from "@/types/database";

/* ============================================================================
 * 1. COUPLE & GENERAL CONTENT INSPECTOR
 * ============================================================================ */
interface GeneralInspectorProps {
  invitation: InvitationRecord;
  onChange: (updated: Partial<InvitationRecord>) => void;
}

export function GeneralAndCoupleInspector({
  invitation,
  onChange,
}: GeneralInspectorProps) {
  const localDateTime = invitation.wedding_date
    ? new Date(invitation.wedding_date).toISOString().slice(0, 16)
    : "2027-05-20T09:00";

  return (
    <div className="space-y-5">
      <div className="space-y-3 rounded-2xl border hairline-gold bg-champagne/35 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-burgundy">
          Judul &amp; Tanggal Utama
        </p>

        <div>
          <label className="block text-[11px] font-medium text-ink-secondary">
            Opening Subtitle
          </label>
          <input
            type="text"
            value={invitation.opening_title || ""}
            onChange={(e) => onChange({ opening_title: e.target.value })}
            placeholder="The Wedding of"
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-ink-secondary">
            Judul Undangan
          </label>
          <input
            type="text"
            value={invitation.title}
            onChange={(e) => onChange({ title: e.target.value })}
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-ink-secondary">
            Tanggal &amp; Jam Hitung Mundur
          </label>
          <input
            type="datetime-local"
            value={localDateTime}
            onChange={(e) =>
              onChange({
                wedding_date: e.target.value
                  ? new Date(e.target.value).toISOString()
                  : invitation.wedding_date,
              })
            }
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-ink-secondary">
            URL Musik Latar (MP3 Opsional)
          </label>
          <input
            type="url"
            value={invitation.audio_url || ""}
            onChange={(e) => onChange({ audio_url: e.target.value || null })}
            placeholder="https://.../wedding-song.mp3"
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Mempelai Pria */}
      <div className="space-y-3 rounded-2xl border hairline-gold bg-champagne/35 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-burgundy">
          Profil Mempelai Pria
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] text-ink-secondary">Panggilan</label>
            <input
              type="text"
              value={invitation.groom_name}
              onChange={(e) => onChange({ groom_name: e.target.value })}
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
          <div>
            <label className="block text-[11px] text-ink-secondary">Instagram</label>
            <input
              type="text"
              value={invitation.groom_instagram || ""}
              onChange={(e) => onChange({ groom_instagram: e.target.value })}
              placeholder="@username"
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] text-ink-secondary">Nama Lengkap &amp; Gelar</label>
          <input
            type="text"
            value={invitation.groom_full_name}
            onChange={(e) => onChange({ groom_full_name: e.target.value })}
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>

        <div>
          <label className="block text-[11px] text-ink-secondary">Keterangan Putra</label>
          <input
            type="text"
            value={invitation.groom_child_order || ""}
            onChange={(e) => onChange({ groom_child_order: e.target.value })}
            placeholder="Putra pertama dari"
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] text-ink-secondary">Nama Ayah</label>
            <input
              type="text"
              value={invitation.groom_father || ""}
              onChange={(e) => onChange({ groom_father: e.target.value })}
              placeholder="Bapak ..."
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
          <div>
            <label className="block text-[11px] text-ink-secondary">Nama Ibu</label>
            <input
              type="text"
              value={invitation.groom_mother || ""}
              onChange={(e) => onChange({ groom_mother: e.target.value })}
              placeholder="Ibu ..."
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
        </div>
      </div>

      {/* Mempelai Wanita */}
      <div className="space-y-3 rounded-2xl border hairline-gold bg-champagne/35 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-burgundy">
          Profil Mempelai Wanita
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] text-ink-secondary">Panggilan</label>
            <input
              type="text"
              value={invitation.bride_name}
              onChange={(e) => onChange({ bride_name: e.target.value })}
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
          <div>
            <label className="block text-[11px] text-ink-secondary">Instagram</label>
            <input
              type="text"
              value={invitation.bride_instagram || ""}
              onChange={(e) => onChange({ bride_instagram: e.target.value })}
              placeholder="@username"
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] text-ink-secondary">Nama Lengkap &amp; Gelar</label>
          <input
            type="text"
            value={invitation.bride_full_name}
            onChange={(e) => onChange({ bride_full_name: e.target.value })}
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>

        <div>
          <label className="block text-[11px] text-ink-secondary">Keterangan Putri</label>
          <input
            type="text"
            value={invitation.bride_child_order || ""}
            onChange={(e) => onChange({ bride_child_order: e.target.value })}
            placeholder="Putri kedua dari"
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] text-ink-secondary">Nama Ayah</label>
            <input
              type="text"
              value={invitation.bride_father || ""}
              onChange={(e) => onChange({ bride_father: e.target.value })}
              placeholder="Bapak ..."
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
          <div>
            <label className="block text-[11px] text-ink-secondary">Nama Ibu</label>
            <input
              type="text"
              value={invitation.bride_mother || ""}
              onChange={(e) => onChange({ bride_mother: e.target.value })}
              placeholder="Ibu ..."
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
        </div>
      </div>

      {/* Kutipan & Penutup */}
      <div className="space-y-3 rounded-2xl border hairline-gold bg-champagne/35 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-burgundy">
          Kutipan &amp; Pesan Penutup
        </p>
        <div>
          <label className="block text-[11px] text-ink-secondary">Teks Kutipan / Ayat</label>
          <textarea
            rows={3}
            value={invitation.quote_text || ""}
            onChange={(e) => onChange({ quote_text: e.target.value })}
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>
        <div>
          <label className="block text-[11px] text-ink-secondary">Sumber Kutipan</label>
          <input
            type="text"
            value={invitation.quote_source || ""}
            onChange={(e) => onChange({ quote_source: e.target.value })}
            placeholder="QS. Ar-Rum: 21"
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>
        <div>
          <label className="block text-[11px] text-ink-secondary">Pesan Penutup (Closing)</label>
          <textarea
            rows={3}
            value={invitation.closing_message || ""}
            onChange={(e) => onChange({ closing_message: e.target.value })}
            className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. LOVE STORY INSPECTOR
 * ============================================================================ */
interface StoryInspectorProps {
  stories: { year: string; title: string; description: string }[];
  onChange: (stories: { year: string; title: string; description: string }[]) => void;
}

export function StoryInspector({ stories, onChange }: StoryInspectorProps) {
  const addChapter = () => {
    onChange([
      ...stories,
      {
        year: "2026",
        title: "Babak Baru",
        description: "Tuliskan momen spesial perjalanan cinta kalian di sini.",
      },
    ]);
  };

  const updateChapter = (
    idx: number,
    patch: Partial<{ year: string; title: string; description: string }>
  ) => {
    onChange(stories.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const removeChapter = (idx: number) => {
    onChange(stories.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-burgundy">
          Bab Kisah Cinta ({stories.length})
        </p>
        <button
          type="button"
          onClick={addChapter}
          className="inline-flex items-center gap-1 rounded-full bg-burgundy px-3 py-1.5 text-[11px] font-semibold text-ivory"
        >
          <Plus className="h-3 w-3 text-gold" />
          <span>Tambah Bab</span>
        </button>
      </div>

      {stories.map((st, idx) => (
        <div
          key={idx}
          className="space-y-2.5 rounded-2xl border hairline-gold bg-champagne/35 p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">
              Chapter #{idx + 1}
            </span>
            <button
              type="button"
              onClick={() => removeChapter(idx)}
              className="text-red-600 hover:text-red-800"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              value={st.year}
              onChange={(e) => updateChapter(idx, { year: e.target.value })}
              placeholder="Tahun"
              className="rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
            <input
              type="text"
              value={st.title}
              onChange={(e) => updateChapter(idx, { title: e.target.value })}
              placeholder="Judul Momen"
              className="col-span-2 rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
            />
          </div>
          <textarea
            rows={2}
            value={st.description}
            onChange={(e) => updateChapter(idx, { description: e.target.value })}
            placeholder="Cerita singkat..."
            className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
 * 3. EVENTS & VENUE INSPECTOR
 * ============================================================================ */
interface EventsInspectorProps {
  invitationId: string;
  events: EventRecord[];
  onChange: (events: EventRecord[]) => void;
}

export function EventsInspector({
  invitationId,
  events,
  onChange,
}: EventsInspectorProps) {
  const addEvent = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("events")
      .insert({
        invitation_id: invitationId,
        event_type: events.length === 0 ? "akad" : "resepsi",
        title: events.length === 0 ? "Akad Nikah" : "Resepsi Pernikahan",
        event_date: "2027-05-20",
        start_time: "11:00:00",
        end_time: "14:00:00",
        timezone: "WIB",
        venue_name: "Nama Gedung / Hotel",
        venue_address: "Alamat lengkap lokasi acara",
        city: "Jakarta",
        sort_order: events.length + 1,
      })
      .select()
      .single();

    if (data) {
      onChange([...events, data as EventRecord]);
    }
  };

  const updateEventField = (id: string, patch: Partial<EventRecord>) => {
    onChange(events.map((ev) => (ev.id === id ? { ...ev, ...patch } : ev)));
  };

  const deleteEvent = async (id: string) => {
    const supabase = createClient();
    await supabase.from("events").delete().eq("id", id);
    onChange(events.filter((ev) => ev.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-burgundy">
          Rangkaian Acara ({events.length})
        </p>
        <button
          type="button"
          onClick={addEvent}
          className="inline-flex items-center gap-1 rounded-full bg-burgundy px-3 py-1.5 text-[11px] font-semibold text-ivory"
        >
          <Plus className="h-3 w-3 text-gold" />
          <span>Tambah Acara</span>
        </button>
      </div>

      {events.map((ev) => (
        <div
          key={ev.id}
          className="space-y-2.5 rounded-2xl border hairline-gold bg-champagne/35 p-4"
        >
          <div className="flex items-center justify-between">
            <select
              value={ev.event_type}
              onChange={(e) =>
                updateEventField(ev.id, {
                  event_type: e.target.value as EventRecord["event_type"],
                })
              }
              className="rounded-lg border hairline-gold bg-ivory px-2.5 py-1 text-[11px] font-semibold text-burgundy"
            >
              <option value="akad">Akad Nikah / Pemberkatan</option>
              <option value="resepsi">Resepsi Pernikahan</option>
              <option value="other">Acara Lainnya</option>
            </select>
            <button
              type="button"
              onClick={() => deleteEvent(ev.id)}
              className="text-red-600 hover:text-red-800"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <input
            type="text"
            value={ev.title}
            onChange={(e) => updateEventField(ev.id, { title: e.target.value })}
            placeholder="Judul Acara"
            className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />

          <div className="grid grid-cols-3 gap-2">
            <input
              type="date"
              value={ev.event_date}
              onChange={(e) => updateEventField(ev.id, { event_date: e.target.value })}
              className="rounded-xl border hairline-gold bg-ivory px-2.5 py-2 text-xs text-charcoal"
            />
            <input
              type="time"
              value={ev.start_time.slice(0, 5)}
              onChange={(e) => updateEventField(ev.id, { start_time: e.target.value })}
              className="rounded-xl border hairline-gold bg-ivory px-2.5 py-2 text-xs text-charcoal"
            />
            <input
              type="time"
              value={(ev.end_time || "13:00").slice(0, 5)}
              onChange={(e) => updateEventField(ev.id, { end_time: e.target.value })}
              className="rounded-xl border hairline-gold bg-ivory px-2.5 py-2 text-xs text-charcoal"
            />
          </div>

          <input
            type="text"
            value={ev.venue_name}
            onChange={(e) => updateEventField(ev.id, { venue_name: e.target.value })}
            placeholder="Nama Tempat / Gedung"
            className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />

          <textarea
            rows={2}
            value={ev.venue_address}
            onChange={(e) => updateEventField(ev.id, { venue_address: e.target.value })}
            placeholder="Alamat Lengkap Venue"
            className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />

          <input
            type="url"
            value={ev.maps_url || ""}
            onChange={(e) => updateEventField(ev.id, { maps_url: e.target.value })}
            placeholder="Link Google Maps (https://maps.google.com/...)"
            className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />

          <input
            type="text"
            value={ev.dress_code || ""}
            onChange={(e) => updateEventField(ev.id, { dress_code: e.target.value })}
            placeholder="Dress Code (misal: Formal / Earth Tone)"
            className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
          />
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
 * 4. GIFT ACCOUNTS INSPECTOR
 * ============================================================================ */
interface GiftInspectorProps {
  invitationId: string;
  accounts: GiftAccountRecord[];
  onChange: (accounts: GiftAccountRecord[]) => void;
}

export function GiftAccountsInspector({
  invitationId,
  accounts,
  onChange,
}: GiftInspectorProps) {
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolder, setAccountHolder] = useState("");

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankName.trim() || !accountNumber.trim()) return;

    const supabase = createClient();
    const { data } = await supabase
      .from("gift_accounts")
      .insert({
        invitation_id: invitationId,
        provider_type: "bank",
        bank_name: bankName.trim(),
        account_number: accountNumber.trim(),
        account_holder: accountHolder.trim(),
        sort_order: accounts.length + 1,
      })
      .select()
      .single();

    if (data) {
      onChange([...accounts, data as GiftAccountRecord]);
      setBankName("");
      setAccountNumber("");
      setAccountHolder("");
    }
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("gift_accounts").delete().eq("id", id);
    onChange(accounts.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-4">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-burgundy">
        Rekening &amp; Amplop Digital
      </p>

      <form
        onSubmit={handleAddAccount}
        className="space-y-2.5 rounded-2xl border hairline-gold bg-champagne/35 p-4"
      >
        <input
          type="text"
          required
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          placeholder="Nama Bank / E-Wallet (BCA, Mandiri, GoPay)"
          className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
        />
        <input
          type="text"
          required
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          placeholder="Nomor Rekening"
          className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
        />
        <input
          type="text"
          required
          value={accountHolder}
          onChange={(e) => setAccountHolder(e.target.value)}
          placeholder="Nama Pemilik Rekening"
          className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
        />
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory"
        >
          <Plus className="h-3.5 w-3.5 text-gold" />
          <span>Tambah Rekening</span>
        </button>
      </form>

      <div className="space-y-2">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="flex items-center justify-between rounded-2xl border hairline-gold bg-ivory p-3.5"
          >
            <div>
              <p className="text-xs font-bold text-burgundy">{acc.bank_name}</p>
              <p className="font-mono text-xs text-charcoal">{acc.account_number}</p>
              <p className="text-[11px] text-ink-secondary">a.n. {acc.account_holder}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(acc.id)}
              className="text-red-600 hover:text-red-800"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. MEDIA & PHOTO SLOTS INSPECTOR
 * ============================================================================ */
interface MediaInspectorProps {
  invitationId: string;
  media: InvitationMediaRecord[];
  onChange: (media: InvitationMediaRecord[]) => void;
}

const SLOT_OPTIONS: { value: MediaType; label: string }[] = [
  { value: "cover", label: "Opening Cover" },
  { value: "hero", label: "Hero Portrait" },
  { value: "couple_card", label: "Couple Intro Card" },
  { value: "groom", label: "Foto Mempelai Pria" },
  { value: "bride", label: "Foto Mempelai Wanita" },
  { value: "gallery", label: "Galeri Foto" },
  { value: "closing", label: "Closing Portrait" },
];

export function MediaSlotsInspector({
  invitationId,
  media,
  onChange,
}: MediaInspectorProps) {
  const [slot, setSlot] = useState<MediaType>("hero");
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const filePath = `${invitationId}/${slot}-${Date.now()}.${ext}`;

      const { error: upErr } = await supabase.storage
        .from("invitation-media")
        .upload(filePath, file, { upsert: true });
      if (upErr) throw upErr;

      const {
        data: { publicUrl },
      } = supabase.storage.from("invitation-media").getPublicUrl(filePath);

      const { data: inserted } = await supabase
        .from("invitation_media")
        .insert({
          invitation_id: invitationId,
          media_type: slot,
          file_url: publicUrl,
          caption: file.name,
          aspect_ratio: "portrait",
          sort_order: media.length + 1,
        })
        .select()
        .single();

      if (inserted) {
        onChange([...media, inserted as InvitationMediaRecord]);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("invitation_media").delete().eq("id", id);
    onChange(media.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-4">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-burgundy">
        Kelola Foto &amp; Galeri
      </p>

      <div className="space-y-2.5 rounded-2xl border hairline-gold bg-champagne/35 p-4">
        <label className="block text-[11px] text-ink-secondary">
          Pilih Slot Foto
        </label>
        <select
          value={slot}
          onChange={(e) => setSlot(e.target.value as MediaType)}
          className="w-full rounded-xl border hairline-gold bg-ivory px-3 py-2 text-xs text-charcoal"
        >
          {SLOT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy px-4 py-2.5 text-xs font-semibold text-ivory hover:opacity-95">
          <Upload className="h-3.5 w-3.5 text-gold" />
          <span>{uploading ? "Mengunggah..." : "Unggah Foto Baru"}</span>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {media.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl border hairline-gold bg-ivory"
          >
            <img
              src={item.file_url}
              alt={item.media_type}
              className="aspect-[3/4] w-full object-cover"
            />
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[10px] font-semibold uppercase text-burgundy">
                {item.media_type}
              </span>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}