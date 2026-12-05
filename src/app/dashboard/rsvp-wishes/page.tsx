"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Trash2,
  UserX,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type {
  InvitationRecord,
  RsvpRecord,
  WishRecord,
} from "@/types/database";

export default function RsvpAndWishesPage() {
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [selectedInvId, setSelectedInvId] = useState<string>("");
  const [rsvps, setRsvps] = useState<RsvpRecord[]>([]);
  const [wishes, setWishes] = useState<WishRecord[]>([]);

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
      if (list.length > 0) setSelectedInvId(list[0].id);
    };
    loadInvitations();
  }, []);

  const loadData = useCallback(async () => {
    if (!selectedInvId) return;
    const supabase = createClient();

    const [rsvpRes, wishRes] = await Promise.all([
      supabase
        .from("rsvps")
        .select("*")
        .eq("invitation_id", selectedInvId)
        .order("created_at", { ascending: false }),
      supabase
        .from("wishes")
        .select("*")
        .eq("invitation_id", selectedInvId)
        .order("created_at", { ascending: false }),
    ]);

    setRsvps((rsvpRes.data ?? []) as RsvpRecord[]);
    setWishes((wishRes.data ?? []) as WishRecord[]);
  }, [selectedInvId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const toggleWishApproval = async (wish: WishRecord) => {
    const supabase = createClient();
    const { error } = await supabase
      .from("wishes")
      .update({ is_approved: !wish.is_approved })
      .eq("id", wish.id);

    if (!error) {
      setWishes((prev) =>
        prev.map((w) =>
          w.id === wish.id ? { ...w, is_approved: !wish.is_approved } : w
        )
      );
    }
  };

  const deleteWish = async (id: string) => {
    const supabase = createClient();
    await supabase.from("wishes").delete().eq("id", id);
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  const hadirPax = rsvps
    .filter((r) => r.attendance === "hadir")
    .reduce((sum, r) => sum + (r.pax || 1), 0);
  const tidakHadirCount = rsvps.filter((r) => r.attendance === "tidak_hadir").length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Guest Responses
          </p>
          <h1 className="mt-1 font-display text-3xl font-normal text-charcoal sm:text-4xl">
            RSVP &amp; Wedding Wishes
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

      {/* Summary Bar */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border hairline-gold bg-champagne/45 p-5">
          <div className="flex items-center gap-2 text-xs text-ink-secondary">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            <span>Total Hadir (Pax)</span>
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-charcoal">
            {hadirPax} Orang
          </p>
        </div>

        <div className="rounded-3xl border hairline-gold bg-champagne/45 p-5">
          <div className="flex items-center gap-2 text-xs text-ink-secondary">
            <UserX className="h-4 w-4 text-burgundy" />
            <span>Berhalangan Hadir</span>
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-charcoal">
            {tidakHadirCount} Tamu
          </p>
        </div>

        <div className="rounded-3xl border hairline-gold bg-champagne/45 p-5">
          <p className="text-xs text-ink-secondary">Total Ucapan Masuk</p>
          <p className="mt-2 font-display text-3xl font-semibold text-charcoal">
            {wishes.length} Pesan
          </p>
        </div>
      </div>

      {/* Two Column Layout: RSVPs & Wishes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* RSVP List */}
        <section className="rounded-3xl border hairline-gold bg-ivory p-6 shadow-editorial">
          <h2 className="font-display text-2xl text-charcoal">
            Daftar Konfirmasi RSVP
          </h2>
          <div className="mt-4 divide-y divide-gold/20">
            {rsvps.length === 0 ? (
              <p className="py-8 text-center text-xs text-ink-secondary">
                Belum ada data RSVP masuk.
              </p>
            ) : (
              rsvps.map((r) => (
                <div key={r.id} className="flex items-center justify-between py-3.5">
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{r.guest_name}</p>
                    <p className="text-[11px] text-ink-secondary">
                      {r.phone || "Tanpa nomor WA"}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                      r.attendance === "hadir"
                        ? "bg-emerald-100 text-emerald-800"
                        : r.attendance === "tidak_hadir"
                        ? "bg-red-100 text-red-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {r.attendance === "hadir"
                      ? `Hadir (${r.pax} Pax)`
                      : r.attendance === "tidak_hadir"
                      ? "Berhalangan"
                      : "Masih Ragu"}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Wishes Moderation */}
        <section className="rounded-3xl border hairline-gold bg-ivory p-6 shadow-editorial">
          <h2 className="font-display text-2xl text-charcoal">
            Moderasi Doa &amp; Ucapan
          </h2>
          <div className="mt-4 divide-y divide-gold/20">
            {wishes.length === 0 ? (
              <p className="py-8 text-center text-xs text-ink-secondary">
                Belum ada ucapan tamu.
              </p>
            ) : (
              wishes.map((w) => (
                <div key={w.id} className="py-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-semibold text-charcoal">
                        {w.guest_name}
                      </span>
                      {w.relation && (
                        <span className="ml-2 rounded-full bg-champagne px-2 py-0.5 text-[10px] text-burgundy">
                          {w.relation}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleWishApproval(w)}
                        className="inline-flex items-center gap-1 rounded-full border hairline-gold px-2.5 py-1 text-[10px] font-medium text-charcoal hover:bg-champagne"
                      >
                        {w.is_approved ? (
                          <>
                            <Eye className="h-3 w-3 text-emerald-700" />
                            <span>Tampil</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3 text-amber-700" />
                            <span>Disembunyikan</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteWish(w.id)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-red-200 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {w.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}