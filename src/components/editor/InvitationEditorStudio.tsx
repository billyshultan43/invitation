"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Monitor,
  Save,
  Smartphone,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { THEME_REGISTRY } from "@/themes/engine";
import type {
  EventRecord,
  FullInvitationData,
  GiftAccountRecord,
  InvitationMediaRecord,
  InvitationRecord,
  InvitationSectionRecord,
  ThemeRecord,
} from "@/types/database";
import { InvitationExperience } from "@/components/invitation/InvitationExperience";
import {
  EventsInspector,
  GeneralAndCoupleInspector,
  GiftAccountsInspector,
  MediaSlotsInspector,
  StoryInspector,
} from "./EditorInspectorPanels";

interface InvitationEditorStudioProps {
  initialData: FullInvitationData;
  availableThemes: ThemeRecord[];
}

type InspectorTab = "couple" | "story" | "events" | "gift" | "media";

export function InvitationEditorStudio({
  initialData,
  availableThemes,
}: InvitationEditorStudioProps) {
  const [invitation, setInvitation] = useState<InvitationRecord>(
    initialData.invitation
  );
  const [sections, setSections] = useState<InvitationSectionRecord[]>(
    initialData.sections
  );
  const [events, setEvents] = useState<EventRecord[]>(initialData.events);
  const [giftAccounts, setGiftAccounts] = useState<GiftAccountRecord[]>(
    initialData.giftAccounts
  );
  const [media, setMedia] = useState<InvitationMediaRecord[]>(initialData.media);

  const [activeTab, setActiveTab] = useState<InspectorTab>("couple");
  const [viewport, setViewport] = useState<"mobile" | "desktop">("mobile");
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const activeTheme = useMemo(() => {
    return (
      availableThemes.find((t) => t.id === invitation.theme_id) ||
      initialData.theme
    );
  }, [availableThemes, invitation.theme_id, initialData.theme]);

  const liveData: FullInvitationData = useMemo(
    () => ({
      invitation,
      theme: activeTheme,
      sections,
      media,
      events,
      wishes: initialData.wishes,
      giftAccounts,
    }),
    [
      invitation,
      activeTheme,
      sections,
      media,
      events,
      initialData.wishes,
      giftAccounts,
    ]
  );

  const handleSelectSection = (sectionKey: string) => {
    if (sectionKey === "story") setActiveTab("story");
    else if (sectionKey === "event" || sectionKey === "location")
      setActiveTab("events");
    else if (sectionKey === "gift") setActiveTab("gift");
    else if (sectionKey === "gallery") setActiveTab("media");
    else setActiveTab("couple");
  };

  const toggleSectionEnabled = (sectionId: string) => {
    setSections((prev) =>
      prev.map((sec) =>
        sec.id === sectionId ? { ...sec, is_enabled: !sec.is_enabled } : sec
      )
    );
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= sections.length) return;

    const updated = [...sections];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;

    const reordered = updated.map((sec, i) => ({
      ...sec,
      sort_order: i + 1,
    }));
    setSections(reordered);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setSavedNotice(false);

    try {
      const supabase = createClient();

      // 1. Update invitation record
      await supabase
        .from("invitations")
        .update({
          theme_id: invitation.theme_id,
          title: invitation.title,
          opening_title: invitation.opening_title,
          groom_name: invitation.groom_name,
          groom_full_name: invitation.groom_full_name,
          groom_child_order: invitation.groom_child_order,
          groom_father: invitation.groom_father,
          groom_mother: invitation.groom_mother,
          groom_instagram: invitation.groom_instagram,
          bride_name: invitation.bride_name,
          bride_full_name: invitation.bride_full_name,
          bride_child_order: invitation.bride_child_order,
          bride_father: invitation.bride_father,
          bride_mother: invitation.bride_mother,
          bride_instagram: invitation.bride_instagram,
          wedding_date: invitation.wedding_date,
          quote_text: invitation.quote_text,
          quote_source: invitation.quote_source,
          love_story: invitation.love_story,
          closing_message: invitation.closing_message,
          audio_url: invitation.audio_url,
          is_published: invitation.is_published,
        })
        .eq("id", invitation.id);

      // 2. Update section visibility & sort_order
      await Promise.all(
        sections.map((sec) =>
          supabase
            .from("invitation_sections")
            .update({
              is_enabled: sec.is_enabled,
              sort_order: sec.sort_order,
            })
            .eq("id", sec.id)
        )
      );

      // 3. Update events
      await Promise.all(
        events.map((ev) =>
          supabase
            .from("events")
            .update({
              event_type: ev.event_type,
              title: ev.title,
              event_date: ev.event_date,
              start_time: ev.start_time,
              end_time: ev.end_time,
              venue_name: ev.venue_name,
              venue_address: ev.venue_address,
              maps_url: ev.maps_url,
              dress_code: ev.dress_code,
            })
            .eq("id", ev.id)
        )
      );

      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const tabs: { key: InspectorTab; label: string }[] = [
    { key: "couple", label: "Mempelai" },
    { key: "story", label: "Kisah" },
    { key: "events", label: "Acara" },
    { key: "gift", label: "Hadiah" },
    { key: "media", label: "Foto" },
  ];

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-ivory">
      {/* Top Studio Header Bar */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b hairline-gold bg-ivory px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/invitations"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-gold bg-champagne/50 text-charcoal hover:bg-champagne"
            title="Kembali ke Dashboard"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Visual Studio Editor
            </p>
            <h1 className="font-display text-lg font-semibold text-charcoal sm:text-xl">
              {invitation.title}
            </h1>
          </div>
        </div>

        {/* Center Controls: Theme & Viewport */}
        <div className="flex items-center gap-2.5">
          <select
            value={invitation.theme_id}
            onChange={(e) =>
              setInvitation((prev) => ({ ...prev, theme_id: e.target.value }))
            }
            className="rounded-full border hairline-gold bg-champagne/50 px-3.5 py-2 text-xs font-medium text-charcoal focus:border-gold focus:outline-none"
          >
            {availableThemes.map((t) => {
              const displayName = THEME_REGISTRY[t.slug]?.name || t.name;
              return (
                <option key={t.id} value={t.id}>
                  Tema: {displayName}
                </option>
              );
            })}
          </select>

          <div className="hidden items-center rounded-full border hairline-gold bg-champagne/40 p-0.5 md:flex">
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                viewport === "mobile"
                  ? "bg-burgundy text-ivory"
                  : "text-ink-secondary"
              }`}
            >
              <Smartphone className="h-3 w-3" />
              <span>Mobile</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                viewport === "desktop"
                  ? "bg-burgundy text-ivory"
                  : "text-ink-secondary"
              }`}
            >
              <Monitor className="h-3 w-3" />
              <span>Wide</span>
            </button>
          </div>
        </div>

        {/* Right Actions: Live Link & Save */}
        <div className="flex items-center gap-2">
          <Link
            href={`/i/${invitation.slug}?to=Tamu+VIP`}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-ivory px-3.5 py-2 text-xs font-medium text-charcoal hover:bg-champagne"
          >
            <span>Lihat Publik</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold" />
          </Link>

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-5 py-2 text-xs font-semibold uppercase tracking-wider text-ivory shadow-sm transition hover:opacity-95 disabled:opacity-60"
          >
            {savedNotice ? (
              <>
                <Check className="h-3.5 w-3.5 text-gold" />
                <span>Tersimpan</span>
              </>
            ) : (
              <>
                <Save className="h-3.5 w-3.5 text-gold" />
                <span>{saving ? "Menyimpan..." : "Simpan"}</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* 3-Pane Workspace */}
      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* PANE 1 (LEFT): SECTION MANAGER */}
        <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r hairline-gold lg:bg-ivory">
          <div className="border-b hairline-gold px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-burgundy">
              Susunan Section ({sections.length})
            </p>
            <p className="text-[11px] text-ink-secondary">
              Atur urutan &amp; visibilitas bagian
            </p>
          </div>

          <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
            {sections.map((sec, idx) => (
              <div
                key={sec.id}
                onClick={() => handleSelectSection(sec.section_key)}
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-xs transition ${
                  sec.is_enabled
                    ? "hairline-gold bg-champagne/40 text-charcoal hover:bg-champagne/70"
                    : "border-transparent bg-black/5 text-ink-secondary opacity-60"
                }`}
              >
                <span className="truncate font-medium">
                  {idx + 1}. {sec.title || sec.section_key}
                </span>

                <div
                  className="flex items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    disabled={idx === 0}
                    className="rounded p-1 text-ink-secondary hover:text-charcoal disabled:opacity-30"
                    title="Geser naik"
                  >
                    <ArrowUp className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === sections.length - 1}
                    className="rounded p-1 text-ink-secondary hover:text-charcoal disabled:opacity-30"
                    title="Geser turun"
                  >
                    <ArrowDown className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSectionEnabled(sec.id)}
                    className="rounded p-1 text-burgundy hover:bg-ivory"
                    title="Tampilkan / Sembunyikan"
                  >
                    {sec.is_enabled ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* PANE 2 (CENTER): INTERACTIVE LIVE PREVIEW */}
        <section className="flex flex-1 items-start justify-center overflow-y-auto bg-[#232226] p-4 sm:p-8">
          <div
            className={`overflow-hidden rounded-[36px] border-[6px] border-charcoal bg-ivory shadow-2xl transition-all duration-300 ${
              viewport === "mobile"
                ? "w-full max-w-[390px]"
                : "w-full max-w-[680px]"
            }`}
          >
            <InvitationExperience
              data={liveData}
              guestName="Bapak Billy & Partner"
              availableThemes={availableThemes}
              initialThemeSlug={activeTheme?.slug}
              previewMode
            />
          </div>
        </section>

        {/* PANE 3 (RIGHT): CONTEXTUAL INSPECTOR */}
        <aside className="flex h-[48dvh] shrink-0 flex-col border-t hairline-gold bg-ivory lg:h-auto lg:w-96 lg:border-t-0 lg:border-l">
          {/* Inspector Tabs */}
          <div className="grid grid-cols-5 border-b hairline-gold bg-champagne/40 p-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-lg py-2 text-[11px] font-semibold transition ${
                  activeTab === tab.key
                    ? "bg-burgundy text-ivory shadow-xs"
                    : "text-ink-secondary hover:text-charcoal"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Inspector Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5">
            {activeTab === "couple" && (
              <GeneralAndCoupleInspector
                invitation={invitation}
                onChange={(patch) =>
                  setInvitation((prev) => ({ ...prev, ...patch }))
                }
              />
            )}

            {activeTab === "story" && (
              <StoryInspector
                stories={
                  Array.isArray(invitation.love_story)
                    ? invitation.love_story
                    : []
                }
                onChange={(stories) =>
                  setInvitation((prev) => ({ ...prev, love_story: stories }))
                }
              />
            )}

            {activeTab === "events" && (
              <EventsInspector
                invitationId={invitation.id}
                events={events}
                onChange={setEvents}
              />
            )}

            {activeTab === "gift" && (
              <GiftAccountsInspector
                invitationId={invitation.id}
                accounts={giftAccounts}
                onChange={setGiftAccounts}
              />
            )}

            {activeTab === "media" && (
              <MediaSlotsInspector
                invitationId={invitation.id}
                media={media}
                onChange={setMedia}
              />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}