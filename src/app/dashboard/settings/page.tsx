"use client";

import React, { useEffect, useState } from "react";
import { Check, Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SettingsPage() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("owner");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      setEmail(user.email || "");
      const { data } = await supabase
        .from("users")
        .select("full_name, role")
        .eq("id", user.id)
        .maybeSingle();

      if (data) {
        setFullName(data.full_name || "");
        setRole(data.role || "owner");
      }
    };
    loadProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase
        .from("users")
        .upsert({
          id: user.id,
          email: user.email || email,
          full_name: fullName.trim(),
        });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
    setSaving(false);
  };

  return (
    <div className="max-w-xl space-y-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
          Studio Account
        </p>
        <h1 className="mt-1 font-display text-3xl font-normal text-charcoal sm:text-4xl">
          Pengaturan Akun
        </h1>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-3xl border hairline-gold bg-ivory p-7 shadow-editorial"
      >
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
            Email Terdaftar
          </label>
          <input
            type="email"
            disabled
            value={email}
            className="mt-1.5 w-full rounded-xl border hairline-gold bg-champagne/40 px-4 py-2.5 text-sm text-ink-secondary"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
            Nama Tampilan / Nama Studio
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border hairline-gold bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
            Peran Akun
          </label>
          <p className="mt-1 inline-block rounded-full bg-champagne px-3 py-1 text-xs font-semibold uppercase text-burgundy">
            {role}
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:opacity-95 disabled:opacity-60"
        >
          {saved ? (
            <>
              <Check className="h-4 w-4 text-gold" />
              <span>Perubahan Tersimpan</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4 text-gold" />
              <span>{saving ? "Menyimpan..." : "Simpan Pengaturan"}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}