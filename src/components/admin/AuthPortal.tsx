"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Mail, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { EditorialStarDivider } from "@/components/invitation/Ornaments";

interface AuthPortalProps {
  redirectTo?: string;
}

export function AuthPortal({ redirectTo = "/dashboard" }: AuthPortalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;

      window.location.assign(redirectTo);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Terjadi kesalahan autentikasi."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-ivory paper-grain px-5 py-12">
      <div className="w-full max-w-md rounded-[28px] border hairline-gold bg-champagne/55 p-8 sm:p-10 shadow-editorial">
        <div className="text-center">
          <p className="font-display text-2xl font-semibold uppercase tracking-[0.28em] text-gold md:text-3xl">
            HBLABS
          </p>
          <h1 className="mt-2 font-display text-3xl font-normal text-charcoal">
            Admin &amp; Studio Login
          </h1>
          <p className="mt-1.5 text-xs text-ink-secondary">
            Masuk menggunakan akun pengelola yang terdaftar untuk mengatur undangan dan tamu.
          </p>
        </div>

        <EditorialStarDivider className="my-5" />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
              Alamat Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-gold" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hblabsagency@gmail.com"
                className="w-full rounded-xl border hairline-gold bg-ivory py-2.5 pr-4 pl-10 text-sm text-charcoal focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
              Kata Sandi
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-gold" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full rounded-xl border hairline-gold bg-ivory py-2.5 pr-4 pl-10 text-sm text-charcoal focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-md transition hover:opacity-95 disabled:opacity-60"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>{loading ? "Memproses..." : "Masuk ke Dashboard"}</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition hover:text-burgundy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Halaman Utama</span>
          </Link>
        </div>
      </div>
    </main>
  );
}