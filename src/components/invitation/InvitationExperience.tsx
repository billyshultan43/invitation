"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Disc3, VolumeX } from "lucide-react";
import type {
  EventRecord,
  FullInvitationData,
  GiftAccountRecord,
  InvitationMediaRecord,
  InvitationRecord,
  ThemeRecord,
  WishRecord,
} from "@/types/database";
import { InvitationMotionEngine } from "@/components/motion/InvitationMotionEngine";
import {
  CountdownSection,
  CoupleSection,
  HeroSection,
  IntroSection,
  OpeningCover,
  StorySection,
} from "./InvitationSectionsPart1";
import {
  ClosingSection,
  EventSection,
  GallerySection,
  GiftSection,
  LocationSection,
  RsvpSection,
  WishesSection,
} from "./InvitationSectionsPart2";

export interface InvitationExperienceProps {
  data?: FullInvitationData;
  invitation?: InvitationRecord;
  events?: EventRecord[];
  media?: InvitationMediaRecord[];
  wishes?: WishRecord[];
  giftAccounts?: GiftAccountRecord[];
  guestName?: string;
  guestId?: string;
  availableThemes?: ThemeRecord[];
  initialThemeSlug?: string;
  previewMode?: "mobile" | "desktop" | boolean | string;
  isPreview?: boolean;
}

const DEFAULT_SECTION_ORDER = [
  "hero",
  "intro",
  "couple",
  "story",
  "countdown",
  "events",
  "location",
  "gallery",
  "rsvp",
  "wishes",
  "gift",
  "closing",
];

const FALLBACK_PHOTO =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1080&q=80";

const DEFAULT_MUSIC_URL = "/music/wedding-bgm.mp3";

export function InvitationExperience({
  data,
  invitation,
  events,
  media,
  wishes,
  giftAccounts,
  guestName = "Tamu Undangan",
  guestId,
  previewMode,
  isPreview,
}: InvitationExperienceProps) {
  const isInsideStudio = previewMode !== undefined || Boolean(isPreview);

  const [isOpen, setIsOpen] = useState(isInsideStudio);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);

  const rawData = data as unknown as Record<string, unknown> | undefined;

  const resolvedInvitation = (invitation ??
    (rawData?.invitation as InvitationRecord | undefined) ??
    (rawData as unknown as InvitationRecord)) as InvitationRecord;

  const resolvedEvents = useMemo(
    () => events ?? (rawData?.events as EventRecord[] | undefined) ?? [],
    [events, rawData]
  );

  const resolvedMedia = useMemo(
    () => media ?? (rawData?.media as InvitationMediaRecord[] | undefined) ?? [],
    [media, rawData]
  );

  const resolvedWishes = useMemo(
    () => wishes ?? (rawData?.wishes as WishRecord[] | undefined) ?? [],
    [wishes, rawData]
  );

  const resolvedGiftAccounts = useMemo(
    () =>
      giftAccounts ??
      (rawData?.giftAccounts as GiftAccountRecord[] | undefined) ??
      (rawData?.gift_accounts as GiftAccountRecord[] | undefined) ??
      [],
    [giftAccounts, rawData]
  );

  const photos = useMemo(() => {
    const byType = (type: string) =>
      resolvedMedia.find((m) => (m.media_type as string) === type)?.file_url;

    const gallery = resolvedMedia.filter(
      (m) => (m.media_type as string) === "gallery"
    );
    const firstAvailable =
      byType("cover") ||
      byType("hero") ||
      gallery[0]?.file_url ||
      FALLBACK_PHOTO;

    return {
      cover: byType("cover") || firstAvailable,
      hero: byType("hero") || byType("cover") || firstAvailable,
      coupleCard:
        byType("couple_card") ||
        byType("couple") ||
        gallery[0]?.file_url ||
        firstAvailable,
      bride: byType("bride") || gallery[1]?.file_url || firstAvailable,
      groom: byType("groom") || gallery[2]?.file_url || firstAvailable,
      closing: byType("closing") || byType("hero") || firstAvailable,
      gallery,
    };
  }, [resolvedMedia]);

  const audioUrl = useMemo(() => {
    const musicMedia = resolvedMedia.find((m) => {
      const mediaType = m.media_type as string;
      return mediaType === "music" || mediaType === "audio";
    });
    const invRecord = resolvedInvitation as unknown as Record<string, unknown>;
    const dbUrl =
      (typeof invRecord?.music_url === "string" ? invRecord.music_url.trim() : "") ||
      (typeof invRecord?.background_music_url === "string"
        ? invRecord.background_music_url.trim()
        : "") ||
      musicMedia?.file_url?.trim() ||
      "";

    return dbUrl || DEFAULT_MUSIC_URL;
  }, [resolvedInvitation, resolvedMedia]);

  const orderedSections = useMemo(() => {
    const invRecord = resolvedInvitation as unknown as Record<string, unknown>;
    const rawOrder = invRecord?.section_order as
      | Array<string | { id: string; enabled?: boolean }>
      | undefined;

    if (!Array.isArray(rawOrder) || rawOrder.length === 0) {
      return DEFAULT_SECTION_ORDER.map((id) => ({ id, enabled: true }));
    }

    return rawOrder
      .map((item) =>
        typeof item === "string"
          ? { id: item, enabled: true }
          : { id: item.id, enabled: item.enabled !== false }
      )
      .filter((sec) => sec.enabled);
  }, [resolvedInvitation]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.75;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.75;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = !audio.paused;
        audio.pause();
      } else if (wasPlayingBeforeHideRef.current) {
        audio.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    if (isInsideStudio) return;
    document.body.style.overflow = isOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, isInsideStudio]);

  if (!resolvedInvitation) return null;

  return (
    <div className="relative min-h-dvh w-full bg-[#060504] text-[#F5EFE6]">
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Latar Belakang Ambient Blur Khusus Layar Desktop Publik */}
      {!isInsideStudio && (
        <div
          className="pointer-events-none fixed inset-0 hidden overflow-hidden md:block"
          aria-hidden="true"
        >
          <img
            src={photos.hero}
            alt=""
            className="h-full w-full scale-110 object-cover object-center opacity-30 blur-2xl"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(10,9,8,0.45) 0%, rgba(5,4,3,0.94) 75%)",
            }}
          />
        </div>
      )}

      {/* Engine Partikel Emas & Animasi Scroll */}
      <InvitationMotionEngine isOpen={isOpen} />

      {/* Cover Pembuka Fullscreen (Hanya di Halaman Publik) */}
      {!isInsideStudio && (
        <OpeningCover
          invitation={resolvedInvitation}
          coverPhoto={photos.cover}
          guestName={guestName}
          isOpen={isOpen}
          onOpen={handleOpenInvitation}
        />
      )}

      {/* Bingkai Utama Undangan (Centered Stage 480px) */}
      <main className="relative z-10 mx-auto min-h-dvh w-full max-w-[480px] overflow-x-hidden bg-[#0A0908] shadow-[0_0_90px_rgba(0,0,0,0.95)] md:border-x md:border-[#D4AF37]/30">
        {orderedSections.map((sec) => {
          switch (sec.id) {
            case "hero":
              return (
                <HeroSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  heroPhoto={photos.hero}
                  isOpen={isOpen}
                />
              );
            case "intro":
              return (
                <IntroSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  coupleCardPhoto={photos.coupleCard}
                  bgPhoto={photos.hero}
                />
              );
            case "couple":
              return (
                <CoupleSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  groomPhoto={photos.groom}
                  bridePhoto={photos.bride}
                  bgPhoto={photos.coupleCard}
                />
              );
            case "story":
              return (
                <StorySection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  couplePhoto={photos.coupleCard}
                  bgPhoto={photos.hero}
                />
              );
            case "countdown":
              return (
                <CountdownSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  primaryEvent={resolvedEvents[0]}
                  bgPhoto={photos.coupleCard}
                />
              );
            case "events":
            case "event":
              return (
                <EventSection
                  key={sec.id}
                  events={resolvedEvents}
                  bgPhoto={photos.hero}
                />
              );
            case "location":
              return (
                <LocationSection
                  key={sec.id}
                  events={resolvedEvents}
                  bgPhoto={photos.hero}
                />
              );
            case "gallery":
              return (
                <GallerySection
                  key={sec.id}
                  galleryMedia={photos.gallery}
                  bgPhoto={photos.hero}
                  fallbackPhotos={[
                    photos.cover,
                    photos.hero,
                    photos.coupleCard,
                    photos.bride,
                    photos.groom,
                    photos.closing,
                  ]}
                />
              );
            case "rsvp":
              return (
                <RsvpSection
                  key={sec.id}
                  invitationId={resolvedInvitation.id}
                  defaultGuestName={guestName}
                  guestId={guestId}
                  bgPhoto={photos.coupleCard}
                />
              );
            case "wishes":
              return (
                <WishesSection
                  key={sec.id}
                  invitationId={resolvedInvitation.id}
                  initialWishes={resolvedWishes}
                  defaultGuestName={guestName}
                  bgPhoto={photos.hero}
                />
              );
            case "gift":
              return (
                <GiftSection
                  key={sec.id}
                  giftAccounts={resolvedGiftAccounts}
                  bgPhoto={photos.coupleCard}
                />
              );
            case "closing":
              return (
                <ClosingSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  closingPhoto={photos.closing}
                />
              );
            default:
              return null;
          }
        })}
      </main>

      {/* Tombol Piringan Musik Mengambang (Sejajar dengan Bingkai 480px) */}
      {isOpen && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 mx-auto flex max-w-[480px] justify-end px-5">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
            title={isPlaying ? "Matikan musik" : "Putar musik"}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/75 bg-[#0E0B08]/90 text-[#D4AF37] shadow-[0_6px_24px_rgba(0,0,0,0.85)] backdrop-blur-md transition hover:scale-105"
          >
            {isPlaying ? (
              <Disc3 className="h-5 w-5 animate-[spin_5s_linear_infinite]" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}