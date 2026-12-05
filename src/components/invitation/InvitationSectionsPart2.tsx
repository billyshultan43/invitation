"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Gift,
  MapPin,
  Send,
  X,
} from "lucide-react";
import type {
  EventRecord,
  GiftAccountRecord,
  InvitationMediaRecord,
  InvitationRecord,
  WishRecord,
} from "@/types/database";
import { formatIndonesianDate } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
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

/* ============================================================================
 * 7. EVENT SECTION
 * ============================================================================ */
export function EventSection({
  events,
  bgPhoto,
}: {
  events: EventRecord[];
  bgPhoto?: string;
}) {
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
 * 8. LOCATION SECTION
 * ============================================================================ */
export function LocationSection({
  events,
  bgPhoto,
}: {
  events: EventRecord[];
  bgPhoto?: string;
}) {
  const mainEvent = events[0];
  if (!mainEvent) return null;

  const embedUrl = buildGoogleMapsEmbedUrl(mainEvent);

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
 * 9. GALLERY SECTION
 * ============================================================================ */
export function GallerySection({
  galleryMedia,
  bgPhoto,
  fallbackPhotos = [],
}: {
  galleryMedia: InvitationMediaRecord[];
  bgPhoto?: string;
  fallbackPhotos?: string[];
}) {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const allPhotos = useMemo(() => {
    const primaryUrls = galleryMedia.map((m) => ({
      id: m.id,
      url: m.file_url,
      caption: m.caption || "Prewedding Moment",
    }));

    const validFallbacks = fallbackPhotos.filter(Boolean);
    const combined = [...primaryUrls];

    let idx = 0;
    while (combined.length < 7 && validFallbacks.length > 0) {
      const fbUrl = validFallbacks[idx % validFallbacks.length];
      combined.push({
        id: `gallery-slot-${combined.length + 1}`,
        url: fbUrl,
        caption: `Moment #${combined.length + 1}`,
      });
      idx += 1;
    }

    return combined;
  }, [galleryMedia, fallbackPhotos]);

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
 * 10. RSVP SECTION
 * ============================================================================ */
export function RsvpSection({
  invitationId,
  defaultGuestName,
  guestId,
  bgPhoto,
}: {
  invitationId: string;
  defaultGuestName: string;
  guestId?: string;
  bgPhoto?: string;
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
            Konfirmasi Kehadiran
          </h2>
        </div>

        {submitted ? (
          <p className="mt-5 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 p-4 text-center text-xs text-[#F3D88B]">
            Terima kasih, konfirmasi kehadiran Anda telah tercatat.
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
 * 11. WISHES SECTION
 * ============================================================================ */
export function WishesSection({
  invitationId,
  initialWishes,
  defaultGuestName,
  bgPhoto,
}: {
  invitationId: string;
  initialWishes: WishRecord[];
  defaultGuestName: string;
  bgPhoto?: string;
}) {
  const [wishes, setWishes] = useState<WishRecord[]>(initialWishes);
  const [guestName, setGuestName] = useState(
    defaultGuestName !== "Tamu Undangan" ? defaultGuestName : ""
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handlePostWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !message.trim()) return;
    setSubmitting(true);

    try {
      const supabase = createClient();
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
 * 12. GIFT SECTION
 * ============================================================================ */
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
}: {
  giftAccounts: GiftAccountRecord[];
  bgPhoto?: string;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const displayAccounts = useMemo(() => {
    if (giftAccounts && giftAccounts.length > 0) {
      return giftAccounts.map((acc) => ({
        id: acc.id,
        bank_name: acc.bank_name,
        account_number: acc.account_number,
        account_holder: acc.account_holder,
      }));
    }

    return [
      {
        id: "default-bca",
        bank_name: "Bank BCA",
        account_number: "123-456-7890",
        account_holder: "Mempelai Pria",
      },
      {
        id: "default-dana",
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
 * 13. CLOSING SECTION
 * ============================================================================ */
export function ClosingSection({
  invitation,
  closingPhoto,
}: {
  invitation: InvitationRecord;
  closingPhoto: string;
}) {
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