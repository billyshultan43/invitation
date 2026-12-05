"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Mail, Sparkles, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { EditorialStarDivider } from "@/components/invitation/Ornaments";

interface AuthPortalProps {
  redirectTo?: string;
}

export function AuthPortal({ redirectTo = "/dashboard" }: AuthPortalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const supabase = createClient();

      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;

        window.location.assign(redirectTo);
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim() || email.split("@")[0],
            },
          },
        });
        if (error) throw error;

        if (data.session) {
          window.location.assign(redirectTo);
        } else {
          setSuccessMsg(
            "Akun berhasil dibuat! Silakan masuk melalui tab Masuk (atau matikan Confirm Email di Supabase Auth)."
          );
          setMode("login");
        }
      }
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
          <p className="font-script text-3xl text-gold">Maison Élan</p>
          <h1 className="mt-1 font-display text-3xl font-normal text-charcoal">
            {mode === "login" ? "Admin & Studio Login" : "Buat Akun Studio"}
          </h1>
          <p className="mt-1.5 text-xs text-ink-secondary">
            Kelola undangan pernikahan, tema visual, dan daftar tamu dalam satu dashboard.
          </p>
        </div>

        <EditorialStarDivider className="my-5" />

        {/* Tab Switcher */}
        <div className="mb-6 grid grid-cols-2 rounded-full border hairline-gold bg-ivory p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg(null);
            }}
            className={`rounded-full py-2 text-xs font-semibold uppercase tracking-wider transition ${
              mode === "login"
                ? "bg-burgundy text-ivory shadow-sm"
                : "text-ink-secondary hover:text-charcoal"
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setErrorMsg(null);
            }}
            className={`rounded-full py-2 text-xs font-semibold uppercase tracking-wider transition ${
              mode === "register"
                ? "bg-burgundy text-ivory shadow-sm"
                : "text-ink-secondary hover:text-charcoal"
            }`}
          >
            Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                Nama Lengkap / Studio
              </label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-gold" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Hendra — HBLABS Studio"
                  className="w-full rounded-xl border hairline-gold bg-ivory py-2.5 pr-4 pl-10 text-sm text-charcoal focus:border-gold focus:outline-none"
                />
              </div>
            </div>
          )}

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
                placeholder="admin@maisonelan.id"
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

          {successMsg && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800">
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-md transition hover:opacity-95 disabled:opacity-60"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>
              {loading
                ? "Memproses..."
                : mode === "login"
                ? "Masuk ke Dashboard"
                : "Daftar & Masuk"}
            </span>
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