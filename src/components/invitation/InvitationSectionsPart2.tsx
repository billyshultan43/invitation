"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Check,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Gift,
  Heart,
  MapPin,
  Package,
  Send,
  Sparkles,
  Users,
  Utensils,
  Camera,
  X,
} from "lucide-react";
import type {
  EventRecord,
  GiftAccountRecord,
  InvitationMediaRecord,
  InvitationRecord,
  WishRecord,
} from "@/types/database";
import type { ThemeConcept } from "@/types/theme";
import { formatIndonesianDate } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import {
  CoastalHorizonBackdrop,
  FormalBotanicalCluster,
} from "./InvitationSectionsPart1";
import { JavaneseGununganOrnament } from "./Ornaments";

function NoirBackdrop({ photoUrl }: { photoUrl?: string }) {
  if (!photoUrl) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        data-noir-parallax
        src={photoUrl}
        alt=""
        className="h-[116%] w-full -translate-y-[8%] object-cover object-center opacity-45 will-change-transform"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0A0908 0%, rgba(10,9,8,0.48) 25%, rgba(10,9,8,0.55) 75%, #0A0908 100%)",
        }}
      />
    </div>
  );
}

function buildGoogleMapsSearchUrl(ev: EventRecord): string {
  if (ev.maps_url && ev.maps_url.trim().length > 0) {
    return ev.maps_url.trim();
  }
  const query = [ev.venue_name, ev.venue_address].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query || "Jakarta"
  )}`;
}

function buildGoogleMapsEmbedUrl(ev: EventRecord): string {
  const customEmbed = (ev as EventRecord & { maps_embed_url?: string | null })
    .maps_embed_url;
  if (customEmbed && customEmbed.trim().length > 0) {
    return customEmbed.trim();
  }
  const query = [ev.venue_name, ev.venue_address].filter(Boolean).join(", ");
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    query || "Jakarta"
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

function splitOutdoorEventTitle(title: string): {
  scriptPart: string;
  upperPart: string;
} {
  const cleaned = title.trim();
  const spaceIdx = cleaned.indexOf(" ");
  if (spaceIdx === -1) {
    return { scriptPart: cleaned, upperPart: "" };
  }
  return {
    scriptPart: cleaned.slice(0, spaceIdx),
    upperPart: cleaned.slice(spaceIdx + 1).toUpperCase(),
  };
}

function FormalGazeboIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 135"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Kubah Gazebo */}
      <path
        d="M78 52 Q160 12 242 52 Z"
        stroke="#B9A382"
        strokeWidth="1.3"
      />
      <path
        d="M95 52 Q160 22 225 52"
        stroke="#B9A382"
        strokeWidth="1"
      />
      <circle cx="160" cy="18" r="4" stroke="#B9A382" strokeWidth="1.2" />
      {/* Tiang Gazebo */}
      <path
        d="M92 52 V112 M116 52 V112 M204 52 V112 M228 52 V112"
        stroke="#B9A382"
        strokeWidth="1.3"
      />
      <path
        d="M84 112 H236 M74 118 H246"
        stroke="#B9A382"
        strokeWidth="1.3"
      />
      {/* Lengkung Tengah & Pasangan */}
      <path
        d="M116 68 Q160 44 204 68"
        stroke="#B9A382"
        strokeWidth="1.1"
      />
      <circle cx="152" cy="78" r="5" stroke="#B9A382" strokeWidth="1.1" />
      <path
        d="M144 112 L147 85 H157 L160 112"
        stroke="#B9A382"
        strokeWidth="1.1"
      />
      <circle cx="168" cy="80" r="4.5" stroke="#B9A382" strokeWidth="1.1" />
      <path
        d="M161 112 L164 86 H172 L177 112"
        stroke="#B9A382"
        strokeWidth="1.1"
      />
    </svg>
  );
}

/* ============================================================================
- 7. EVENT SECTION
- ============================================================================ */
export function EventSection({
  events,
  bgPhoto,
  weddingDate,
  concept = "adat",
}: {
  events: EventRecord[];
  bgPhoto?: string;
  weddingDate?: string;
  concept?: ThemeConcept;
}) {
  const targetDateStr = events[0]?.event_date || weddingDate || "";

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!targetDateStr) return;
    const target = new Date(targetDateStr).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDateStr]);

  if (concept === "formal") {
    const timelineItems = [
      {
        time: events[0]?.start_time?.slice(0, 5) || "08:00",
        label: "Kedatangan Pengantin",
        Icon: Sparkles,
      },
      {
        time: events[0]?.start_time?.slice(0, 5) || "09:00",
        label: events[0]?.title || "Prosesi Akad Nikah",
        Icon: Heart,
      },
      {
        time: events[1]?.start_time?.slice(0, 5) || "10:00",
        label: events[1]?.title || "Resepsi Pernikahan",
        Icon: Users,
      },
      {
        time: "19:00",
        label: "Ramah Tamah",
        Icon: Utensils,
      },
      {
        time: "21:00",
        label: "Sesi Foto Bersama",
        Icon: Camera,
      },
    ];

    const dresscodeSwatches = [
      {
        name: "Burgundy Silk",
        gradient:
          "radial-gradient(circle at 30% 28%, #8F3247 0%, #581726 65%, #370B15 100%)",
      },
      {
        name: "Espresso Silk",
        gradient:
          "radial-gradient(circle at 30% 28%, #5D4A3E 0%, #342720 65%, #1F1713 100%)",
      },
      {
        name: "Dusty Rose Silk",
        gradient:
          "radial-gradient(circle at 30% 28%, #DFC3C7 0%, #B7969B 65%, #8F6F74 100%)",
      },
      {
        name: "Bronze Satin",
        gradient:
          "radial-gradient(circle at 30% 28%, #9B7863 0%, #684B3B 65%, #443025 100%)",
      },
    ];

    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 pt-6 pb-12 text-center text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-8">
          <h2
            data-formal-reveal
            className="font-script text-4xl text-[#525B3E]"
          >
            The Wedding
          </h2>

          {/* Kartu Akad Nikah (Arch Top) & Resepsi (Frame Card) */}
          <div className="space-y-7">
            {events.map((ev, idx) => {
              const mapsHref = buildGoogleMapsSearchUrl(ev);
              const isArchCard = idx === 0;
              return (
                <div
                  key={ev.id}
                  data-formal-reveal
                  className={`relative bg-gradient-to-b from-[#555E40] to-[#444C32] p-2.5 text-[#F6EAD4] shadow-[0_14px_32px_rgba(62,70,46,0.22)] ${
                    isArchCard
                      ? "rounded-t-[160px] rounded-b-3xl border-[3px] border-[#C9B493]"
                      : "rounded-3xl border-[3px] border-[#C9B493]"
                  }`}
                >
                  <FormalBotanicalCluster
                    data-formal-float
                    className="absolute -bottom-6 -left-5 z-20 h-20 w-20"
                  />
                  <FormalBotanicalCluster
                    data-formal-float
                    flip
                    className="absolute -bottom-6 -right-5 z-20 h-20 w-20"
                  />

                  <div
                    className={`border border-[#DFC9A6]/55 px-5 py-8 ${
                      isArchCard
                        ? "rounded-t-[148px] rounded-b-2xl pt-12"
                        : "rounded-2xl"
                    }`}
                  >
                    <h3 className="font-script text-4xl text-[#F6EAD4]">
                      {ev.title}
                    </h3>
                    <p className="mt-3 text-xs font-semibold text-[#F6EAD4]">
                      {formatIndonesianDate(ev.event_date)}
                    </p>
                    <p className="mt-1 text-xs text-[#E5D3B3]">
                      {ev.start_time.slice(0, 5)} -{" "}
                      {(ev.end_time || "Selesai").slice(0, 5)} {ev.timezone}
                    </p>

                    <div className="mt-5 space-y-1">
                      <p className="font-display text-sm font-bold text-[#F6EAD4]">
                        {ev.venue_name}
                      </p>
                      <p className="text-[11px] leading-relaxed text-[#F6EAD4]/88">
                        {ev.venue_address}
                      </p>
                    </div>

                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#EFE2CC] px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#464F33] shadow-xs transition hover:bg-white"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>MAPS</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Wedding Timeline dengan Tirai Sutra Olive */}
          <div data-formal-reveal className="relative pt-8">
            <div className="leading-none">
              <p className="font-script text-4xl text-[#525B3E]">Wedding</p>
              <p className="-mt-1 font-script text-4xl text-[#525B3E]">
                Timeline
              </p>
            </div>

            {/* Tirai Sutra Kiri & Kanan */}
            <svg
              viewBox="0 0 360 150"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none mx-auto -mt-4 w-full"
            >
              {/* Tirai Kiri */}
              <path
                d="M16 14 Q95 28 160 18 Q108 62 72 145 L26 140 Q32 76 16 14 Z"
                fill="#555E40"
              />
              <path
                d="M36 18 Q104 30 152 20 Q96 64 56 143"
                stroke="#3E462E"
                strokeWidth="2"
              />
              {/* Tirai Kanan */}
              <path
                d="M344 14 Q265 28 200 18 Q252 62 288 145 L334 140 Q328 76 344 14 Z"
                fill="#555E40"
              />
              <path
                d="M324 18 Q256 30 208 20 Q264 64 304 143"
                stroke="#3E462E"
                strokeWidth="2"
              />
            </svg>

            <div className="-mt-12 space-y-4">
              {timelineItems.map((step, idx) => {
                const IconComp = step.Icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center space-y-1 text-center"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B9A382] bg-[#EFE2CC] text-[#525B3E]">
                      <IconComp className="h-4 w-4" />
                    </div>
                    <p className="text-xs font-bold text-[#464F33]">
                      {step.time}
                    </p>
                    <p className="text-xs text-[#5A5545]">{step.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dresscode dengan 4 Swatch Kain Sutra */}
          <div data-formal-reveal className="relative pt-8">
            <div className="flex items-center justify-between">
              <FormalBotanicalCluster className="h-16 w-16" />
              <h3 className="font-script text-4xl text-[#525B3E]">Dresscode</h3>
              <FormalBotanicalCluster flip className="h-16 w-16" />
            </div>

            <p className="mt-2 px-2 text-xs leading-relaxed text-[#5A5545]">
              Kehadiran Anda adalah hadiah terindah bagi kami. Untuk
              menyelaraskan keindahan momen bahagia ini, kami memohon kesediaan
              Bapak/Ibu/Saudara/i untuk mengenakan pakaian dengan sentuhan palet
              warna berikut:
            </p>

            <div className="mt-5 flex items-center justify-center gap-3.5">
              {dresscodeSwatches.map((swatch) => (
                <div
                  key={swatch.name}
                  title={swatch.name}
                  className="h-13 w-13 rounded-full border-2 border-white/80 shadow-md transition duration-300 hover:scale-110"
                  style={{ background: swatch.gradient }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    const boxes = [
      { label: "Hari", value: timeLeft.days },
      { label: "Jam", value: timeLeft.hours },
      { label: "Menit", value: timeLeft.minutes },
      { label: "Detik", value: timeLeft.seconds },
    ];

    return (
      <section className="relative overflow-hidden bg-[#E8EFF1] px-4 pt-10 pb-12 text-center text-[#3D5563]">
        <CoastalHorizonBackdrop />

        <div className="relative z-10 mx-auto max-w-sm rounded-[32px] bg-white/78 px-6 py-8 shadow-[0_12px_32px_rgba(61,85,99,0.1)] backdrop-blur-md">
          <div className="space-y-8">
            {events.map((ev) => {
              const { scriptPart, upperPart } = splitOutdoorEventTitle(ev.title);
              return (
                <div key={ev.id} className="space-y-3">
                  <div>
                    <h3 className="font-script text-4xl leading-none text-[#5A7787]">
                      {scriptPart}
                    </h3>
                    {upperPart && (
                      <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.28em] text-[#5A7787]">
                        {upperPart}
                      </p>
                    )}
                  </div>

                  <p className="text-xs font-bold text-[#354B57]">
                    {formatIndonesianDate(ev.event_date)}
                  </p>

                  <div className="space-y-0.5 text-xs text-[#4E6470]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A7787]">
                      PUKUL
                    </p>
                    <p>
                      {ev.start_time.slice(0, 5)} -{" "}
                      {(ev.end_time || "Selesai").slice(0, 5)} {ev.timezone}
                    </p>
                  </div>

                  <div className="space-y-1 pt-0.5">
                    <p className="text-xs font-bold text-[#5A7787]">
                      {ev.venue_name}
                    </p>
                    <p className="text-xs leading-relaxed text-[#4E6470]">
                      {ev.venue_address}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 grid grid-cols-4 gap-2">
            {boxes.map((b) => (
              <div
                key={b.label}
                className="rounded-xl bg-[#5A7787] py-2.5 text-white shadow-xs"
              >
                <p className="text-lg font-bold leading-tight">
                  {String(b.value).padStart(2, "0")}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-white/90">
                  {b.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 pt-12 pb-6 text-center text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div className="relative z-10 mx-auto max-w-sm space-y-5">
        {events.map((ev) => {
          const mapsHref = buildGoogleMapsSearchUrl(ev);
          return (
            <div
              key={ev.id}
              data-noir-reveal
              className="rounded-3xl border border-[#D4AF37]/45 bg-[#0E0B08]/72 p-7 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md transition duration-500 hover:border-[#D4AF37]/80"
            >
              <h3 className="font-script text-4xl text-[#D4AF37]">
                {ev.title}
              </h3>

              <div className="my-4 h-px w-full bg-[#D4AF37]/30" />

              <div className="space-y-2 text-xs">
                <p className="inline-flex items-center justify-center gap-1.5 font-semibold uppercase tracking-wider">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{formatIndonesianDate(ev.event_date)}</span>
                </p>
                <p className="flex items-center justify-center gap-1.5 text-[#B8AFA2]">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>
                    {ev.start_time.slice(0, 5)} -{" "}
                    {(ev.end_time || "Selesai").slice(0, 5)} {ev.timezone}
                  </span>
                </p>
              </div>

              <div className="mt-5 space-y-1">
                <p className="font-display text-base font-bold uppercase tracking-wide text-[#D4AF37]">
                  {ev.venue_name}
                </p>
                <p className="text-xs leading-relaxed text-[#E5DDD0]">
                  {ev.venue_address}
                </p>
              </div>

              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="btn-gold-shimmer mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C89F3C] to-[#E5C158] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0A0908] shadow-md transition hover:scale-105"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Google Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================================
- 8. LOCATION SECTION (Di Formal: Peta Rapi + Ilustrasi Gazebo Klasik)
- ============================================================================ */
export function LocationSection({
  events,
  bgPhoto,
  concept = "adat",
}: {
  events: EventRecord[];
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  const mainEvent = events[0];
  if (!mainEvent) return null;

  const embedUrl = buildGoogleMapsEmbedUrl(mainEvent);
  const mapsHref = buildGoogleMapsSearchUrl(mainEvent);

  if (concept === "formal") {
    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 pt-2 pb-10 text-center text-[#3A3629]"
      >
        <div data-formal-reveal className="mx-auto max-w-sm space-y-5">
          <div className="overflow-hidden rounded-2xl border-2 border-[#C9B493] bg-[#EFE2CC] p-1.5 shadow-md">
            <div className="relative h-52 w-full overflow-hidden rounded-xl">
              <iframe
                src={embedUrl}
                title={`Peta Lokasi ${mainEvent.venue_name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <a
            href={mapsHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#525B3E] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F6EAD4] shadow-sm transition hover:bg-[#414930]"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>BUKA GOOGLE MAPS</span>
          </a>

          <div className="pt-4">
            <FormalGazeboIllustration className="mx-auto w-full max-w-[300px]" />
          </div>
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    return (
      <section className="relative overflow-hidden bg-[#E8EFF1] px-5 pt-4 pb-8 text-center text-[#3D5563]">
        <div className="mx-auto max-w-sm space-y-4">
          <div className="relative h-56 w-full overflow-hidden rounded-2xl shadow-sm">
            <iframe
              src={embedUrl}
              title={`Peta Lokasi ${mainEvent.venue_name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          <div className="space-y-1 px-2">
            <p className="text-xs font-bold text-[#354B57]">
              {mainEvent.venue_name}
            </p>
            <p className="text-xs leading-relaxed text-[#4E6470]">
              {mainEvent.venue_address}
            </p>
          </div>

          <a
            href={mapsHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#5A7787] px-6 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#4B6675]"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Petunjuk Ke Lokasi</span>
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 pt-2 pb-12 text-center text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div className="relative z-10 mx-auto max-w-sm">
        <div
          data-noir-reveal
          className="overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#0E0B08]/75 p-2 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md"
        >
          <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-[#D4AF37]/30">
            <iframe
              src={embedUrl}
              title={`Peta Lokasi ${mainEvent.venue_name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale-[20%] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
- 9. GALLERY SECTION (Di Formal: Interactive 3D Velvet Album + 2-Column Grid)
- ============================================================================ */
export function GallerySection({
  galleryMedia,
  bgPhoto,
  fallbackPhotos = [],
  concept = "adat",
}: {
  galleryMedia: InvitationMediaRecord[];
  bgPhoto?: string;
  fallbackPhotos?: string[];
  concept?: ThemeConcept;
}) {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [albumIndex, setAlbumIndex] = useState<number | null>(null);

  const allPhotos = useMemo(() => {
    const primaryUrls = galleryMedia.map((m) => ({
      id: m.id,
      url: m.file_url,
      caption: m.caption || "Moment",
    }));

    const validFallbacks = fallbackPhotos.filter(Boolean);
    const combined = [...primaryUrls];

    let idx = 0;
    while (combined.length < 6 && validFallbacks.length > 0) {
      const fbUrl = validFallbacks[idx % validFallbacks.length];
      combined.push({
        id: `gallery-slot-${combined.length + 1}`,
        url: fbUrl,
        caption: `Moment ${combined.length + 1}`,
      });
      idx += 1;
    }

    return combined;
  }, [galleryMedia, fallbackPhotos]);

  if (concept === "formal") {
    const nextAlbumPage = () => {
      if (albumIndex === null || allPhotos.length === 0) return;
      setAlbumIndex((albumIndex + 1) % allPhotos.length);
    };

    const prevAlbumPage = () => {
      if (albumIndex === null || allPhotos.length === 0) return;
      setAlbumIndex((albumIndex - 1 + allPhotos.length) % allPhotos.length);
    };

    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-12 text-center text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-12">
          {/* Our Moment: Buku Album Beludru Olive Interaktif */}
          <div data-formal-reveal className="space-y-4">
            <div className="leading-none">
              <p className="font-script text-4xl text-[#525B3E]">Our</p>
              <p className="-mt-1 font-script text-4xl text-[#525B3E]">Moment</p>
            </div>

            <div className="relative mx-auto flex max-w-[300px] items-center justify-center py-4">
              {/* Sampul Buku Beludru Olive Miring */}
              <button
                type="button"
                onClick={() => setAlbumIndex(0)}
                data-formal-float
                className="group relative flex h-56 w-44 -rotate-6 flex-col items-center justify-between rounded-r-2xl rounded-l-md border-2 border-[#C9B493] bg-gradient-to-br from-[#5D6748] via-[#4D563B] to-[#3A422B] p-4 text-[#F6EAD4] shadow-[10px_16px_28px_rgba(52,58,38,0.34)] transition duration-500 hover:rotate-0 hover:scale-105"
              >
                {/* Punggung Buku Kiri */}
                <div className="absolute inset-y-0 left-2 w-px bg-[#DFC9A6]/40" />

                <div className="flex h-full w-full flex-col items-center justify-between rounded-lg border border-[#DFC9A6]/55 p-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#3A422B]/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-[#F6EAD4]">
                    <BookOpen className="h-3 w-3" />
                    OPEN ALBUM
                  </span>

                  <Heart className="h-8 w-8 fill-[#DFC9A6]/30 text-[#DFC9A6] transition group-hover:scale-110" />

                  <span className="font-script text-lg text-[#E5D3B3]">
                    Prewedding
                  </span>
                </div>

                {/* Pita Pembatas Buku */}
                <div className="absolute -bottom-4 left-7 h-5 w-2.5 rounded-b-xs bg-[#3A422B]" />
              </button>

              {/* Cincin Kawin Line-Art di Kanan Buku */}
              <svg
                viewBox="0 0 90 70"
                fill="none"
                aria-hidden="true"
                className="ml-2 h-16 w-20 text-[#B9A382]"
              >
                <circle
                  cx="32"
                  cy="40"
                  r="18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle
                  cx="54"
                  cy="38"
                  r="18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <polygon
                  points="54,13 48,20 60,20"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
            </div>
          </div>

          {/* Our Gallery: Grid 2 Kolom Sudut Membulat */}
          <div data-formal-reveal className="space-y-5">
            <div className="leading-none">
              <p className="font-script text-4xl text-[#525B3E]">Our</p>
              <p className="-mt-1 font-script text-4xl text-[#525B3E]">
                Gallery
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {allPhotos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => setAlbumIndex(idx)}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#DFC9A6] bg-[#EDE0C8] shadow-sm ${
                    idx % 2 === 1 ? "translate-y-3" : ""
                  } aspect-[3/4]`}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Flipbook Album */}
        {albumIndex !== null && allPhotos[albumIndex] && (
          <div
            onClick={() => setAlbumIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-5 text-[#F6EAD4] backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xs space-y-4 text-center"
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setAlbumIndex(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6EAD4] text-[#3A3629]"
                  aria-label="Tutup album"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                onClick={nextAlbumPage}
                className="relative cursor-pointer overflow-hidden rounded-xl border-4 border-[#F6EAD4] bg-white p-2 shadow-2xl transition active:scale-95"
              >
                <img
                  src={allPhotos[albumIndex].url}
                  alt={allPhotos[albumIndex].caption}
                  className="aspect-[3/4] w-full rounded-lg object-cover"
                />
              </div>

              <p className="font-script text-2xl text-[#F6EAD4]">
                Moment {albumIndex + 1}
              </p>

              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevAlbumPage}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F6EAD4]/40 text-[#F6EAD4]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5D3B3]">
                  SWIPE OR CLICK TO FLIP
                </span>
                <button
                  type="button"
                  onClick={nextAlbumPage}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F6EAD4]/40 text-[#F6EAD4]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  if (concept === "outdoor") {
    const outdoorTile =
      "group relative overflow-hidden rounded-lg bg-white/15 cursor-pointer";

    const rows: Array<{
      left: (typeof allPhotos)[number] | undefined;
      right: (typeof allPhotos)[number] | undefined;
      leftWide: boolean;
    }> = [
      { left: allPhotos[0], right: allPhotos[1], leftWide: true },
      { left: allPhotos[2], right: allPhotos[3], leftWide: false },
      { left: allPhotos[4], right: allPhotos[5], leftWide: true },
    ];

    return (
      <section className="relative overflow-hidden bg-[#5A7787] px-5 py-14 text-white">
        <div className="mx-auto max-w-sm">
          <h2 className="mb-7 text-center font-display text-xl font-normal uppercase tracking-[0.26em] text-white">
            OUR GALLERY
          </h2>

          <div className="space-y-2.5">
            {rows.map((row, rIdx) => {
              if (!row.left && !row.right) return null;
              return (
                <div key={rIdx} className="grid grid-cols-12 gap-2.5">
                  {row.left && (
                    <div
                      onClick={() => setLightboxUrl(row.left!.url)}
                      className={`${outdoorTile} ${
                        row.leftWide ? "col-span-8" : "col-span-4"
                      } h-36 sm:h-40`}
                    >
                      <img
                        src={row.left.url}
                        alt={row.left.caption}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}

                  {row.right && (
                    <div
                      onClick={() => setLightboxUrl(row.right!.url)}
                      className={`${outdoorTile} ${
                        row.leftWide ? "col-span-4" : "col-span-8"
                      } h-36 sm:h-40`}
                    >
                      <img
                        src={row.right.url}
                        alt={row.right.caption}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {lightboxUrl && (
          <div
            onClick={() => setLightboxUrl(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3D5563] shadow-md"
              aria-label="Tutup pratinjau"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxUrl}
              alt="Gallery Zoom"
              className="max-h-[85dvh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </div>
        )}
      </section>
    );
  }

  const topLeft1 = allPhotos[0];
  const topLeft2 = allPhotos[1];
  const topRightTall = allPhotos[2];
  const slidingPhotos =
    allPhotos.length > 3 ? allPhotos.slice(3) : allPhotos;

  const tileClass =
    "group relative overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#0E0B08]/75 shadow-[0_8px_24px_rgba(0,0,0,0.65)] cursor-pointer";

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 py-12 text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div className="relative z-10 mx-auto max-w-sm space-y-2.5">
        <div data-noir-reveal className="mb-4 text-center">
          <JavaneseGununganOrnament />
          <h2 className="mt-2 font-script text-4xl text-[#D4AF37]">
            Our Gallery
          </h2>
        </div>

        {topLeft1 && (
          <div data-noir-reveal className="grid grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-2.5">
              <div
                onClick={() => setLightboxUrl(topLeft1.url)}
                className={`${tileClass} aspect-[4/3.6]`}
              >
                <img
                  src={topLeft1.url}
                  alt={topLeft1.caption}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              {topLeft2 && (
                <div
                  onClick={() => setLightboxUrl(topLeft2.url)}
                  className={`${tileClass} aspect-[4/3.6]`}
                >
                  <img
                    src={topLeft2.url}
                    alt={topLeft2.caption}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
              )}
            </div>

            {topRightTall && (
              <div
                onClick={() => setLightboxUrl(topRightTall.url)}
                className={`${tileClass} h-full min-h-[240px]`}
              >
                <img
                  src={topRightTall.url}
                  alt={topRightTall.caption}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
            )}
          </div>
        )}

        {slidingPhotos.length > 0 && (
          <div data-noir-reveal className="overflow-hidden rounded-2xl pt-0.5">
            <div className="animate-gallery-marquee gap-2.5 pr-2.5">
              {[...slidingPhotos, ...slidingPhotos].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  onClick={() => setLightboxUrl(item.url)}
                  className={`${tileClass} aspect-[3/3.6] w-[148px] shrink-0`}
                >
                  <img
                    src={item.url}
                    alt={item.caption}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#0A0908] text-[#D4AF37]"
            aria-label="Tutup pratinjau"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxUrl}
            alt="Gallery Zoom"
            className="max-h-[85dvh] max-w-full rounded-2xl border border-[#D4AF37]/60 object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}

/* ============================================================================
- 10. RSVP SECTION
- ============================================================================ */
export function RsvpSection({
  invitationId,
  defaultGuestName,
  guestId,
  bgPhoto,
  concept = "adat",
}: {
  invitationId: string;
  defaultGuestName: string;
  guestId?: string;
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  const [name, setName] = useState(
    defaultGuestName !== "Tamu Undangan" ? defaultGuestName : ""
  );
  const [status, setStatus] = useState<"attending" | "not_attending">(
    "attending"
  );
  const [pax, setPax] = useState(2);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (concept === "outdoor") return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    try {
      const supabase = createClient();
      await supabase.from("rsvps").insert({
        invitation_id: invitationId,
        guest_id: guestId || null,
        guest_name: name.trim(),
        attendance_status: status,
        guest_count: status === "attending" ? pax : 0,
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (concept === "formal") {
    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-10 text-center text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-5">
          <div data-formal-reveal className="space-y-1.5">
            <div className="leading-none">
              <p className="font-script text-4xl text-[#525B3E]">Konfirmasi</p>
              <p className="-mt-1 font-script text-4xl text-[#525B3E]">
                Kehadiran Anda
              </p>
            </div>
            <p className="px-2 text-xs leading-relaxed text-[#5A5545]">
              Mohon berkenan mengonfirmasi kehadiran Anda sebagai bagian dari
              kebahagiaan yang akan kami rayakan bersama.
            </p>
          </div>

          <div
            data-formal-reveal
            className="relative rounded-3xl bg-[#525B3E] p-6 text-left text-[#F6EAD4] shadow-[0_14px_32px_rgba(62,70,46,0.22)]"
          >
            <FormalBotanicalCluster
              flip
              className="absolute -top-6 -right-4 z-20 h-18 w-18"
            />

            {submitted ? (
              <p className="rounded-xl border border-[#DFC9A6]/50 bg-[#3A422B] p-4 text-center text-xs text-[#F6EAD4]">
                Terima kasih, konfirmasi kehadiran Anda telah tercatat.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="NAMA ANDA"
                  className="w-full rounded-lg border border-[#DFC9A6]/60 bg-transparent px-3.5 py-2.5 text-xs text-[#F6EAD4] placeholder:text-[#F6EAD4]/65 focus:border-[#F6EAD4] focus:outline-none"
                />

                {status === "attending" && (
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={pax}
                    onChange={(e) => setPax(Number(e.target.value))}
                    placeholder="JUMLAH TAMU"
                    className="w-full rounded-lg border border-[#DFC9A6]/60 bg-transparent px-3.5 py-2.5 text-xs text-[#F6EAD4] placeholder:text-[#F6EAD4]/65 focus:border-[#F6EAD4] focus:outline-none"
                  />
                )}

                <div className="space-y-2 pt-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#F6EAD4]">
                    APAKAH ANDA AKAN HADIR?
                  </p>

                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#DFC9A6]/60 px-3.5 py-2.5 text-xs text-[#F6EAD4]">
                    <span>Ya, saya akan hadir</span>
                    <input
                      type="radio"
                      name="formal_rsvp"
                      checked={status === "attending"}
                      onChange={() => setStatus("attending")}
                      className="accent-[#F6EAD4]"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#DFC9A6]/60 px-3.5 py-2.5 text-xs text-[#F6EAD4]">
                    <span>Maaf, tidak bisa hadir</span>
                    <input
                      type="radio"
                      name="formal_rsvp"
                      checked={status === "not_attending"}
                      onChange={() => setStatus("not_attending")}
                      className="accent-[#F6EAD4]"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full rounded-lg bg-[#EFE2CC] py-3 text-[11px] font-bold uppercase tracking-widest text-[#464F33] shadow-xs transition hover:bg-white"
                >
                  {loading ? "MENGIRIM..." : "KONFIRMASI KEHADIRAN"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 py-12 text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div
        data-noir-reveal
        className="relative z-10 mx-auto max-w-sm rounded-3xl border border-[#D4AF37]/45 bg-[#0E0B08]/72 p-7 backdrop-blur-md"
      >
        <div className="text-center">
          <JavaneseGununganOrnament />
          <h2 className="mt-2 font-script text-4xl text-[#D4AF37]">
            Attendance Confirmation
          </h2>
        </div>

        {submitted ? (
          <p className="mt-5 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 p-4 text-center text-xs text-[#F3D88B]">
            Thank you, your attendance confirmation has been recorded.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Lengkap Anda"
              className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#0A0908]/80 px-3.5 py-2.5 text-xs text-[#F5EFE6] focus:outline-none"
            />
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "attending" | "not_attending")
              }
              className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#0A0908]/80 px-3.5 py-2.5 text-xs text-[#F5EFE6] focus:outline-none"
            >
              <option value="attending">Hadir</option>
              <option value="not_attending">Maaf, Berhalangan Hadir</option>
            </select>
            {status === "attending" && (
              <input
                type="number"
                min={1}
                max={10}
                value={pax}
                onChange={(e) => setPax(Number(e.target.value))}
                className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#0A0908]/80 px-3.5 py-2.5 text-xs text-[#F5EFE6] focus:outline-none"
              />
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold-shimmer w-full rounded-full bg-gradient-to-r from-[#C89F3C] to-[#E5C158] py-3 text-xs font-bold uppercase tracking-widest text-[#0A0908] transition hover:brightness-110"
            >
              {loading ? "Mengirim..." : "Kirim Konfirmasi"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
- 11. WISHES SECTION
- ============================================================================ */
export function WishesSection({
  invitationId,
  initialWishes,
  defaultGuestName,
  guestId,
  bgPhoto,
  concept = "adat",
}: {
  invitationId: string;
  initialWishes: WishRecord[];
  defaultGuestName: string;
  guestId?: string;
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  const [wishes, setWishes] = useState<WishRecord[]>(initialWishes);
  const [guestName, setGuestName] = useState(
    defaultGuestName !== "Tamu Undangan" ? defaultGuestName : ""
  );
  const [attendance, setAttendance] = useState<
    "" | "attending" | "not_attending"
  >("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handlePostWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !message.trim()) return;
    setSubmitting(true);

    try {
      const supabase = createClient();

      if (concept === "outdoor" && attendance) {
        await supabase.from("rsvps").insert({
          invitation_id: invitationId,
          guest_id: guestId || null,
          guest_name: guestName.trim(),
          attendance_status: attendance,
          guest_count: attendance === "attending" ? 1 : 0,
        });
      }

      const { data } = await supabase
        .from("wishes")
        .insert({
          invitation_id: invitationId,
          guest_name: guestName.trim(),
          message: message.trim(),
          is_approved: true,
        })
        .select()
        .single();

      if (data) {
        setWishes((prev) => [data as WishRecord, ...prev]);
        setMessage("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (concept === "formal") {
    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-10 text-center text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-5">
          <div data-formal-reveal className="space-y-1.5">
            <h2 className="font-script text-4xl text-[#525B3E]">
              Ucapan &amp; Doa
            </h2>
            <p className="px-2 text-xs leading-relaxed text-[#5A5545]">
              Setiap doa, harapan, dan ucapan yang Anda titipkan akan menjadi
              kenangan berharga dalam perjalanan kami bersama.
            </p>
          </div>

          <div
            data-formal-reveal
            className="relative rounded-3xl bg-[#525B3E] p-6 text-left text-[#F6EAD4] shadow-[0_14px_32px_rgba(62,70,46,0.22)]"
          >
            <FormalBotanicalCluster className="absolute -bottom-6 -left-4 z-20 h-18 w-18" />

            <form onSubmit={handlePostWish} className="space-y-3">
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="NAMA ANDA"
                className="w-full rounded-lg border border-[#DFC9A6]/60 bg-transparent px-3.5 py-2.5 text-xs text-[#F6EAD4] placeholder:text-[#F6EAD4]/65 focus:border-[#F6EAD4] focus:outline-none"
              />
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis ucapan/doa Anda..."
                className="w-full rounded-lg border border-[#DFC9A6]/60 bg-transparent px-3.5 py-2.5 text-xs text-[#F6EAD4] placeholder:text-[#F6EAD4]/65 focus:border-[#F6EAD4] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#EFE2CC] py-3 text-[11px] font-bold uppercase tracking-widest text-[#464F33] shadow-xs transition hover:bg-white"
              >
                {submitting ? "MENGIRIM..." : "KIRIM UCAPAN"}
              </button>
            </form>

            <div className="mt-6 space-y-2.5">
              <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6EAD4]">
                UCAPAN TERBARU
              </p>

              <div className="max-h-56 min-h-[140px] space-y-2.5 overflow-y-auto rounded-xl border border-[#DFC9A6]/50 p-3.5">
                {wishes.length === 0 ? (
                  <p className="py-10 text-center text-[11px] italic text-[#F6EAD4]/75">
                    Belum ada ucapan. Jadilah yang pertama!
                  </p>
                ) : (
                  wishes.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-lg bg-[#3A422B]/80 p-3 text-xs"
                    >
                      <p className="font-semibold text-[#E5D3B3]">
                        {w.guest_name}
                      </p>
                      <p className="mt-1 leading-relaxed text-[#F6EAD4]/95">
                        {w.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    return (
      <section className="relative overflow-hidden bg-[#E8EFF1] px-6 pt-12 pb-16 text-[#3D5563]">
        <CoastalHorizonBackdrop />

        <div className="relative z-10 mx-auto max-w-sm">
          <h2 className="text-center font-display text-xl font-normal uppercase tracking-[0.24em] text-[#5A7787]">
            SEND WISHES
          </h2>

          <form onSubmit={handlePostWish} className="mt-6 space-y-3.5 text-left">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#3D5563]">
                Nama
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Nama"
                className="w-full rounded-lg border border-black/10 bg-white/95 px-3.5 py-2.5 text-xs text-[#2D3E48] placeholder:text-[#9AAAB3] shadow-2xs focus:border-[#5A7787] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#3D5563]">
                Kehadiran
              </label>
              <select
                value={attendance}
                onChange={(e) =>
                  setAttendance(
                    e.target.value as "" | "attending" | "not_attending"
                  )
                }
                className="w-full rounded-lg border border-black/10 bg-white/95 px-3.5 py-2.5 text-xs text-[#2D3E48] shadow-2xs focus:border-[#5A7787] focus:outline-none"
              >
                <option value="">Kehadiran</option>
                <option value="attending">Hadir</option>
                <option value="not_attending">Tidak Hadir</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#3D5563]">
                Komentar atau Ucapan
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Komentar atau Ucapan"
                className="w-full rounded-lg border border-black/10 bg-white/95 px-3.5 py-2.5 text-xs text-[#2D3E48] placeholder:text-[#9AAAB3] shadow-2xs focus:border-[#5A7787] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#5A7787] py-2.5 text-xs font-medium tracking-wide text-white shadow-sm transition hover:bg-[#4B6675]"
            >
              {submitting ? "Mengirim..." : "Kirim"}
            </button>
          </form>

          {wishes.length > 0 && (
            <div className="mt-6 max-h-56 space-y-2.5 overflow-y-auto pr-1 text-left">
              {wishes.map((w) => (
                <div
                  key={w.id}
                  className="rounded-xl bg-white/85 p-3.5 text-xs shadow-2xs backdrop-blur-xs"
                >
                  <p className="font-semibold text-[#5A7787]">{w.guest_name}</p>
                  <p className="mt-1 leading-relaxed text-[#3D5563]">
                    {w.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 py-12 text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div
        data-noir-reveal
        className="relative z-10 mx-auto max-w-sm rounded-3xl border border-[#D4AF37]/45 bg-[#0E0B08]/72 p-7 backdrop-blur-md"
      >
        <div className="text-center">
          <JavaneseGununganOrnament />
          <h2 className="mt-2 font-script text-4xl text-[#D4AF37]">Wishes</h2>
          <p className="text-xs text-[#D4AF37]">Ucapan Selamat &amp; Do&apos;a</p>
        </div>

        <form onSubmit={handlePostWish} className="mt-5 space-y-3">
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Nama Anda"
            className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#0A0908]/80 px-3.5 py-2.5 text-xs text-[#F5EFE6] focus:outline-none"
          />
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan ucapan & doa restu..."
            className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#0A0908]/80 px-3.5 py-2.5 text-xs text-[#F5EFE6] focus:outline-none"
          />
          <button
            type="submit"
            disabled={submitting}
            className="btn-gold-shimmer inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C89F3C] to-[#E5C158] py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0908] transition hover:brightness-110"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{submitting ? "Mengirim..." : "Kirim Ucapan"}</span>
          </button>
        </form>

        <div className="mt-5 max-h-60 space-y-2.5 overflow-y-auto pr-1">
          {wishes.map((w) => (
            <div
              key={w.id}
              className="rounded-2xl border border-[#D4AF37]/25 bg-[#0A0908]/65 p-3.5 text-xs"
            >
              <p className="font-semibold text-[#D4AF37]">{w.guest_name}</p>
              <p className="mt-1 leading-relaxed opacity-90">{w.message}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
- 12. GIFT SECTION
- ============================================================================ */
function BankBadge({ bankName }: { bankName: string }) {
  const upper = bankName.toUpperCase();
  if (upper.includes("BCA")) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2.5 py-1 text-xs font-black tracking-tight text-[#00529C] shadow-xs">
        BCA
      </span>
    );
  }
  if (upper.includes("DANA")) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2.5 py-1 text-xs font-black tracking-tight text-[#118EE9] shadow-xs">
        DANA
      </span>
    );
  }
  if (upper.includes("MANDIRI")) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2.5 py-1 text-xs font-black tracking-tight text-[#003D79] shadow-xs">
        mandiri
      </span>
    );
  }
  if (upper.includes("BNI")) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2.5 py-1 text-xs font-black tracking-tight text-[#F15A23] shadow-xs">
        BNI
      </span>
    );
  }
  if (upper.includes("BRI")) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2.5 py-1 text-xs font-black tracking-tight text-[#00529C] shadow-xs">
        BRI
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md bg-white/80 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#2A1F12] shadow-xs">
      {bankName}
    </span>
  );
}

export function GiftSection({
  giftAccounts,
  bgPhoto,
  concept = "adat",
}: {
  giftAccounts: GiftAccountRecord[];
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"cashless" | "physical" | null>(
    null
  );
  const [formalTab, setFormalTab] = useState<"transfer" | "kado">("transfer");

  const displayAccounts = useMemo(() => {
    if (giftAccounts && giftAccounts.length > 0) {
      return giftAccounts.map((acc) => ({
        id: acc.id,
        provider_type: acc.provider_type,
        bank_name: acc.bank_name,
        account_number: acc.account_number,
        account_holder: acc.account_holder,
      }));
    }

    return [
      {
        id: "default-bca",
        provider_type: "bank" as const,
        bank_name: "Bank BCA",
        account_number: "123-456-7890",
        account_holder: "Mempelai Pria",
      },
      {
        id: "default-dana",
        provider_type: "ewallet" as const,
        bank_name: "DANA",
        account_number: "0812-3456-7890",
        account_holder: "Mempelai Wanita",
      },
    ];
  }, [giftAccounts]);

  const copyNumber = (id: string, num: string) => {
    navigator.clipboard.writeText(num.replace(/[^0-9]/g, "") || num);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (concept === "formal") {
    const bankCards = displayAccounts.filter(
      (a) => a.provider_type !== "gift_address"
    );
    const giftAddresses = displayAccounts.filter(
      (a) => a.provider_type === "gift_address"
    );

    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-10 text-center text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-5">
          <div data-formal-reveal className="space-y-2">
            <h2 className="font-script text-4xl text-[#525B3E]">Gift</h2>
            <p className="px-2 text-xs leading-relaxed text-[#5A5545]">
              Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin
              memberikan tanda kasih untuk kedua mempelai dapat melalui:
            </p>
          </div>

          {/* Tab Switcher TRANSFER BANK | KIRIM KADO */}
          <div
            data-formal-reveal
            className="flex items-center justify-center gap-6 border-b border-[#D5C3A3]/70 pb-2 text-[11px] font-bold uppercase tracking-widest"
          >
            <button
              type="button"
              onClick={() => setFormalTab("transfer")}
              className={`pb-1 transition ${
                formalTab === "transfer"
                  ? "border-b-2 border-[#525B3E] text-[#525B3E]"
                  : "text-[#8D8571]"
              }`}
            >
              TRANSFER BANK
            </button>
            <button
              type="button"
              onClick={() => setFormalTab("kado")}
              className={`pb-1 transition ${
                formalTab === "kado"
                  ? "border-b-2 border-[#525B3E] text-[#525B3E]"
                  : "text-[#8D8571]"
              }`}
            >
              KIRIM KADO
            </button>
          </div>

          {formalTab === "transfer" ? (
            <div data-formal-reveal className="space-y-4">
              {bankCards.map((acc) => (
                <div
                  key={acc.id}
                  className="relative overflow-hidden rounded-2xl border border-[#DFC9A6] p-5 text-left shadow-[0_10px_24px_rgba(62,70,46,0.12)]"
                  style={{
                    background:
                      "linear-gradient(135deg, #FAF3E6 0%, #EFE1C8 60%, #E6D2B2 100%)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-extrabold uppercase tracking-wider text-[#525B3E]">
                      {acc.bank_name}
                    </span>
                    {/* Ikon Chip Kartu */}
                    <div className="h-6 w-8 rounded-md border border-[#B99E72] bg-gradient-to-br from-[#E5CF9E] to-[#C8AA72]" />
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-widest text-[#7A7462]">
                        NOMOR REKENING
                      </p>
                      <p className="font-mono text-base font-bold tracking-wider text-[#3A3629]">
                        {acc.account_number}
                      </p>
                      <p className="mt-1 text-xs text-[#5A5545]">
                        a.n {acc.account_holder}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyNumber(acc.id, acc.account_number)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EFE2CC] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#525B3E] shadow-xs transition hover:bg-[#525B3E] hover:text-[#F6EAD4]"
                    >
                      {copiedId === acc.id ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>TERSALIN</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>SALIN</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div data-formal-reveal className="space-y-3">
              {(giftAddresses.length > 0
                ? giftAddresses
                : [
                    {
                      id: "formal-default-address",
                      provider_type: "gift_address" as const,
                      bank_name: "Alamat Pengiriman Kado",
                      account_number:
                        "Silakan hubungi mempelai untuk detail alamat pengiriman kado",
                      account_holder: "Kedua Mempelai",
                    },
                  ]
              ).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#DFC9A6] bg-[#FAF3E6] p-5 text-left shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#525B3E]">
                    {item.bank_name}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#3A3629]">
                    Penerima: {item.account_holder}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A5545]">
                    {item.account_number}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    const cashlessAccounts = displayAccounts.filter(
      (a) => a.provider_type !== "gift_address"
    );
    const physicalAccounts = displayAccounts.filter(
      (a) => a.provider_type === "gift_address"
    );

    return (
      <section className="relative overflow-hidden bg-[#E8EFF1] px-6 py-12 text-center text-[#3D5563]">
        <div className="mx-auto max-w-sm space-y-5">
          <div className="space-y-2">
            <h2 className="font-script text-4xl text-[#5A7787]">
              Wedding Gift
            </h2>
            <p className="text-xs leading-relaxed text-[#4E6470]">
              Terima kasih telah menambah semangat kegembiraan pernikahan kami
              dengan kehadiran dan hadiah indah Anda.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) => (prev === "cashless" ? null : "cashless"))
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#5A7787] px-6 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#4B6675]"
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Cashless</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) => (prev === "physical" ? null : "physical"))
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#5A7787] px-6 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#4B6675]"
            >
              <Package className="h-3.5 w-3.5" />
              <span>Kirim Kado</span>
            </button>
          </div>

          {activeTab === "cashless" && (
            <div className="space-y-3 pt-1">
              {cashlessAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="rounded-2xl border border-[#5A7787]/20 bg-white/85 p-5 text-left shadow-sm backdrop-blur-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#5A7787]">
                        {acc.bank_name}
                      </p>
                      <p className="font-mono text-sm font-bold text-[#2D3E48]">
                        {acc.account_number}
                      </p>
                      <p className="text-xs text-[#4E6470]">
                        a.n. {acc.account_holder}
                      </p>
                    </div>
                    <BankBadge bankName={acc.bank_name} />
                  </div>

                  <button
                    type="button"
                    onClick={() => copyNumber(acc.id, acc.account_number)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5A7787] py-2 text-xs font-medium text-white transition hover:bg-[#4B6675]"
                  >
                    {copiedId === acc.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Nomor</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "physical" && (
            <div className="space-y-3 pt-1">
              {(physicalAccounts.length > 0
                ? physicalAccounts
                : [
                    {
                      id: "default-address",
                      provider_type: "gift_address" as const,
                      bank_name: "Alamat Pengiriman Kado",
                      account_number:
                        "Silakan hubungi mempelai untuk alamat lengkap",
                      account_holder: "Mempelai Pria & Wanita",
                    },
                  ]
              ).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#5A7787]/20 bg-white/85 p-5 text-left shadow-sm backdrop-blur-md"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5A7787]">
                    {item.bank_name}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#2D3E48]">
                    Penerima: {item.account_holder}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E6470]">
                    {item.account_number}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 py-12 text-center text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div className="relative z-10 mx-auto max-w-sm space-y-5">
        <div data-noir-reveal className="space-y-2">
          <Gift className="mx-auto h-7 w-7 text-[#F5EFE6]" />
          <h2 className="font-script text-4xl text-[#D4AF37]">Love Gift</h2>
          <p className="text-xs leading-relaxed text-[#E5DDD0]">
            Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin
            memberikan tanda kasih untuk kami, dapat melalui:
          </p>
        </div>

        <div className="space-y-4">
          {displayAccounts.map((acc) => (
            <div
              key={acc.id}
              data-noir-reveal
              className="relative overflow-hidden rounded-2xl border-2 border-[#D4AF37] p-5 text-left shadow-[0_12px_32px_rgba(0,0,0,0.75)]"
              style={{
                background:
                  "linear-gradient(135deg, #FBF7EE 0%, #EFE2C8 55%, #E3CFA8 100%)",
              }}
            >
              <div
                className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full border border-[#C89F3C]/25"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-3 -bottom-3 h-20 w-20 rounded-full border border-[#C89F3C]/20"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#5C4934]">
                    {acc.bank_name}
                  </p>
                  <p className="font-mono text-sm font-bold tracking-wide text-[#1E160D]">
                    No. Rekening {acc.account_number}
                  </p>
                  <p className="text-xs font-medium text-[#4A3A28]">
                    a.n. {acc.account_holder}
                  </p>
                </div>

                <BankBadge bankName={acc.bank_name} />
              </div>

              <button
                type="button"
                onClick={() => copyNumber(acc.id, acc.account_number)}
                className="btn-gold-shimmer relative z-10 mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B87D34] via-[#D4AF37] to-[#9E6824] py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110"
              >
                {copiedId === acc.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin Nomor</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
- 13. CLOSING SECTION
- ============================================================================ */
export function ClosingSection({
  invitation,
  closingPhoto,
  concept = "adat",
}: {
  invitation: InvitationRecord;
  closingPhoto: string;
  concept?: ThemeConcept;
}) {
  if (concept === "formal") {
    const groomInitial = invitation.groom_name?.charAt(0)?.toUpperCase() || "D";
    const brideInitial = invitation.bride_name?.charAt(0)?.toUpperCase() || "A";

    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-6 pt-8 pb-0 text-center text-[#3A3629]"
      >
        <div data-formal-reveal className="mx-auto max-w-sm space-y-5">
          <FormalGazeboIllustration className="mx-auto w-full max-w-[270px]" />

          <h2 className="font-display text-4xl font-normal tracking-wide text-[#525B3E]">
            See You
          </h2>

          <p className="px-2 text-[11px] font-medium uppercase leading-relaxed tracking-wider text-[#5A5545]">
            {invitation.closing_message ||
              "MERUPAKAN SUATU KEHORMATAN DAN KEBAHAGIAAN BAGI KAMI APABILA BAPAK/IBU/SAUDARA/I BERKENAN HADIR UNTUK MEMBERIKAN DOA RESTU KEPADA KAMI."}
          </p>

          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#525B3E]">
            TERIMAKASIH
          </p>

          {/* Monogram Besar Tumpang Tindih */}
          <div className="pt-1 font-display text-6xl font-normal tracking-tight text-[#4D563B]">
            <span>{groomInitial}</span>
            <span className="-ml-2 inline-block translate-y-3">
              {brideInitial}
            </span>
          </div>

          <p className="pt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5A5545]">
            {formatIndonesianDate(invitation.wedding_date)}
          </p>
        </div>

        {/* Foto Penutup Pasangan di Bagian Bawah dengan Gradasi Lembut */}
        <div className="relative mx-auto mt-6 max-w-sm overflow-hidden rounded-t-3xl">
          <img
            src={closingPhoto}
            alt={invitation.title}
            className="aspect-[4/3.2] w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #F6EAD4 0%, rgba(246,234,212,0.18) 38%, rgba(78,87,59,0.45) 100%)",
            }}
          />
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    return (
      <section className="relative overflow-hidden bg-[#E8EFF1] px-5 pt-6 pb-20 text-center text-[#3D5563]">
        <CoastalHorizonBackdrop />

        <div className="relative z-10 mx-auto max-w-sm space-y-6">
          <div className="overflow-hidden rounded-2xl shadow-md">
            <img
              src={closingPhoto}
              alt={invitation.title}
              className="aspect-video w-full object-cover object-center"
            />
          </div>

          <div className="space-y-1.5 px-2">
            <p className="text-xs leading-relaxed text-[#4E6470]">
              Dan segala sesuatu Kami ciptakan berpasang-pasangan agar kamu
              mengingat (kebesaran Allah).
            </p>
            <p className="text-xs font-bold italic text-[#354B57]">
              Adz-Dzariyat : 49
            </p>
          </div>

          <div className="mx-auto h-px w-16 bg-[#5A7787]/25" />

          <p className="px-2 text-xs leading-relaxed text-[#4E6470]">
            {invitation.closing_message ||
              "Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan do'a restu kepada kedua mempelai."}
          </p>

          <div className="space-y-1.5 pt-1">
            <p className="text-xs text-[#4E6470]">Kami yang berbahagia,</p>
            <h2 className="font-script text-4xl text-[#5A7787]">
              {invitation.groom_name} &amp; {invitation.bride_name}
            </h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      data-noir-section
      className="relative flex min-h-[75dvh] flex-col items-center justify-end overflow-hidden bg-[#0A0908] px-6 py-14 text-center text-[#F5EFE6]"
    >
      <img
        src={closingPhoto}
        alt={invitation.title}
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0A0908 0%, rgba(10,9,8,0.3) 40%, rgba(10,9,8,0.92) 100%)",
        }}
      />

      <div data-noir-reveal className="relative z-10 max-w-sm space-y-3">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37]">
          Terima Kasih
        </p>
        <p className="text-xs leading-relaxed text-[#E5DDD0]">
          {invitation.closing_message ||
            "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu."}
        </p>
        <h2 className="pt-2 font-script text-4xl text-[#D4AF37]">
          {invitation.groom_name} &amp; {invitation.bride_name}
        </h2>
      </div>
    </section>
  );
}