import Link from "next/link";
import { EditorialStarDivider } from "@/components/invitation/Ornaments";

export default function InvitationNotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-ivory paper-grain px-6 text-center">
      <div className="max-w-md space-y-5 rounded-3xl border hairline-gold bg-champagne/50 p-10 shadow-editorial">
        <p className="font-script text-3xl text-gold">Maison Élan</p>
        <h1 className="font-display text-3xl font-normal text-charcoal">
          Undangan Tidak Ditemukan
        </h1>
        <EditorialStarDivider />
        <p className="text-xs leading-relaxed text-ink-secondary">
          Tautan undangan yang Anda tuju belum diterbitkan atau alamat URL sudah berubah.
        </p>
        <Link
          href="/"
          className="mt-2 inline-flex rounded-full bg-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition hover:opacity-95"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}