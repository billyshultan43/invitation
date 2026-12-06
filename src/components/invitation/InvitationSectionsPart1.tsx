"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CalendarPlus,
  Heart,
  Instagram,
  Mail,
  Sparkles,
} from "lucide-react";
import type { EventRecord, InvitationRecord } from "@/types/database";
import type { ThemeConcept } from "@/types/theme";
import {
  JavaneseFloralPortraitFrame,
  JavaneseGununganOrnament,
} from "./Ornaments";

const INDONESIAN_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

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

export function CoastalHorizonBackdrop({}: {
  photoUrl?: string;
  showShoreline?: boolean;
  photoOpacity?: string;
  shorelineHeight?: string;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background:
          "linear-gradient(180deg, #E6EEF0 0%, #F2EFE9 55%, #E4ECEF 100%)",
      }}
    />
  );
}

/* ============================================================================
- DEKORASI & ORNAMEN KHUSUS KONSEP FORMAL (OLIVE VELVET & CREAM PARCHMENT)
- ============================================================================ */
export function FormalBotanicalCluster({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 140 130"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_8px_12px_rgba(32,38,22,0.28)] ${
        flip ? "-scale-x-100" : ""
      } ${className}`}
    >
      <defs>
        <radialGradient id="roseOliveGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#8E9B77" />
          <stop offset="55%" stopColor="#556141" />
          <stop offset="100%" stopColor="#2F3722" />
        </radialGradient>
        <radialGradient id="roseCreamGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FBF1E1" />
          <stop offset="65%" stopColor="#DEC5A3" />
          <stop offset="100%" stopColor="#9B7E5C" />
        </radialGradient>
      </defs>

      {/* Ranting & Dedaunan Lapis Belakang */}
      <path
        d="M52 78 C22 72, 6 48, 14 22 C34 26, 48 48, 52 78 Z"
        fill="#444F33"
      />
      <path
        d="M74 76 C104 66, 124 42, 116 18 C94 24, 78 46, 74 76 Z"
        fill="#586444"
      />
      <path
        d="M42 88 C14 92, 2 76, 8 56 C26 58, 38 72, 42 88 Z"
        fill="#343C26"
      />
      <path
        d="M88 88 C116 92, 128 76, 122 56 C104 58, 92 72, 88 88 Z"
        fill="#3F482F"
      />
      <path
        d="M66 98 Q44 56 26 20 M68 98 Q92 54 108 22"
        stroke="#BFA988"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Bunga Mawar Kiri Atas */}
      <g transform="translate(42, 58)">
        <circle r="19" fill="url(#roseOliveGrad)" />
        <path
          d="M-15 -5 C-17 -16, 1 -20, 10 -12 C18 -5, 16 12, 5 16 C-6 19, -16 9, -15 -5 Z"
          fill="#626E4D"
        />
        <circle r="11" fill="#889572" />
        <circle r="7.5" fill="url(#roseCreamGrad)" />
        <circle r="3.2" fill="#A98863" />
      </g>

      {/* Bunga Mawar Kanan Atas */}
      <g transform="translate(84, 52)">
        <circle r="17" fill="url(#roseOliveGrad)" />
        <path
          d="M-13 -4 C-14 -14, 2 -17, 9 -10 C15 -4, 14 10, 4 13 C-5 16, -14 7, -13 -4 Z"
          fill="#6E7B58"
        />
        <circle r="9.5" fill="#9AA684" />
        <circle r="6" fill="url(#roseCreamGrad)" />
        <circle r="2.6" fill="#B2916C" />
      </g>

      {/* Bunga Mawar Utama Tengah-Bawah */}
      <g transform="translate(66, 80)">
        <circle r="21" fill="url(#roseOliveGrad)" />
        <path
          d="M-16 -6 C-18 -18, 2 -22, 12 -13 C20 -6, 18 14, 5 18 C-7 21, -18 10, -16 -6 Z"
          fill="#5B6747"
        />
        <circle r="12.5" fill="#7D8A68" />
        <circle r="8.2" fill="url(#roseCreamGrad)" />
        <circle r="3.6" fill="#A4835E" />
      </g>
    </svg>
  );
}

function FormalOliveLily({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_10px_16px_rgba(28,34,18,0.32)] ${className}`}
    >
      {/* Tangkai & Bunga Kecil Krem/Putih di Belakang */}
      <path
        d="M42 94 Q56 44 82 12 M50 90 Q84 50 116 32 M44 84 Q24 44 26 14"
        stroke="#CDB99A"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {[
        [82, 12],
        [72, 24],
        [92, 20],
        [116, 32],
        [102, 40],
        [26, 14],
        [34, 28],
        [52, 22],
      ].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx}, ${cy})`}>
          <circle r="4" fill="#FBF2E3" />
          <circle r="1.4" fill="#7E6B52" />
        </g>
      ))}

      {/* Kelopak Bunga Lily Besar Bernuansa Olive */}
      <g transform="translate(68, 76)">
        <path
          d="M0 0 C-16 -28, -12 -54, 0 -62 C12 -54, 16 -28, 0 0 Z"
          fill="#4A5537"
        />
        <path
          d="M0 0 C22 -22, 48 -26, 58 -16 C50 -2, 26 10, 0 0 Z"
          fill="#5E6B49"
        />
        <path
          d="M0 0 C24 12, 38 34, 34 50 C18 46, 4 26, 0 0 Z"
          fill="#3C462B"
        />
        <path
          d="M0 0 C-10 28, -30 44, -44 42 C-40 24, -22 10, 0 0 Z"
          fill="#4E5A3B"
        />
        <path
          d="M0 0 C-28 -8, -48 -26, -52 -40 C-36 -42, -16 -24, 0 0 Z"
          fill="#374027"
        />
        <path
          d="M0 0 V-44 M0 0 L40 -12 M0 0 L24 36 M0 0 L-30 28 M0 0 L-36 -26"
          stroke="#98A482"
          strokeWidth="1.1"
          opacity="0.75"
        />
        <circle r="5.5" fill="#DECBA9" />
        <circle r="2.4" fill="#3D462D" />
      </g>
    </svg>
  );
}

function FormalSilkDrape({
  className = "",
  variant = "left",
}: {
  className?: string;
  variant?: "left" | "right";
}) {
  if (variant === "right") {
    return (
      <svg
        viewBox="0 0 110 210"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none drop-shadow-[0_12px_20px_rgba(40,45,32,0.22)] ${className}`}
      >
        <defs>
          <linearGradient id="silkRightGrad" x1="0%" y1="0%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor="#ECEFF2" />
            <stop offset="65%" stopColor="#B8C0C8" />
            <stop offset="100%" stopColor="#F8F9FA" />
          </linearGradient>
        </defs>
        <path
          d="M6 12 C48 26, 92 62, 88 106 C84 142, 42 162, 54 198 C28 190, 14 160, 10 124 C6 84, 2 46, 6 12 Z"
          fill="url(#silkRightGrad)"
        />
        <path
          d="M14 28 C52 46, 68 82, 56 122 C46 150, 28 168, 36 190"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          opacity="0.92"
        />
        <path
          d="M10 52 C38 72, 48 104, 34 142"
          stroke="#8E97A0"
          strokeWidth="2"
          opacity="0.6"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 130 270"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_12px_22px_rgba(40,45,32,0.24)] ${className}`}
    >
      <defs>
        <linearGradient id="silkLeftGrad" x1="0%" y1="0%" x2="100%" y2="55%">
          <stop offset="0%" stopColor="#C4CBD2" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#D4D9DE" />
          <stop offset="100%" stopColor="#9FA7B0" />
        </linearGradient>
      </defs>
      <path
        d="M106 8 C62 24, 22 64, 24 116 C26 160, 54 192, 40 248 C66 264, 88 254, 96 228 C104 180, 102 92, 106 8 Z"
        fill="url(#silkLeftGrad)"
      />
      <path
        d="M84 26 C50 54, 40 98, 52 150 C62 188, 60 220, 52 248"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        opacity="0.95"
      />
      <path
        d="M66 50 C42 82, 36 124, 46 172"
        stroke="#8E97A0"
        strokeWidth="2.2"
        opacity="0.6"
      />
    </svg>
  );
}

function FormalButterfly({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_4px_6px_rgba(38,44,26,0.24)] ${className}`}
    >
      {/* Sayap Kiri */}
      <path
        d="M31 28 C20 10, 4 8, 6 22 C8 30, 18 32, 31 28 Z"
        fill="#5D6849"
        stroke="#2E3522"
        strokeWidth="1.2"
      />
      <path
        d="M31 29 C18 32, 10 42, 18 48 C25 51, 30 40, 31 29 Z"
        fill="#8E9877"
        stroke="#2E3522"
        strokeWidth="1.1"
      />
      <circle cx="15" cy="20" r="3" fill="#F3E6D0" opacity="0.85" />
      <circle cx="20" cy="40" r="2.2" fill="#F3E6D0" opacity="0.8" />

      {/* Sayap Kanan */}
      <path
        d="M33 28 C44 10, 60 8, 58 22 C56 30, 46 32, 33 28 Z"
        fill="#5D6849"
        stroke="#2E3522"
        strokeWidth="1.2"
      />
      <path
        d="M33 29 C46 32, 54 42, 46 48 C39 51, 34 40, 33 29 Z"
        fill="#8E9877"
        stroke="#2E3522"
        strokeWidth="1.1"
      />
      <circle cx="49" cy="20" r="3" fill="#F3E6D0" opacity="0.85" />
      <circle cx="44" cy="40" r="2.2" fill="#F3E6D0" opacity="0.8" />

      {/* Badan & Antena */}
      <rect x="30.5" y="18" width="3" height="20" rx="1.5" fill="#2E3522" />
      <path
        d="M31 18 Q27 11 23 10 M33 18 Q37 11 41 10"
        stroke="#2E3522"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FormalAntiqueKey({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 100"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_6px_10px_rgba(40,36,26,0.24)] ${className}`}
    >
      {/* Rumbai Tali Olive dari Kepala Kunci */}
      <path d="M26 42 L18 16" stroke="#687254" strokeWidth="2" />
      <path d="M18 17 L8 2 L28 4 Z" fill="#545E41" />
      <path
        d="M12 5 L17 17 M18 3 L18 17 M24 5 L19 17"
        stroke="#363E28"
        strokeWidth="1"
      />

      {/* Kunci Antik */}
      <g transform="rotate(14 42 52)">
        <circle
          cx="26"
          cy="52"
          r="13"
          stroke="#C5B598"
          strokeWidth="3.6"
          fill="#F5EAD6"
        />
        <circle cx="26" cy="52" r="6" stroke="#9C8C70" strokeWidth="1.4" />
        <rect x="38" y="49.5" width="52" height="5" rx="2.5" fill="#C5B598" />
        <path d="M74 54.5 V65 H80 V59 H85 V66 H90 V54.5" fill="#B2A285" />
      </g>
    </svg>
  );
}

function FormalWaxSeal({
  initials,
  className = "",
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#E3E4E2] bg-gradient-to-br from-[#D8D9D7] via-[#BFC1BE] to-[#9FA29E] shadow-[0_5px_12px_rgba(32,36,24,0.34)] ${className}`}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#8A8D89]/70 bg-[#C7C9C6]/60 font-display text-[11px] font-semibold tracking-tighter text-[#555952]">
        {initials}
      </div>
    </div>
  );
}

/* ============================================================================
- 1. OPENING COVER
- ============================================================================ */
export function OpeningCover({
  invitation,
  coverPhoto,
  guestName,
  isOpen,
  onOpen,
  concept = "adat",
}: {
  invitation: InvitationRecord;
  coverPhoto: string;
  guestName: string;
  isOpen: boolean;
  onOpen: () => void;
  concept?: ThemeConcept;
}) {
  const [openingEnvelope, setOpeningEnvelope] = useState(false);

  if (isOpen) return null;

  if (concept === "formal") {
    const groomInitial = invitation.groom_name?.charAt(0)?.toUpperCase() || "D";
    const brideInitial = invitation.bride_name?.charAt(0)?.toUpperCase() || "A";

    const triggerOpen = () => {
      if (openingEnvelope) return;
      setOpeningEnvelope(true);
      window.setTimeout(() => {
        onOpen();
      }, 650);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F6E6C6]">
        <div
          className="relative flex h-full w-full max-w-[480px] flex-col items-center justify-between overflow-hidden px-6 py-10 text-center text-[#3A3629]"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, #FAF0DA 0%, #F5E2BE 65%, #EDD4A6 100%)",
          }}
        >
          {/* Watermark Inisial Besar di Latar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 select-none font-display text-[130px] leading-none text-[#E5D3B2]/75"
          >
            <span className="-ml-8 block">{groomInitial}</span>
            <span className="ml-10 -mt-10 block">{brideInitial}</span>
          </div>

          {/* Header Tipografi */}
          <div className="relative z-10 mt-6 space-y-0.5">
            <p className="font-script text-4xl text-[#4A4637]">You&apos;re</p>
            <h1 className="font-display text-3xl font-normal uppercase tracking-[0.22em] text-[#4A4637]">
              INVITED
            </h1>
          </div>

          {/* Amplop Beludru Olive 3D dengan Segel Lilin */}
          <div
            onClick={triggerOpen}
            className="group relative z-10 my-4 w-[270px] cursor-pointer select-none"
            style={{ perspective: "1000px" }}
          >
            <FormalBotanicalCluster className="animate-formal-sway absolute -bottom-7 -left-8 z-20 h-24 w-24" />
            <FormalBotanicalCluster
              flip
              className="animate-formal-sway absolute -bottom-7 -right-8 z-20 h-24 w-24"
            />

            {/* Rumbai Tali Segel */}
            <div
              aria-hidden="true"
              className="absolute -bottom-11 left-12 z-20 flex flex-col items-center"
            >
              <div className="h-6 w-[2px] bg-[#6E755B]" />
              <div className="h-6 w-2.5 rounded-b-full bg-gradient-to-b from-[#6E755B] to-[#3E452E]" />
            </div>

            {/* Badan Amplop Olive Velvet */}
            <div className="relative h-[182px] w-full rounded-xl bg-gradient-to-br from-[#616C4B] via-[#4E583B] to-[#3D462D] shadow-[0_18px_38px_rgba(62,70,46,0.34)] transition duration-500 group-hover:scale-[1.02]">
              <svg
                viewBox="0 0 270 182"
                className="absolute inset-0 h-full w-full rounded-xl"
                aria-hidden="true"
              >
                <path
                  d="M0 182 L135 92 L270 182 Z"
                  fill="#465034"
                  opacity="0.9"
                />
                <path
                  d="M0 0 L122 96 L0 182 Z"
                  fill="#586243"
                  opacity="0.65"
                />
                <path
                  d="M270 0 L148 96 L270 182 Z"
                  fill="#434C32"
                  opacity="0.7"
                />
              </svg>

              {/* Tutup Segitiga Atas Amplop (Berputar 3D saat dibuka) */}
              <div
                className="absolute inset-x-0 top-0 h-[106px] origin-top transition-transform duration-700 ease-out"
                style={{
                  transform: openingEnvelope
                    ? "rotateX(180deg)"
                    : "rotateX(0deg)",
                }}
              >
                <svg
                  viewBox="0 0 270 106"
                  className="h-full w-full drop-shadow-[0_6px_8px_rgba(25,30,18,0.28)]"
                  aria-hidden="true"
                >
                  <path
                    d="M0 6 Q0 0 8 0 H262 Q270 0 270 6 L142 100 Q135 105 128 100 Z"
                    fill="#596344"
                  />
                </svg>
              </div>

              {/* Segel Lilin Perak di Tengah */}
              <div
                className={`absolute top-[74px] left-1/2 z-20 -translate-x-1/2 transition-opacity duration-300 ${
                  openingEnvelope ? "opacity-0" : "opacity-100"
                }`}
              >
                <FormalWaxSeal initials={`${groomInitial}&${brideInitial}`} />
              </div>
            </div>
          </div>

          {/* Sapaan Tamu & Tombol LET'S OPEN */}
          <div className="relative z-10 mb-4 space-y-3">
            <p className="text-xs font-medium text-[#5A5545]">Dear,</p>
            <p className="font-display text-2xl font-semibold text-[#3A3629]">
              {guestName}
            </p>
            <p className="text-[10px] text-[#7A7462]">
              We apologize if there is any misspelling of name or title.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={triggerOpen}
                className="inline-flex items-center justify-center rounded-full bg-[#4F593C] px-8 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6EAD4] shadow-[0_8px_20px_rgba(79,89,60,0.32)] transition hover:bg-[#3E462E] active:scale-95"
              >
                LET&apos;S OPEN
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (concept === "outdoor") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#E8EFF1]">
        <div className="relative flex h-full w-full max-w-[480px] flex-col items-center justify-center overflow-hidden px-6 py-10 text-center text-[#3D5563]">
          <CoastalHorizonBackdrop />

          <div className="relative z-10 flex flex-col items-center space-y-5">
            <div className="h-48 w-36 overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white shadow-md">
              <img
                src={coverPhoto}
                alt={invitation.title}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#5A7787]">
                {invitation.opening_title || "THE WEDDING OF"}
              </p>
              <h1 className="font-display text-3xl font-normal uppercase tracking-[0.08em] text-[#5A7787] sm:text-4xl">
                {invitation.groom_name} &amp; {invitation.bride_name}
              </h1>
            </div>

            <div className="space-y-0.5 pt-1">
              <p className="text-xs text-[#5A7787]">Kepada Yth.</p>
              <p className="text-xs text-[#5A7787]">Bapak/Ibu/Saudara/i</p>
              <p className="pt-1 text-base font-bold text-[#354B57]">
                {guestName}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5A7787] px-7 py-2.5 text-xs font-medium tracking-wide text-white shadow-[0_8px_20px_rgba(90,119,135,0.28)] transition hover:bg-[#4B6675]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open Invitation</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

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
- 2. HERO SECTION
- ============================================================================ */
export function HeroSection({
  invitation,
  heroPhoto,
  concept = "adat",
}: {
  invitation: InvitationRecord;
  heroPhoto: string;
  isOpen?: boolean;
  concept?: ThemeConcept;
}) {
  if (concept === "formal") {
    const groomInitial = invitation.groom_name?.charAt(0)?.toUpperCase() || "D";
    const brideInitial = invitation.bride_name?.charAt(0)?.toUpperCase() || "A";

    const parsedDate = new Date(invitation.wedding_date);
    const validDate = Number.isNaN(parsedDate.getTime())
      ? new Date(2027, 8, 22)
      : parsedDate;
    const dayNum = String(validDate.getDate());
    const monthName = INDONESIAN_MONTHS[validDate.getMonth()] || "September";
    const yearNum = String(validDate.getFullYear());

    return (
      <section
        data-formal-section
        className="relative overflow-hidden px-4 pt-8 pb-10 text-center text-[#3A3629]"
        style={{
          background:
            "radial-gradient(circle at 50% 32%, #FAF0DA 0%, #F5E3C0 68%, #EDD5A7 100%)",
        }}
      >
        <style>{`
          @keyframes formalButterflyFlutter {
            0%, 100% { transform: translateY(0px) rotate(-6deg) scaleX(1); }
            25% { transform: translateY(-4px) rotate(-2deg) scaleX(0.84); }
            50% { transform: translateY(-7px) rotate(4deg) scaleX(1); }
            75% { transform: translateY(-3px) rotate(-1deg) scaleX(0.86); }
          }
          @keyframes formalHeartPulse {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-5px) scale(1.12); }
          }
          .animate-formal-butterfly {
            animation: formalButterflyFlutter 3.6s ease-in-out infinite;
          }
          .animate-formal-heart {
            animation: formalHeartPulse 3.2s ease-in-out infinite;
          }
        `}</style>

        {/* Hati Kecil Coral-Pink Mengambang */}
        <Heart
          aria-hidden="true"
          className="animate-formal-heart pointer-events-none absolute top-4 left-6 h-3.5 w-3.5 -rotate-12 fill-[#EE6B77] text-[#EE6B77]"
        />
        <Heart
          aria-hidden="true"
          className="animate-formal-heart pointer-events-none absolute top-2 right-12 h-3 w-3 rotate-12 fill-[#EE6B77] text-[#EE6B77]"
          style={{ animationDelay: "0.8s" }}
        />
        <Heart
          aria-hidden="true"
          className="animate-formal-heart pointer-events-none absolute bottom-32 left-3 z-30 h-3 w-3 -rotate-12 fill-[#EE6B77] text-[#EE6B77]"
          style={{ animationDelay: "1.4s" }}
        />
        <Heart
          aria-hidden="true"
          className="animate-formal-heart pointer-events-none absolute right-5 bottom-24 z-30 h-3.5 w-3.5 rotate-12 fill-[#EE6B77] text-[#EE6B77]"
          style={{ animationDelay: "2s" }}
        />

        {/* Kupu-Kupu Kanan Atas */}
        <FormalButterfly className="animate-formal-butterfly absolute top-7 right-6 z-30 h-11 w-12 rotate-12" />

        <div className="relative mx-auto max-w-[360px]">
          {/* KOMPOSISI AMPLOP TERBUKA + KAIN SUTRA + KARTU ARCH */}
          <div data-formal-reveal className="relative mx-auto pt-2">
            {/* Kain Sutra Putih-Perak Kiri */}
            <FormalSilkDrape
              variant="left"
              className="animate-formal-sway absolute top-14 -left-4 z-10 h-60 w-24"
            />

            {/* Kain Sutra Putih-Perak Kanan */}
            <FormalSilkDrape
              variant="right"
              className="animate-formal-sway absolute top-48 -right-3 z-10 h-44 w-20"
            />

            {/* Segitiga Tutup Amplop Olive dengan Liner Bunga Klasik Rapat */}
            <div className="relative z-10 mx-auto h-[132px] w-[264px]">
              <svg
                viewBox="0 0 264 132"
                className="h-full w-full drop-shadow-[0_8px_16px_rgba(45,52,32,0.18)]"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="envelopeFloralLiner"
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="36" height="36" fill="#F6E9D2" />
                    <path
                      d="M2 34 Q14 20 28 8 M8 28 Q20 24 34 28 M14 18 Q8 10 4 2 M20 14 Q28 8 34 4"
                      stroke="#584836"
                      strokeWidth="1.15"
                      fill="none"
                    />
                    <ellipse
                      cx="12"
                      cy="24"
                      rx="3.6"
                      ry="1.6"
                      transform="rotate(-35 12 24)"
                      fill="#5A6647"
                    />
                    <ellipse
                      cx="24"
                      cy="14"
                      rx="3.6"
                      ry="1.6"
                      transform="rotate(28 24 14)"
                      fill="#5A6647"
                    />
                    <circle cx="28" cy="8" r="3.4" fill="#E6C2A2" />
                    <circle cx="28" cy="8" r="1.3" fill="#544434" />
                    <circle cx="10" cy="8" r="3.1" fill="#F2D7BC" />
                    <circle cx="10" cy="8" r="1.2" fill="#544434" />
                    <circle cx="30" cy="26" r="3" fill="#DFB796" />
                    <circle cx="30" cy="26" r="1.1" fill="#544434" />
                    <circle cx="16" cy="20" r="2.8" fill="#F7E3CD" />
                  </pattern>
                </defs>

                {/* Bingkai Luar Tutup Segitiga Olive */}
                <path
                  d="M2 132 L126 10 Q132 4 138 10 L262 132 Z"
                  fill="#495336"
                />
                {/* Liner Motif Bunga di Bagian Dalam Tutup */}
                <path
                  d="M12 132 L132 18 L252 132 Z"
                  fill="url(#envelopeFloralLiner)"
                />
              </svg>
            </div>

            {/* Badan Persegi Amplop Olive Velvet */}
            <div className="relative z-10 mx-auto -mt-1 h-[155px] w-[264px] bg-gradient-to-b from-[#4B5538] via-[#424B31] to-[#39412A] shadow-[0_14px_28px_rgba(40,46,28,0.24)]">
              <div className="absolute inset-x-0 top-14 h-px bg-black/15" />
            </div>

            {/* Bunga Lily Olive di Sudut Kanan Atas Amplop */}
            <FormalOliveLily
              data-formal-float
              className="absolute top-22 -right-2 z-30 h-28 w-28"
            />

            {/* Ranting Kecil di Sudut Kiri Atas Amplop */}
            <FormalBotanicalCluster className="absolute top-24 -left-3 z-20 h-16 w-16 -rotate-12 opacity-90" />

            {/* KARTU ARCH BERBINGKAI ROSE-GOLD DENGAN SEGEL LILIN PERAK */}
            <div className="relative z-20 -mt-32 mx-auto w-[212px]">
              {/* Segel Lilin Perak di Puncak Lengkungan */}
              <FormalWaxSeal
                initials={`${groomInitial}&${brideInitial}`}
                className="absolute -top-6 left-1/2 z-30 -translate-x-1/2"
              />

              {/* Bingkai Rose-Gold / Blush-Champagne */}
              <div
                className="rounded-t-full rounded-b-xs p-[6px] shadow-[0_14px_30px_rgba(52,44,34,0.22)]"
                style={{
                  background:
                    "linear-gradient(145deg, #ECCBC0 0%, #D3A494 48%, #E5C1B4 100%)",
                }}
              >
                <div className="rounded-t-full border border-[#B98E7E]/55 bg-[#FAF6F0] px-4 pt-12 pb-12">
                  <p className="text-[11px] font-medium tracking-wide text-[#6B6558]">
                    {invitation.opening_title || "The Wedding of"}
                  </p>
                  <h2 className="mt-4 font-script text-[40px] leading-[1.08] text-[#434C32]">
                    {invitation.groom_name}
                    <span className="my-1 block font-script text-3xl text-[#4E573B]">
                      &amp;
                    </span>
                    {invitation.bride_name}
                  </h2>
                </div>
              </div>

              {/* Rangkaian Bunga Olive-Cream di Kiri Tengah Kartu */}
              <FormalBotanicalCluster
                data-formal-float
                className="absolute top-24 -left-12 z-30 h-24 w-24"
              />

              {/* Rangkaian Bunga Olive-Cream di Kanan Tengah Kartu */}
              <FormalBotanicalCluster
                data-formal-float
                flip
                className="absolute top-28 -right-10 z-30 h-20 w-20"
              />
            </div>
          </div>

          {/* KUNCI ANTIK + KUPU-KUPU KIRI TENGAH */}
          <div className="relative z-30 -mt-14 flex items-center justify-between px-1 pointer-events-none">
            <div className="flex items-center -ml-2">
              <FormalAntiqueKey className="animate-formal-sway h-20 w-20" />
              <FormalButterfly className="animate-formal-butterfly -ml-4 -mt-3 h-9 w-10 -rotate-12" />
            </div>
            <FormalButterfly className="animate-formal-butterfly mr-1 -mt-2 h-8 w-9 rotate-12" />
          </div>

          {/* BARIS BAWAH: LENCANA TANGGAL BULAT (KIRI) & BINGKAI MONOGRAM PERSEGI (KANAN) */}
          <div
            data-formal-reveal
            className="relative z-30 -mt-2 flex items-start justify-between px-2"
          >
            {/* Lencana Lingkaran Tanggal Olive + Tali Rumbai Panjang */}
            <div className="relative flex flex-col items-center">
              <div
                data-formal-float
                className="relative flex h-[118px] w-[118px] flex-col items-center justify-center rounded-full border-[4px] border-[#E4C9B8] bg-[#485235] p-1.5 shadow-[0_12px_24px_rgba(48,54,34,0.28)]"
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#DFC9A6]/55 text-[#FAF2E4]">
                  <span className="font-display text-lg font-semibold leading-none">
                    {dayNum}
                  </span>
                  <span className="my-1 font-script text-2xl leading-none">
                    {monthName}
                  </span>
                  <span className="font-display text-base font-medium leading-none tracking-wide">
                    {yearNum}
                  </span>
                </div>

                {/* Bunga Kecil di Sisi Kanan Lingkaran Tanggal */}
                <FormalBotanicalCluster
                  flip
                  className="absolute -top-2 -right-8 z-20 h-16 w-16"
                />
              </div>

              {/* Tali Rumbai Panjang di Bawah Lencana Tanggal */}
              <div
                aria-hidden="true"
                className="flex flex-col items-center -mt-0.5"
              >
                <div className="h-7 w-[2.5px] bg-gradient-to-b from-[#667052] to-[#3E462E]" />
                <div className="h-2 w-2.5 rounded-full bg-[#4D573A]" />
                <div className="h-7 w-3 rounded-b-full bg-gradient-to-b from-[#5A6546] via-[#454E34] to-[#2F3623]" />
              </div>
            </div>

            {/* Bingkai Ukir Klasik Persegi dengan Monogram Inisial */}
            <div className="relative mt-5">
              {/* Rangkaian Bunga di Sudut Kiri Atas Bingkai Monogram */}
              <FormalBotanicalCluster
                data-formal-float
                className="absolute -top-11 -left-8 z-30 h-22 w-22"
              />

              <div
                data-formal-float
                className="relative h-[116px] w-[116px] rounded-md border-[6px] border-[#DFCCB0] bg-[#4A5437] p-1.5 shadow-[0_12px_26px_rgba(48,54,34,0.28)]"
                style={{
                  boxShadow:
                    "0 12px 26px rgba(48,54,34,0.28), inset 0 0 0 2px #9E8B6E",
                }}
              >
                {/* Sudut-Sudut Ukir Bingkai */}
                <span className="absolute -top-2 -left-2 h-3.5 w-3.5 rounded-full border-2 border-[#C2AE8E] bg-[#F5E6CA]" />
                <span className="absolute -top-2 -right-2 h-3.5 w-3.5 rounded-full border-2 border-[#C2AE8E] bg-[#F5E6CA]" />
                <span className="absolute -bottom-2 -left-2 h-3.5 w-3.5 rounded-full border-2 border-[#C2AE8E] bg-[#F5E6CA]" />
                <span className="absolute -bottom-2 -right-2 h-3.5 w-3.5 rounded-full border-2 border-[#C2AE8E] bg-[#F5E6CA]" />

                <div className="relative flex h-full w-full items-center justify-center border border-[#DFC9A6]/70 font-display text-[#FAF2E4]">
                  <span className="-mt-4 -ml-5 text-[42px] font-normal leading-none">
                    {groomInitial}
                  </span>
                  <span className="mt-4 -ml-1.5 text-[42px] font-normal leading-none">
                    {brideInitial}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Kupu-Kupu Bawah Tengah */}
          <div className="relative z-30 -mt-6 flex justify-center">
            <FormalButterfly className="animate-formal-butterfly h-10 w-11 -rotate-6" />
          </div>
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    return (
      <section className="relative overflow-hidden px-4 pt-12 pb-14 text-center text-[#3D5563]">
        <CoastalHorizonBackdrop />
        <div className="relative z-10 mx-auto flex max-w-md flex-col items-center space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#5A7787]">
            {invitation.opening_title || "THE WEDDING OF"}
          </p>
          <div className="h-64 w-48 overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white shadow-lg">
            <img
              src={heroPhoto}
              alt={invitation.title}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <h1 className="font-display text-3xl font-normal uppercase tracking-[0.08em] text-[#5A7787] sm:text-4xl">
            {invitation.groom_name} &amp; {invitation.bride_name}
          </h1>
        </div>
      </section>
    );
  }

  return (
    <section className="relative flex min-h-[82vh] flex-col items-center justify-end overflow-hidden bg-[#0A0908] px-6 py-16 text-center text-[#F5EFE6]">
      <img
        src={heroPhoto}
        alt={invitation.title}
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,9,8,0.45) 0%, rgba(10,9,8,0.2) 45%, rgba(10,9,8,0.92) 100%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-md space-y-3">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#D4AF37]">
          {invitation.opening_title || "The Wedding of"}
        </p>
        <h1 className="font-display text-4xl font-normal tracking-wide text-[#F5EFE6] sm:text-5xl">
          {invitation.groom_name}{" "}
          <span className="font-script text-4xl text-[#D4AF37]">&amp;</span>{" "}
          {invitation.bride_name}
        </h1>
      </div>
    </section>
  );
}

/* ============================================================================
- 3. INTRO & QUOTE SECTION
- ============================================================================ */
export function IntroSection({
  invitation,
  coupleCardPhoto,
  bgPhoto,
  concept = "adat",
}: {
  invitation: InvitationRecord;
  coupleCardPhoto: string;
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  if (concept === "formal") {
    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-8 text-center text-[#F6EAD4]"
      >
        <div
          data-formal-reveal
          className="relative mx-auto max-w-sm rounded-3xl bg-[#4E573B] p-2.5 shadow-[0_14px_34px_rgba(62,70,46,0.22)]"
        >
          <FormalBotanicalCluster
            data-formal-float
            className="absolute -top-6 -left-5 z-20 h-20 w-20"
          />
          <FormalBotanicalCluster
            data-formal-float
            flip
            className="absolute -bottom-6 -right-5 z-20 h-20 w-20"
          />

          <div className="rounded-2xl border border-[#DFC9A6]/55 px-5 py-7">
            <p className="font-display text-lg tracking-wider text-[#F6EAD4]">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#F6EAD4]/92">
              {invitation.quote_text ||
                "Dan di antara tanda-tanda (kekuasaan)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."}
            </p>
            <p className="mt-4 text-[11px] font-semibold tracking-wider text-[#E5D3B3]">
              ({invitation.quote_source || "QS. Ar-Rum : 21"})
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    return (
      <section className="relative overflow-hidden bg-[#E8EFF1] px-4 pt-5 pb-7 text-center">
        <div className="mx-auto max-w-sm rounded-t-[36px] rounded-b-2xl bg-[#5A7787] px-6 pt-9 pb-7 text-white shadow-[0_12px_30px_rgba(90,119,135,0.2)]">
          <p className="text-xs leading-relaxed text-white/95">
            {invitation.quote_text ||
              "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."}
          </p>

          <p className="mt-4 text-xs font-bold italic tracking-wide text-white">
            {invitation.quote_source || "Surah Ar-Rum : 21"}
          </p>

          <div className="mt-7 overflow-hidden rounded-2xl shadow-md">
            <img
              src={coupleCardPhoto}
              alt={invitation.title}
              className="aspect-[3/3.8] w-full object-cover object-center transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>
    );
  }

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
- 4. COUPLE SECTION
- ============================================================================ */
export function CoupleSection({
  invitation,
  groomPhoto,
  bridePhoto,
  bgPhoto,
  concept = "adat",
}: {
  invitation: InvitationRecord;
  groomPhoto: string;
  bridePhoto: string;
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  if (concept === "formal") {
    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-10 text-center text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-6">
          {/* Judul Kaligrafi The Groom / The Bride */}
          <div data-formal-reveal className="leading-none">
            <p className="font-script text-4xl text-[#525B3E]">The Groom</p>
            <p className="-mt-1 font-script text-4xl text-[#525B3E]">
              The Bride
            </p>
          </div>

          {/* Bingkai Utama Beludru Olive dengan Sudut Mangkuk Klasik */}
          <div
            data-formal-reveal
            className="relative rounded-[36px] border-[3px] border-[#C9B493] bg-gradient-to-b from-[#555E40] via-[#4C5539] to-[#41492F] p-2.5 text-[#F6EAD4] shadow-[0_16px_36px_rgba(62,70,46,0.26)]"
          >
            <FormalBotanicalCluster
              data-formal-float
              className="absolute -bottom-7 -left-5 z-20 h-22 w-22"
            />
            <FormalBotanicalCluster
              data-formal-float
              flip
              className="absolute -bottom-7 -right-5 z-20 h-22 w-22"
            />

            <div className="rounded-[28px] border border-[#DFC9A6]/55 px-5 py-9">
              <p className="font-display text-sm font-semibold tracking-wide text-[#F6EAD4]">
                Assalamu&apos;alaikum Wr Wb
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#F6EAD4]/88">
                Dengan penuh rasa syukur, kami mengundang Anda untuk menghadiri
                acara pernikahan putra &amp; putri kami.
              </p>

              {/* Mempelai Pria */}
              <div className="mt-7 space-y-1.5">
                <h3 className="font-script text-3xl text-[#F6EAD4]">
                  {invitation.groom_full_name}
                </h3>
                <p className="text-[11px] font-medium text-[#E5D3B3]">
                  {invitation.groom_child_order || "Putra dari"}
                </p>
                <p className="text-xs text-[#F6EAD4]/95">
                  {invitation.groom_father || "Bapak Mempelai"} &amp;{" "}
                  {invitation.groom_mother || "Ibu Mempelai"}
                </p>
                {invitation.groom_instagram && (
                  <div className="pt-1.5">
                    <a
                      href={`https://instagram.com/${invitation.groom_instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3A422B] px-3.5 py-1 text-[11px] font-medium text-[#F6EAD4] transition hover:bg-[#2F3622]"
                    >
                      <Instagram className="h-3 w-3" />
                      <span>
                        @{invitation.groom_instagram.replace(/^@/, "")}
                      </span>
                    </a>
                  </div>
                )}
              </div>

              <p className="my-5 font-script text-4xl text-[#DFC9A6]">&amp;</p>

              {/* Mempelai Wanita */}
              <div className="space-y-1.5">
                <h3 className="font-script text-3xl text-[#F6EAD4]">
                  {invitation.bride_full_name}
                </h3>
                <p className="text-[11px] font-medium text-[#E5D3B3]">
                  {invitation.bride_child_order || "Putri dari"}
                </p>
                <p className="text-xs text-[#F6EAD4]/95">
                  {invitation.bride_father || "Bapak Mempelai"} &amp;{" "}
                  {invitation.bride_mother || "Ibu Mempelai"}
                </p>
                {invitation.bride_instagram && (
                  <div className="pt-1.5">
                    <a
                      href={`https://instagram.com/${invitation.bride_instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3A422B] px-3.5 py-1 text-[11px] font-medium text-[#F6EAD4] transition hover:bg-[#2F3622]"
                    >
                      <Instagram className="h-3 w-3" />
                      <span>
                        @{invitation.bride_instagram.replace(/^@/, "")}
                      </span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Plakat Doa Keberkahan di Bawah Bingkai */}
          <div
            data-formal-reveal
            className="relative mt-6 rounded-2xl bg-[#4E573B] p-2 text-[#F6EAD4] shadow-md"
          >
            <FormalBotanicalCluster
              flip
              className="absolute -bottom-5 -right-3 z-20 h-16 w-16"
            />
            <div className="rounded-xl border border-[#DFC9A6]/50 px-4 py-4">
              <p className="font-display text-sm tracking-wide text-[#F6EAD4]">
                بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي
                خَيْرٍ
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-[#F6EAD4]/90">
                Semoga Allah memberkahimu, melimpahkan keberkahan kepadamu, dan
                menyatukan kalian berdua dalam kebaikan.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    return (
      <section className="relative overflow-hidden bg-[#DCE5E8] px-4 py-12 text-center text-[#3D5563]">
        <img
          src={bgPhoto || groomPhoto}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(232,239,241,0.5) 0%, rgba(232,239,241,0.2) 50%, rgba(232,239,241,0.45) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-sm rounded-[32px] bg-white/75 px-6 py-9 shadow-[0_12px_36px_rgba(45,62,72,0.14)] backdrop-blur-md">
          <div>
            <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-white/90 shadow-sm">
              <img
                src={groomPhoto}
                alt={invitation.groom_full_name}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <h3 className="mt-5 font-display text-base font-semibold uppercase tracking-[0.12em] text-[#5A7787]">
              {invitation.groom_full_name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4E6470]">
              {invitation.groom_child_order || "Putra dari"}
              <br />
              <span>
                {invitation.groom_father || "Bapak Mempelai"} &amp;{" "}
                {invitation.groom_mother || "Ibu Mempelai"}
              </span>
            </p>

            {invitation.groom_instagram && (
              <a
                href={`https://instagram.com/${invitation.groom_instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Mempelai Pria"
                className="mt-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#5A7787] text-white transition hover:bg-[#4B6675]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            )}
          </div>

          <p className="my-6 font-display text-sm font-medium uppercase tracking-[0.26em] text-[#5A7787]">
            DENGAN
          </p>

          <div>
            <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-white/90 shadow-sm">
              <img
                src={bridePhoto}
                alt={invitation.bride_full_name}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <h3 className="mt-5 font-display text-base font-semibold uppercase tracking-[0.12em] text-[#5A7787]">
              {invitation.bride_full_name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4E6470]">
              {invitation.bride_child_order || "Putri dari"}
              <br />
              <span>
                {invitation.bride_father || "Bapak Mempelai"} &amp;{" "}
                {invitation.bride_mother || "Ibu Mempelai"}
              </span>
            </p>

            {invitation.bride_instagram && (
              <a
                href={`https://instagram.com/${invitation.bride_instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Mempelai Wanita"
                className="mt-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#5A7787] text-white transition hover:bg-[#4B6675]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>
    );
  }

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
- 5. LOVE STORY SECTION
- ============================================================================ */
export function StorySection({
  invitation,
  couplePhoto,
  bgPhoto,
  concept = "adat",
}: {
  invitation: InvitationRecord;
  couplePhoto?: string;
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  const stories = Array.isArray(invitation.love_story)
    ? invitation.love_story
    : [];

  if (stories.length === 0) return null;

  if (concept === "formal") {
    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-12 text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-8">
          {/* Judul Love Story dengan Ornamen Rumbai */}
          <div
            data-formal-reveal
            className="relative flex flex-col items-center text-center"
          >
            <FormalBotanicalCluster
              data-formal-float
              className="mb-1 h-16 w-16"
            />
            <h2 className="font-script text-5xl leading-none text-[#4D563B]">
              Love
            </h2>
            <p className="-mt-2 font-script text-4xl text-[#4D563B]">Story</p>
          </div>

          {/* Tata Letak Editorial Zig-Zag */}
          <div className="space-y-7">
            {stories.map((item, idx) => {
              const isLastHighlight =
                idx === stories.length - 1 && stories.length >= 2;
              const isRightAligned = idx % 2 === 0;

              if (isLastHighlight) {
                return (
                  <div
                    key={idx}
                    data-formal-reveal
                    className="space-y-3 pt-2"
                  >
                    <h3 className="font-script text-3xl text-[#4D563B]">
                      {item.title}
                    </h3>
                    <div className="rounded-xl bg-[#4E573B] p-5 text-center text-[#F6EAD4] shadow-md">
                      <p className="text-xs leading-relaxed text-[#F6EAD4]/95">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  data-formal-reveal
                  className={`flex flex-col ${
                    isRightAligned
                      ? "ml-auto max-w-[82%] text-right"
                      : "mr-auto max-w-[82%] text-left"
                  }`}
                >
                  <h3 className="font-script text-3xl text-[#4D563B]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4F4B3C]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (concept === "outdoor") {
    return (
      <section className="relative overflow-hidden bg-[#E8EFF1] px-6 py-12 text-center text-[#3D5563]">
        <div className="mx-auto max-w-sm space-y-6">
          <h2 className="font-display text-xl font-normal uppercase tracking-[0.26em] text-[#5A7787]">
            LOVE STORY
          </h2>

          <div className="space-y-6">
            {stories.map((item, idx) => (
              <div key={idx} className="space-y-1.5 px-2">
                <h3 className="text-sm font-bold text-[#4A6675]">
                  {item.title}
                  {item.year ? ` (${item.year})` : ""}
                </h3>
                <p className="text-xs leading-relaxed text-[#4E6470]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const topPhoto = couplePhoto || bgPhoto;

  return (
    <section
      data-noir-section
      className="relative overflow-hidden bg-[#0A0908] px-5 py-12 text-[#F5EFE6]"
    >
      <NoirBackdrop photoUrl={bgPhoto} />

      <div className="relative z-10 mx-auto max-w-sm">
        <div
          data-noir-reveal
          className="rounded-t-[165px] rounded-b-3xl border border-[#D4AF37]/50 bg-[#0E0B08]/78 px-4 pt-5 pb-7 shadow-[0_16px_44px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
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

          <div className={`${topPhoto ? "-mt-9" : ""} relative z-10 text-center`}>
            <JavaneseGununganOrnament />
            <h2 className="mt-1 font-script text-4xl text-[#D4AF37]">
              Love Story
            </h2>
          </div>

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
- 6. COUNTDOWN & MONTHLY CALENDAR SECTION
- ============================================================================ */
function parseCountdownDate(raw?: string | null): Date {
  if (!raw) return new Date(2027, 8, 22, 0, 0, 0);

  const m = raw.match(
    /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?/
  );
  if (m && !/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw)) {
    return new Date(
      Number(m[1]),
      Number(m[2]) - 1,
      Number(m[3]),
      Number(m[4]),
      Number(m[5]),
      Number(m[6] || "0")
    );
  }

  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime())
    ? new Date(2027, 8, 22, 0, 0, 0)
    : parsed;
}

export function CountdownSection({
  invitation,
  primaryEvent,
  bgPhoto,
  concept = "adat",
}: {
  invitation: InvitationRecord;
  primaryEvent?: EventRecord;
  bgPhoto?: string;
  concept?: ThemeConcept;
}) {
  const targetDateStr = invitation.wedding_date || primaryEvent?.event_date;

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = parseCountdownDate(targetDateStr).getTime();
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

  const calendarMeta = useMemo(() => {
    const validDate = parseCountdownDate(targetDateStr);
    const year = validDate.getFullYear();
    const month = validDate.getMonth();
    const day = validDate.getDate();
    const firstWeekday = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const cells: Array<number | null> = [];
    for (let i = 0; i < firstWeekday; i += 1) cells.push(null);
    for (let d = 1; d <= totalDays; d += 1) cells.push(d);

    const yStr = String(year);
    const mStr = String(month + 1).padStart(2, "0");
    const dStr = String(day).padStart(2, "0");
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      invitation.title ||
        `The Wedding of ${invitation.groom_name} & ${invitation.bride_name}`
    )}&dates=${yStr}${mStr}${dStr}/${yStr}${mStr}${dStr}&details=${encodeURIComponent(
      "Undangan Pernikahan"
    )}&location=${encodeURIComponent(primaryEvent?.venue_name || "")}`;

    return {
      year,
      monthName: INDONESIAN_MONTHS[month] || "September",
      day,
      cells,
      gCalUrl,
    };
  }, [targetDateStr, invitation, primaryEvent]);
  if (concept === "outdoor") return null;

  if (concept === "formal") {
    return (
      <section
        data-formal-section
        className="relative overflow-hidden bg-[#F6EAD4] px-5 py-10 text-center text-[#3A3629]"
      >
        <div className="mx-auto max-w-sm space-y-10">
          {/* Counting Days dalam Bingkai Ukir Olive */}
          <div data-formal-reveal className="space-y-4">
            <div className="leading-none">
              <p className="font-script text-4xl text-[#525B3E]">Counting</p>
              <p className="-mt-1 font-script text-4xl text-[#525B3E]">Days</p>
            </div>

            <div className="relative rounded-[30px] border-[3px] border-[#C9B493] bg-[#4E573B] p-2 text-[#F6EAD4] shadow-[0_14px_30px_rgba(62,70,46,0.22)]">
              <div className="rounded-[22px] border border-[#DFC9A6]/60 px-4 py-6">
                <div className="flex items-center justify-center gap-2 font-display">
                  <div>
                    <p className="text-2xl font-bold">
                      {String(timeLeft.days).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-widest text-[#E5D3B3]">
                      HARI
                    </p>
                  </div>
                  <span className="-mt-3 text-xl text-[#DFC9A6]">:</span>
                  <div>
                    <p className="text-2xl font-bold">
                      {String(timeLeft.hours).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-widest text-[#E5D3B3]">
                      JAM
                    </p>
                  </div>
                  <span className="-mt-3 text-xl text-[#DFC9A6]">:</span>
                  <div>
                    <p className="text-2xl font-bold">
                      {String(timeLeft.minutes).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-widest text-[#E5D3B3]">
                      MENIT
                    </p>
                  </div>
                  <span className="-mt-3 text-xl text-[#DFC9A6]">:</span>
                  <div>
                    <p className="text-2xl font-bold">
                      {String(timeLeft.seconds).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-widest text-[#E5D3B3]">
                      DETIK
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <a
                    href={calendarMeta.gCalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3A422B] px-5 py-2 text-[11px] font-medium text-[#F6EAD4] shadow-xs transition hover:bg-[#2F3622]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    <span>Add to Calendar</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Kalender Bulanan dengan Penanda Tanggal Pernikahan */}
          <div data-formal-reveal className="relative pt-2">
            <h3 className="font-script text-4xl text-[#525B3E]">
              {calendarMeta.monthName}
            </h3>

            {/* Watermark Tahun Besar di Belakang Kalender */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-16 select-none font-display text-[88px] font-bold tracking-wider text-[#E7D8BE]/70"
            >
              {calendarMeta.year}
            </div>

            <div className="relative z-10 mt-5">
              <div className="grid grid-cols-7 gap-1 text-xs font-semibold text-[#525B3E]">
                {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
              </div>

              <div className="mt-2 grid grid-cols-7 gap-y-2 text-xs font-medium text-[#4A4637]">
                {calendarMeta.cells.map((cell, idx) => {
                  if (!cell) return <div key={`empty-${idx}`} />;
                  const isWeddingDay = cell === calendarMeta.day;
                  return (
                    <div
                      key={cell}
                      className="flex items-center justify-center py-0.5"
                    >
                      {isWeddingDay ? (
                        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#525B3E] font-bold text-[#F6EAD4] shadow-sm">
                          {cell}
                          <Heart className="absolute -bottom-1 -right-1 h-3 w-3 fill-[#525B3E] text-[#F6EAD4]" />
                        </span>
                      ) : (
                        <span>{cell}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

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