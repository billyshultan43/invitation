"use client";

import React, { useEffect, useState } from "react";
import { Instagram, Sparkles } from "lucide-react";
import type { EventRecord, InvitationRecord } from "@/types/database";
import { formatIndonesianDate } from "@/lib/utils";
import {
  JavaneseFloralPortraitFrame,
  JavaneseGununganOrnament,
} from "./Ornaments";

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

/* ============================================================================
 * 1. OPENING COVER
 * ============================================================================ */
export function OpeningCover({
  invitation,
  coverPhoto,
  guestName,
  isOpen,
  onOpen,
}: {
  invitation: InvitationRecord;
  coverPhoto: string;
  guestName: string;
  isOpen: boolean;
  onOpen: () => void;
}) {
  if (isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0908]">
      <div className="relative flex h-full w-full max-w-[480px] flex-col items-center justify-between overflow-hidden px-6 py-12 text-center text-[#F5EFE6]">
        <img
          src={coverPhoto}
          alt={invitation.title}
          className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,9,8,0.72) 0%, rgba(10,9,8,0.22) 45%, rgba(10,9,8,0.92) 100%)",
          }}
        />

        <div className="relative z-10 mt-4 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#D4AF37]">
            {invitation.opening_title || "The Wedding of"}
          </p>
          <h1 className="font-display text-4xl font-normal tracking-wide text-[#F5EFE6] sm:text-5xl">
            {invitation.groom_name}{" "}
            <span className="font-script text-4xl text-[#D4AF37]">&amp;</span>{" "}
            {invitation.bride_name}
          </h1>
        </div>

        <div className="relative z-10 w-full max-w-xs space-y-4">
          <div className="rounded-2xl border border-[#D4AF37]/45 bg-[#0E0B08]/68 px-5 py-4 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8AFA2]">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="mt-1.5 font-display text-xl font-medium text-[#F5EFE6]">
              {guestName}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="btn-gold-shimmer inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C89F3C] via-[#E5C158] to-[#B88E2E] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#0A0908] shadow-[0_8px_24px_rgba(212,175,55,0.35)] transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. HERO SECTION (SEAMLESS DARK FADE)
 * ============================================================================ */
export function HeroSection({
  invitation,
  heroPhoto,
}: {
  invitation: InvitationRecord;
  heroPhoto: string;
  isOpen?: boolean;
}) {
  return (
    <section
      data-noir-section
      className="relative flex min-h-[82dvh] flex-col items-center justify-start overflow-hidden bg-[#0A0908] px-6 pt-14 pb-12 text-center text-[#F5EFE6]"
    >
      <img
        src={heroPhoto}
        alt={invitation.title}
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,9,8,0.68) 0%, rgba(10,9,8,0.16) 45%, #0A0908 100%)",
        }}
      />

      <div data-noir-reveal className="relative z-10 space-y-2">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#D4AF37]">
          {invitation.opening_title || "The Wedding of"}
        </p>
        <h2 className="font-display text-4xl font-normal tracking-wide sm:text-5xl">
          {invitation.groom_name}{" "}
          <span className="font-script text-4xl text-[#D4AF37]">&amp;</span>{" "}
          {invitation.bride_name}
        </h2>
        <p className="text-xs uppercase tracking-[0.28em] text-[#F5EFE6]/85">
          {formatIndonesianDate(invitation.wedding_date)}
        </p>
      </div>
    </section>
  );
}

/* ============================================================================
 * 3. INTRO & QUOTE SECTION
 * ============================================================================ */
export function IntroSection({
  invitation,
  coupleCardPhoto,
  bgPhoto,
}: {
  invitation: InvitationRecord;
  coupleCardPhoto: string;
  bgPhoto?: string;
}) {
  const groomInitial = invitation.groom_name?.charAt(0)?.toUpperCase() || "G";
  const brideInitial = invitation.bride_name?.charAt(0)?.toUpperCase() || "B";

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 py-12 text-center text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto || coupleCardPhoto} />

      <div className="relative z-10 mx-auto max-w-sm">
        <div
          data-noir-reveal
          className="rounded-t-[150px] rounded-b-3xl border border-[#D4AF37]/45 bg-[#0E0B08]/72 px-6 pt-8 pb-8 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-md"
        >
          <JavaneseFloralPortraitFrame variant="arch" className="mb-6 w-56">
            <img
              src={coupleCardPhoto}
              alt={invitation.title}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </JavaneseFloralPortraitFrame>

          <p className="font-display text-3xl tracking-[0.25em] text-[#D4AF37]">
            {groomInitial} <span className="font-script text-2xl">&amp;</span>{" "}
            {brideInitial}
          </p>

          <JavaneseGununganOrnament className="my-3" />

          <p className="font-display text-sm italic leading-relaxed text-[#F5EFE6]/90">
            &ldquo;
            {invitation.quote_text ||
              "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya."}
            &rdquo;
          </p>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
            — {invitation.quote_source || "QS. AR-RUM : 21"} —
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 4. COUPLE SECTION
 * ============================================================================ */
export function CoupleSection({
  invitation,
  groomPhoto,
  bridePhoto,
  bgPhoto,
}: {
  invitation: InvitationRecord;
  groomPhoto: string;
  bridePhoto: string;
  bgPhoto?: string;
}) {
  const cardClass =
    "rounded-3xl border border-[#D4AF37]/45 bg-[#0E0B08]/72 p-7 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.6)] transition duration-500 hover:border-[#D4AF37]/80";

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 py-12 text-center text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto || groomPhoto} />

      <div className="relative z-10 mx-auto max-w-sm space-y-6">
        <div data-noir-reveal className="space-y-2">
          <JavaneseGununganOrnament />
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37]">
            We Are Getting Married
          </p>
          <h2 className="font-display text-2xl font-normal">
            Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </h2>
          <p className="text-xs leading-relaxed text-[#B8AFA2]">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang
            Bapak/Ibu/Saudara/i pada pernikahan putra-putri kami:
          </p>
        </div>

        {/* Bride Card */}
        <div data-noir-reveal className={cardClass}>
          <JavaneseFloralPortraitFrame variant="oval" className="w-44">
            <img
              src={bridePhoto}
              alt={invitation.bride_full_name}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </JavaneseFloralPortraitFrame>

          <h3 className="mt-6 font-script text-4xl text-[#D4AF37]">
            {invitation.bride_name}
          </h3>
          <p className="mt-1 font-display text-lg font-semibold uppercase tracking-wider">
            {invitation.bride_full_name}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#B8AFA2]">
            {invitation.bride_child_order || "Putri dari"}
            <br />
            <span className="font-medium text-[#F5EFE6]">
              {invitation.bride_father || "Bapak Mempelai"} &amp;{" "}
              {invitation.bride_mother || "Ibu Mempelai"}
            </span>
          </p>
          {invitation.bride_instagram && (
            <a
              href={`https://instagram.com/${invitation.bride_instagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 py-1.5 text-[11px] font-medium text-[#F3D88B]"
            >
              <Instagram className="h-3 w-3" />
              <span>{invitation.bride_instagram}</span>
            </a>
          )}
        </div>

        <p data-noir-reveal className="font-script text-4xl text-[#D4AF37]">
          &amp;
        </p>

        {/* Groom Card */}
        <div data-noir-reveal className={cardClass}>
          <JavaneseFloralPortraitFrame variant="oval" className="w-44">
            <img
              src={groomPhoto}
              alt={invitation.groom_full_name}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </JavaneseFloralPortraitFrame>

          <h3 className="mt-6 font-script text-4xl text-[#D4AF37]">
            {invitation.groom_name}
          </h3>
          <p className="mt-1 font-display text-lg font-semibold uppercase tracking-wider">
            {invitation.groom_full_name}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#B8AFA2]">
            {invitation.groom_child_order || "Putra dari"}
            <br />
            <span className="font-medium text-[#F5EFE6]">
              {invitation.groom_father || "Bapak Mempelai"} &amp;{" "}
              {invitation.groom_mother || "Ibu Mempelai"}
            </span>
          </p>
          {invitation.groom_instagram && (
            <a
              href={`https://instagram.com/${invitation.groom_instagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 py-1.5 text-[11px] font-medium text-[#F3D88B]"
            >
              <Instagram className="h-3 w-3" />
              <span>{invitation.groom_instagram}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 5. LOVE STORY SECTION — ARCH CONTAINER & DOUBLE-BORDERED CARDS
 * ============================================================================ */
export function StorySection({
  invitation,
  couplePhoto,
  bgPhoto,
}: {
  invitation: InvitationRecord;
  couplePhoto?: string;
  bgPhoto?: string;
}) {
  const stories = Array.isArray(invitation.love_story)
    ? invitation.love_story
    : [];

  if (stories.length === 0) return null;

  const topPhoto = couplePhoto || bgPhoto;

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-5 py-12 text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div className="relative z-10 mx-auto max-w-sm">
        {/* Bingkai Kubah Utama (Outer Arch Card) */}
        <div
          data-noir-reveal
          className="rounded-t-[165px] rounded-b-3xl border border-[#D4AF37]/50 bg-[#0E0B08]/78 px-4 pt-5 pb-7 shadow-[0_16px_44px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          {/* Foto Berdua di Puncak Kubah */}
          {topPhoto && (
            <div className="relative mx-auto aspect-[4/3.6] w-full overflow-hidden rounded-t-[145px] rounded-b-2xl border border-[#D4AF37]/45">
              <img
                src={topPhoto}
                alt={invitation.title}
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(14,11,8,0.94) 100%)",
                }}
              />
            </div>
          )}

          {/* Gunungan & Judul Love Story */}
          <div className={`${topPhoto ? "-mt-9" : ""} relative z-10 text-center`}>
            <JavaneseGununganOrnament />
            <h2 className="mt-1 font-script text-4xl text-[#D4AF37]">
              Love Story
            </h2>
          </div>

          {/* Daftar Kartu Cerita Berbingkai Ganda */}
          <div className="mt-5 space-y-3.5">
            {stories.map((item, idx) => (
              <div
                key={idx}
                data-noir-reveal
                className="rounded-2xl border border-[#D4AF37]/45 bg-[#0A0806]/70 p-1 shadow-md transition duration-500 hover:border-[#D4AF37]/80"
              >
                <div className="rounded-xl border border-[#D4AF37]/25 px-4 py-4 text-left">
                  <h3 className="font-display text-base font-semibold uppercase tracking-wider text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#E5DDD0]/90">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 6. COUNTDOWN SECTION
 * ============================================================================ */
export function CountdownSection({
  invitation,
  primaryEvent,
  bgPhoto,
}: {
  invitation: InvitationRecord;
  primaryEvent?: EventRecord;
  bgPhoto?: string;
}) {
  const targetDateStr = primaryEvent?.event_date || invitation.wedding_date;

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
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

  const boxes = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-6 py-12 text-center text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div className="relative z-10 mx-auto max-w-sm space-y-5">
        <div data-noir-reveal>
          <JavaneseGununganOrnament />
          <h2 className="mt-2 font-script text-4xl text-[#D4AF37]">
            Save The Date
          </h2>
        </div>

        <div data-noir-reveal className="grid grid-cols-4 gap-2.5">
          {boxes.map((b) => (
            <div
              key={b.label}
              className="rounded-2xl border border-[#D4AF37]/55 bg-[#0E0B08]/72 py-3.5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]"
            >
              <p className="font-display text-2xl font-bold text-[#D4AF37]">
                {String(b.value).padStart(2, "0")}
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#B8AFA2]">
                {b.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}