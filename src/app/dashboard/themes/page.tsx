"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ExternalLink, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { InvitationRecord, ThemeRecord } from "@/types/database";
import { THEME_PRESETS } from "@/themes/engine";

export default function ThemeLibraryPage() {
  const [dbThemes, setDbThemes] = useState<ThemeRecord[]>([]);
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [selectedInvId, setSelectedInvId] = useState<string>("");
  const [applyingSlug, setApplyingSlug] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const [themesRes, invRes] = await Promise.all([
        supabase
          .from("themes")
          .select("*")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),
        user
          ? supabase
              .from("invitations")
              .select("*")
              .eq("user_id", user.id)
              .order("created_at", { ascending: false })
          : Promise.resolve({ data: [] }),
      ]);

      setDbThemes((themesRes.data ?? []) as ThemeRecord[]);
      const userInvs = (invRes.data ?? []) as InvitationRecord[];
      setInvitations(userInvs);
      if (userInvs.length > 0) {
        setSelectedInvId(userInvs[0].id);
      }
    };

    load();
  }, []);

  const handleApplyTheme = async (themeSlug: string, themeName: string) => {
    const dbTheme = dbThemes.find((t) => t.slug === themeSlug);
    if (!dbTheme || !selectedInvId) return;

    setApplyingSlug(themeSlug);
    const supabase = createClient();
    const { error } = await supabase
      .from("invitations")
      .update({ theme_id: dbTheme.id })
      .eq("id", selectedInvId);

    if (!error) {
      setInvitations((prev) =>
        prev.map((inv) =>
          inv.id === selectedInvId ? { ...inv, theme_id: dbTheme.id } : inv
        )
      );
      setToastMsg(`Tema "${themeName}" berhasil diterapkan tanpa mengubah data pasangan.`);
      setTimeout(() => setToastMsg(null), 3500);
    }
    setApplyingSlug(null);
  };

  const activeInvitation = invitations.find((i) => i.id === selectedInvId);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Multi-Theme Architecture
          </p>
          <h1 className="mt-1 font-display text-3xl font-normal text-charcoal sm:text-4xl">
            Theme Library
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Ganti tampilan visual undangan kapan saja; seluruh foto, jadwal, dan ucapan tamu tetap aman.
          </p>
        </div>

        {invitations.length > 0 && (
          <div className="w-full sm:w-64">
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
              Target Undangan
            </label>
            <select
              value={selectedInvId}
              onChange={(e) => setSelectedInvId(e.target.value)}
              className="mt-1 w-full rounded-xl border hairline-gold bg-ivory px-3.5 py-2.5 text-xs font-medium text-charcoal focus:border-gold focus:outline-none"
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

      {toastMsg && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
          {toastMsg}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {THEME_PRESETS.map((preset) => {
          const dbMatch = dbThemes.find((t) => t.slug === preset.slug);
          const isCurrent = Boolean(
            activeInvitation && dbMatch && activeInvitation.theme_id === dbMatch.id
          );

          return (
            <div
              key={preset.slug}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border hairline-gold bg-ivory shadow-editorial"
            >
              <div>
                {/* Color Swatch Preview Header */}
                <div
                  className="relative flex h-36 flex-col justify-between p-5"
                  style={{
                    backgroundColor: preset.colors.bgPrimary,
                    color: preset.colors.textPrimary,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest"
                      style={{
                        backgroundColor: preset.colors.bgAccentDark,
                        color: preset.colors.textInverse,
                      }}
                    >
                      {preset.frameStyle}
                    </span>
                    <div className="flex -space-x-1.5">
                      {[
                        preset.colors.bgPrimary,
                        preset.colors.bgSecondary,
                        preset.colors.bgAccentDark,
                        preset.colors.accentGold,
                      ].map((hex, i) => (
                        <span
                          key={`${preset.slug}-swatch-${i}`}
                          className="h-5 w-5 rounded-full border border-black/20 shadow-xs"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <p
                      className="font-script text-2xl"
                      style={{ color: preset.colors.accentGold }}
                    >
                      Andika &amp; Sarah
                    </p>
                    <p className="font-display text-lg">{preset.tagline}</p>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="font-display text-2xl font-semibold text-charcoal">
                    {preset.name}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {preset.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 text-[10px] font-medium uppercase tracking-wider text-ink-secondary">
                    <span className="rounded-md bg-champagne px-2 py-1">
                      Ornamen: {preset.ornamentStyle}
                    </span>
                    <span className="rounded-md bg-champagne px-2 py-1">
                      Motion: {preset.motionPreset}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t hairline-gold px-6 py-4">
                <Link
                  href={`/i/andika-sarah?theme=${preset.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-champagne/60 px-4 py-2 text-xs font-medium text-charcoal hover:bg-champagne"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gold" />
                </Link>

                {invitations.length > 0 && (
                  <button
                    type="button"
                    disabled={isCurrent || applyingSlug === preset.slug}
                    onClick={() => handleApplyTheme(preset.slug, preset.name)}
                    className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isCurrent
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-burgundy text-ivory hover:opacity-95"
                    }`}
                  >
                    {isCurrent ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Terpasang</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-gold" />
                        <span>Terapkan</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}