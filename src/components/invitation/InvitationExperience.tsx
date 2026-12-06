"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Disc3, Volume2, VolumeX } from "lucide-react";
import type {
  EventRecord,
  FullInvitationData,
  GiftAccountRecord,
  InvitationMediaRecord,
  InvitationRecord,
  ThemeRecord,
  WishRecord,
} from "@/types/database";
import { getThemeConcept, resolveThemeDefinition } from "@/themes/engine";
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

const DEFAULT_ADAT_SECTION_ORDER = [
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

const OUTDOOR_SECTION_ORDER = [
  "hero",
  "intro",
  "couple",
  "events",
  "location",
  "story",
  "gallery",
  "wishes",
  "gift",
  "closing",
];

const FORMAL_SECTION_ORDER = [
  "hero",
  "intro",
  "couple",
  "story",
  "countdown",
  "events",
  "location",
  "rsvp",
  "wishes",
  "gallery",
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
  availableThemes,
  initialThemeSlug,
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

  const activeTheme = useMemo(() => {
    const dbTheme = rawData?.theme as ThemeRecord | undefined;
    const matchedByParam = initialThemeSlug
      ? availableThemes?.find((t) => t.slug === initialThemeSlug)
      : undefined;
    const matchedById = resolvedInvitation?.theme_id
      ? availableThemes?.find((t) => t.id === resolvedInvitation.theme_id)
      : undefined;

    const recordToUse =
      matchedByParam ||
      dbTheme ||
      matchedById ||
      (initialThemeSlug
        ? ({ slug: initialThemeSlug } as ThemeRecord)
        : undefined);

    return resolveThemeDefinition(
      recordToUse,
      resolvedInvitation?.custom_styles
    );
  }, [rawData, initialThemeSlug, availableThemes, resolvedInvitation]);

  const themeConcept = useMemo(
    () => activeTheme.concept || getThemeConcept(activeTheme.slug),
    [activeTheme]
  );

  const isOutdoor = themeConcept === "outdoor";
  const isFormal = themeConcept === "formal";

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
      (typeof invRecord?.music_url === "string"
        ? invRecord.music_url.trim()
        : "") ||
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

    const disabledIds = new Set<string>();
    if (Array.isArray(rawOrder)) {
      rawOrder.forEach((item) => {
        if (typeof item === "object" && item.enabled === false) {
          disabledIds.add(item.id);
        }
      });
    }
    const dbSections = rawData?.sections as
      | Array<{ section_key: string; is_enabled: boolean }>
      | undefined;
    if (Array.isArray(dbSections)) {
      dbSections.forEach((sec) => {
        if (!sec.is_enabled) {
          disabledIds.add(sec.section_key);
          if (sec.section_key === "event") disabledIds.add("events");
        }
      });
    }

    if (isOutdoor) {
      return OUTDOOR_SECTION_ORDER.filter((id) => !disabledIds.has(id)).map(
        (id) => ({ id, enabled: true })
      );
    }

    if (isFormal) {
      return FORMAL_SECTION_ORDER.filter((id) => !disabledIds.has(id)).map(
        (id) => ({ id, enabled: true })
      );
    }

    if (!Array.isArray(rawOrder) || rawOrder.length === 0) {
      return DEFAULT_ADAT_SECTION_ORDER.map((id) => ({ id, enabled: true }));
    }

    return rawOrder
      .map((item) =>
        typeof item === "string"
          ? { id: item, enabled: true }
          : { id: item.id, enabled: item.enabled !== false }
      )
      .filter((sec) => sec.enabled);
  }, [resolvedInvitation, isOutdoor, isFormal, rawData]);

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
    <div
      className={
        isFormal
          ? "relative min-h-dvh w-full bg-[#EDE0C8] text-[#3A3629]"
          : isOutdoor
          ? "relative min-h-dvh w-full bg-[#DCE6E9] text-[#2D3E48]"
          : "relative min-h-dvh w-full bg-[#060504] text-[#F5EFE6]"
      }
    >
      <style>{`
        @keyframes formalSway {
          0%, 100% { transform: rotate(-2deg) translateY(0px); }
          50% { transform: rotate(2deg) translateY(-4px); }
        }
        @keyframes formalPetalDrift {
          0% { transform: translateY(-10%) translateX(0px) rotate(0deg); opacity: 0; }
          15% { opacity: 0.75; }
          85% { opacity: 0.75; }
          100% { transform: translateY(105dvh) translateX(26px) rotate(220deg); opacity: 0; }
        }
        .animate-formal-sway {
          animation: formalSway 4.2s ease-in-out infinite;
        }
        .animate-formal-petal {
          animation: formalPetalDrift linear infinite;
        }
      `}</style>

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
            className={`h-full w-full scale-110 object-cover object-center blur-2xl ${
              isFormal || isOutdoor ? "opacity-25" : "opacity-30"
            }`}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isFormal
                ? "radial-gradient(circle at center, rgba(246,234,212,0.55) 0%, rgba(232,216,188,0.94) 75%)"
                : isOutdoor
                ? "radial-gradient(circle at center, rgba(232,239,241,0.55) 0%, rgba(212,224,229,0.92) 75%)"
                : "radial-gradient(circle at center, rgba(10,9,8,0.45) 0%, rgba(5,4,3,0.94) 75%)",
            }}
          />
        </div>
      )}

      {/* Engine Animasi GSAP (Aktif untuk Tema Adat & Tema Formal) */}
      {!isOutdoor && (
        <InvitationMotionEngine isOpen={isOpen} isPreview={isInsideStudio} />
      )}

      {/* Cover Pembuka Fullscreen (Hanya di Halaman Publik) */}
      {!isInsideStudio && (
        <OpeningCover
          invitation={resolvedInvitation}
          coverPhoto={photos.cover}
          guestName={guestName}
          isOpen={isOpen}
          onOpen={handleOpenInvitation}
          concept={themeConcept}
        />
      )}

      {/* Bingkai Utama Undangan (Centered Stage 480px) */}
      <main
        className={
          isFormal
            ? "relative z-10 mx-auto min-h-dvh w-full max-w-[480px] overflow-x-hidden bg-[#F6EAD4] shadow-[0_0_60px_rgba(82,91,62,0.18)] md:border-x md:border-[#C9B493]/60"
            : isOutdoor
            ? "relative z-10 mx-auto min-h-dvh w-full max-w-[480px] overflow-x-hidden bg-[#E8EFF1] shadow-[0_0_60px_rgba(61,85,99,0.18)] md:border-x md:border-[#5A7787]/20"
            : "relative z-10 mx-auto min-h-dvh w-full max-w-[480px] overflow-x-hidden bg-[#0A0908] shadow-[0_0_90px_rgba(0,0,0,0.95)] md:border-x md:border-[#D4AF37]/30"
        }
      >
        {/* Partikel Kelopak Melayang Halus Khusus Tema Formal */}
        {isFormal && isOpen && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 left-1/2 z-30 w-full max-w-[480px] -translate-x-1/2 overflow-hidden"
          >
            {[
              { left: "12%", delay: "0s", dur: "11s", size: 9 },
              { left: "34%", delay: "3.2s", dur: "13s", size: 8 },
              { left: "68%", delay: "1.5s", dur: "12s", size: 10 },
              { left: "86%", delay: "5s", dur: "14s", size: 8 },
            ].map((p, idx) => (
              <span
                key={idx}
                className="animate-formal-petal absolute top-0 rounded-tl-full rounded-br-full bg-[#E59895]/65"
                style={{
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.dur,
                }}
              />
            ))}
          </div>
        )}

        {orderedSections.map((sec) => {
          switch (sec.id) {
            case "hero":
              return (
                <HeroSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  heroPhoto={photos.hero}
                  isOpen={isOpen}
                  concept={themeConcept}
                />
              );
            case "intro":
              return (
                <IntroSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  coupleCardPhoto={photos.coupleCard}
                  bgPhoto={photos.hero}
                  concept={themeConcept}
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
                  concept={themeConcept}
                />
              );
            case "story":
              return (
                <StorySection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  couplePhoto={photos.coupleCard}
                  bgPhoto={photos.hero}
                  concept={themeConcept}
                />
              );
            case "countdown":
              return (
                <CountdownSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  primaryEvent={resolvedEvents[0]}
                  bgPhoto={photos.coupleCard}
                  concept={themeConcept}
                />
              );
            case "events":
            case "event":
              return (
                <EventSection
                  key={sec.id}
                  events={resolvedEvents}
                  bgPhoto={photos.hero}
                  weddingDate={resolvedInvitation.wedding_date}
                  concept={themeConcept}
                />
              );
            case "location":
              return (
                <LocationSection
                  key={sec.id}
                  events={resolvedEvents}
                  bgPhoto={photos.hero}
                  concept={themeConcept}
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
                  concept={themeConcept}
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
                  concept={themeConcept}
                />
              );
            case "wishes":
              return (
                <WishesSection
                  key={sec.id}
                  invitationId={resolvedInvitation.id}
                  initialWishes={resolvedWishes}
                  defaultGuestName={guestName}
                  guestId={guestId}
                  bgPhoto={photos.hero}
                  concept={themeConcept}
                />
              );
            case "gift":
              return (
                <GiftSection
                  key={sec.id}
                  giftAccounts={resolvedGiftAccounts}
                  bgPhoto={photos.coupleCard}
                  concept={themeConcept}
                />
              );
            case "closing":
              return (
                <ClosingSection
                  key={sec.id}
                  invitation={resolvedInvitation}
                  closingPhoto={photos.closing}
                  concept={themeConcept}
                />
              );
            default:
              return null;
          }
        })}
      </main>

      {/* Tombol Piringan Musik / Speaker Mengambang */}
      {isOpen && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 mx-auto flex max-w-[480px] justify-end px-5">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
            title={isPlaying ? "Matikan musik" : "Putar musik"}
            className={
              isFormal
                ? "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#DFC9A6] bg-[#525B3E] text-[#F6EAD4] shadow-[0_6px_20px_rgba(62,70,46,0.34)] transition hover:scale-105"
                : isOutdoor
                ? "pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#5A7787] text-white shadow-[0_6px_18px_rgba(61,85,99,0.32)] transition hover:scale-105"
                : "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/75 bg-[#0E0B08]/90 text-[#D4AF37] shadow-[0_6px_24px_rgba(0,0,0,0.85)] backdrop-blur-md transition hover:scale-105"
            }
          >
            {isFormal ? (
              isPlaying ? (
                <Disc3 className="h-5 w-5 animate-[spin_5s_linear_infinite]" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-85" />
              )
            ) : isOutdoor ? (
              isPlaying ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-85" />
              )
            ) : isPlaying ? (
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