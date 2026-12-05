"use client";

import React from "react";
import { useInvitationTheme } from "@/themes/ThemeContext";

function useIsJavaneseNoir(): boolean {
  try {
    const theme = useInvitationTheme();
    return (
      theme?.slug === "javanese-royal-noir" ||
      (theme?.ornamentStyle as string) === "javanese-noir"
    );
  } catch {
    return false;
  }
}

/* ============================================================================
 * BINGKAI FOTO MEMPELAI — FINE-LINE GOLD JASMINE & VINE FILIGREE
 * ============================================================================ */
export function JavaneseFloralPortraitFrame({
  children,
  variant = "oval",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "oval" | "arch";
  className?: string;
}) {
  const outerShape =
    variant === "oval"
      ? "rounded-full aspect-[3/4.15]"
      : "rounded-t-[130px] rounded-b-2xl aspect-[4/3.6]";

  const innerShape =
    variant === "oval" ? "rounded-full" : "rounded-t-[122px] rounded-b-xl";

  return (
    <div className={`relative mx-auto select-none ${className}`}>
      {/* Bingkai Ganda Emas Tipis */}
      <div
        className={`relative overflow-hidden border border-[#D4AF37]/75 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.75)] ${outerShape}`}
        style={{
          background:
            "linear-gradient(155deg, rgba(212,175,55,0.18) 0%, rgba(14,11,8,0.88) 50%, rgba(212,175,55,0.16) 100%)",
        }}
      >
        <div
          className={`h-full w-full overflow-hidden border border-[#F3D88B]/40 ${innerShape}`}
        >
          {children}
        </div>
      </div>

      {/* Sulur Melati Emas Garis Tipis — Kiri Atas */}
      <svg
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -top-3 -left-3.5 z-20 h-16 w-16 opacity-90"
        aria-hidden="true"
      >
        <path
          d="M14 74C13 47 26 23 58 14"
          stroke="#D4AF37"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M21 56C13 52 10 45 13 39C18 42 21 48 21 56Z"
          stroke="#E8CA6E"
          strokeWidth="0.85"
          fill="rgba(212,175,55,0.22)"
        />
        <path
          d="M32 35C27 26 30 18 37 16C39 22 37 29 32 35Z"
          stroke="#E8CA6E"
          strokeWidth="0.85"
          fill="rgba(212,175,55,0.22)"
        />
        <path
          d="M46 23C48 15 55 11 62 13C58 19 52 22 46 23Z"
          stroke="#E8CA6E"
          strokeWidth="0.85"
          fill="rgba(212,175,55,0.18)"
        />
        <g transform="translate(24, 34)">
          <ellipse cx="0" cy="-6.5" rx="2.6" ry="5.2" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="6.2" cy="-2" rx="2.6" ry="5.2" transform="rotate(72 6.2 -2)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="3.8" cy="5.3" rx="2.6" ry="5.2" transform="rotate(144 3.8 5.3)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="-3.8" cy="5.3" rx="2.6" ry="5.2" transform="rotate(-144 -3.8 5.3)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="-6.2" cy="-2" rx="2.6" ry="5.2" transform="rotate(-72 -6.2 -2)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <circle cx="0" cy="0" r="1.8" fill="#F5DC8E" />
        </g>
        <circle cx="64" cy="12" r="1.3" fill="#E8CA6E" />
        <circle cx="13" cy="80" r="1.3" fill="#E8CA6E" />
      </svg>

      {/* Sulur Melati Emas Garis Tipis — Kanan Bawah */}
      <svg
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -right-3.5 -bottom-3 z-20 h-16 w-16 rotate-180 opacity-90"
        aria-hidden="true"
      >
        <path
          d="M14 74C13 47 26 23 58 14"
          stroke="#D4AF37"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M21 56C13 52 10 45 13 39C18 42 21 48 21 56Z"
          stroke="#E8CA6E"
          strokeWidth="0.85"
          fill="rgba(212,175,55,0.22)"
        />
        <path
          d="M32 35C27 26 30 18 37 16C39 22 37 29 32 35Z"
          stroke="#E8CA6E"
          strokeWidth="0.85"
          fill="rgba(212,175,55,0.22)"
        />
        <path
          d="M46 23C48 15 55 11 62 13C58 19 52 22 46 23Z"
          stroke="#E8CA6E"
          strokeWidth="0.85"
          fill="rgba(212,175,55,0.18)"
        />
        <g transform="translate(24, 34)">
          <ellipse cx="0" cy="-6.5" rx="2.6" ry="5.2" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="6.2" cy="-2" rx="2.6" ry="5.2" transform="rotate(72 6.2 -2)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="3.8" cy="5.3" rx="2.6" ry="5.2" transform="rotate(144 3.8 5.3)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="-3.8" cy="5.3" rx="2.6" ry="5.2" transform="rotate(-144 -3.8 5.3)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <ellipse cx="-6.2" cy="-2" rx="2.6" ry="5.2" transform="rotate(-72 -6.2 -2)" stroke="#F5DC8E" strokeWidth="0.85" fill="rgba(212,175,55,0.24)" />
          <circle cx="0" cy="0" r="1.8" fill="#F5DC8E" />
        </g>
        <circle cx="64" cy="12" r="1.3" fill="#E8CA6E" />
        <circle cx="13" cy="80" r="1.3" fill="#E8CA6E" />
      </svg>
    </div>
  );
}

export function JavaneseGununganOrnament({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg
        width="50"
        height="68"
        viewBox="0 0 64 86"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_4px_14px_rgba(212,175,55,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="gununganGold"
            x1="0"
            y1="0"
            x2="64"
            y2="86"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5DC8E" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7625" />
          </linearGradient>
        </defs>
        <path
          d="M32 3C26 15 12 31 9 49C7 60 13 69 22 73H42C51 69 57 60 55 49C52 31 38 15 32 3Z"
          stroke="url(#gununganGold)"
          strokeWidth="1.6"
          fill="rgba(212, 175, 55, 0.12)"
        />
        <path
          d="M32 12C27 22 17 34 15 48C14 56 18 63 25 66H39C46 63 50 56 49 48C47 34 37 22 32 12Z"
          stroke="url(#gununganGold)"
          strokeWidth="1"
        />
        <path
          d="M32 19V66M32 32L22 41M32 32L42 41M32 43L19 52M32 43L45 52M32 54L23 60M32 54L41 60"
          stroke="url(#gununganGold)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <rect
          x="24"
          y="66"
          width="16"
          height="7"
          rx="1.5"
          stroke="url(#gununganGold)"
          strokeWidth="1.2"
          fill="rgba(212, 175, 55, 0.22)"
        />
        <path
          d="M17 77H47"
          stroke="url(#gununganGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* Dinonaktifkan untuk transisi gelap polos (Seamless Fade) */
export function BatikKawungDivider({
  className = "",
}: {
  className?: string;
}) {
  void className;
  return null;
}

export function EditorialStarDivider({
  className = "",
}: {
  className?: string;
}) {
  const isNoir = useIsJavaneseNoir();

  if (isNoir) {
    return <JavaneseGununganOrnament className={className} />;
  }

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        className="text-gold"
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill="currentColor"
        />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}

export function BotanicalDivider({
  className = "",
}: {
  className?: string;
}) {
  const isNoir = useIsJavaneseNoir();

  if (isNoir) {
    return null;
  }

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold/50" />
      <span className="h-1.5 w-1.5 rotate-45 border border-gold bg-gold/30" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold/50" />
    </div>
  );
}