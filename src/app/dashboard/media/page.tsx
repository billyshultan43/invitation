"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Image as ImageIcon, Trash2, Upload } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type {
  InvitationMediaRecord,
  InvitationRecord,
  MediaType,
} from "@/types/database";

const MEDIA_CATEGORIES: { value: MediaType; label: string }[] = [
  { value: "cover", label: "Opening Cover" },
  { value: "hero", label: "Hero Portrait" },
  { value: "couple_card", label: "Couple Intro Card" },
  { value: "groom", label: "Foto Mempelai Pria" },
  { value: "bride", label: "Foto Mempelai Wanita" },
  { value: "gallery", label: "Galeri Foto" },
  { value: "closing", label: "Closing Portrait" },
];

export default function MediaLibraryPage() {
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [selectedInvId, setSelectedInvId] = useState<string>("");
  const [mediaList, setMediaList] = useState<InvitationMediaRecord[]>([]);
  const [mediaType, setMediaType] = useState<MediaType>("gallery");
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const loadInv = async () => {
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
      if (list.length > 0) setSelectedInvId(list[0].id);
    };
    loadInv();
  }, []);

  const loadMedia = useCallback(async () => {
    if (!selectedInvId) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("invitation_media")
      .select("*")
      .eq("invitation_id", selectedInvId)
      .order("sort_order", { ascending: true });

    setMediaList((data ?? []) as InvitationMediaRecord[]);
  }, [selectedInvId]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedInvId) return;

    setUploading(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const filePath = `${selectedInvId}/${mediaType}-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("invitation-media")
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("invitation-media").getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from("invitation_media")
        .insert({
          invitation_id: selectedInvId,
          media_type: mediaType,
          file_url: publicUrl,
          caption: caption.trim() || file.name,
          aspect_ratio: "portrait",
          sort_order: mediaList.length + 1,
        });

      if (insertError) throw insertError;

      setCaption("");
      await loadMedia();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Gagal mengunggah foto ke Supabase Storage."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteMedia = async (item: InvitationMediaRecord) => {
    const supabase = createClient();
    await supabase.from("invitation_media").delete().eq("id", item.id);
    setMediaList((prev) => prev.filter((m) => m.id !== item.id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Supabase Storage Assets
          </p>
          <h1 className="mt-1 font-display text-3xl font-normal text-charcoal sm:text-4xl">
            Media Library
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
          Buat undangan terlebih dahulu di menu <strong>My Invitations</strong> sebelum mengunggah foto.
        </div>
      ) : (
        <>
          {/* Upload Panel */}
          <div className="grid grid-cols-1 gap-4 rounded-3xl border hairline-gold bg-champagne/45 p-6 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                Slot Foto Undangan
              </label>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value as MediaType)}
                className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3.5 py-2.5 text-xs text-charcoal"
              >
                {MEDIA_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-4">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                Keterangan / Caption
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Prewedding Session I"
                className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3.5 py-2.5 text-xs text-charcoal focus:border-gold focus:outline-none"
              />
            </div>

            <div className="flex items-end sm:col-span-4">
              <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-burgundy px-4 py-2.5 text-xs font-semibold text-ivory hover:opacity-95">
                <Upload className="h-4 w-4 text-gold" />
                <span>{uploading ? "Mengunggah..." : "Pilih & Upload Foto"}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploading}
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {errorMsg && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          {/* Media Grid */}
          {mediaList.length === 0 ? (
            <div className="rounded-3xl border hairline-gold bg-ivory p-12 text-center">
              <ImageIcon className="mx-auto h-8 w-8 text-gold" />
              <p className="mt-3 text-xs text-ink-secondary">
                Belum ada foto terunggah untuk undangan ini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {mediaList.map((item) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl border hairline-gold bg-ivory shadow-sm"
                >
                  <div className="aspect-[3/4] w-full bg-champagne">
                    <img
                      src={item.file_url}
                      alt={item.caption || item.media_type}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3">
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-champagne px-2 py-0.5 text-[10px] font-semibold uppercase text-burgundy">
                        {item.media_type}
                      </span>
                      <p className="mt-1 truncate text-[11px] text-ink-secondary">
                        {item.caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteMedia(item)}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}