import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

  let supabaseHost = "NOT_SET";
  try {
    if (supabaseUrl) {
      supabaseHost = new URL(supabaseUrl).hostname;
    }
  } catch {
    supabaseHost = "INVALID_URL_FORMAT";
  }

  if (!supabaseUrl || !anonKey || supabaseUrl.includes("ISI_PROJECT_ID")) {
    return NextResponse.json(
      {
        status: "error",
        message: "File .env.local belum diisi dengan URL dan Anon Key Supabase yang valid.",
        supabaseHost,
      },
      { status: 500 }
    );
  }

  try {
    const supabase = await createClient();

    const [themesRes, invRes] = await Promise.all([
      supabase
        .from("themes")
        .select("id, slug, name")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("invitations")
        .select("id, slug, title, is_published")
        .eq("slug", "andika-sarah")
        .maybeSingle(),
    ]);

    if (themesRes.error || invRes.error) {
      return NextResponse.json(
        {
          status: "error",
          supabaseHost,
          themesError: themesRes.error
            ? {
                code: themesRes.error.code,
                message: themesRes.error.message,
                hint: themesRes.error.hint,
              }
            : null,
          invitationError: invRes.error
            ? {
                code: invRes.error.code,
                message: invRes.error.message,
                hint: invRes.error.hint,
              }
            : null,
        },
        { status: 500 }
      );
    }

    const themes = themesRes.data ?? [];
    const invitation = invRes.data;

    if (!invitation || themes.length === 0) {
      return NextResponse.json({
        status: "warning",
        supabaseHost,
        message:
          "Koneksi berhasil, tetapi tabel kosong. Pastikan SQL 001_initial_schema.sql dijalankan pada project Supabase yang sesuai dengan supabaseHost di atas.",
        themesCount: themes.length,
        sampleInvitationFound: Boolean(invitation),
      });
    }

    return NextResponse.json({
      status: "ok",
      database: "connected",
      supabaseHost,
      themesCount: themes.length,
      themes,
      sampleInvitation: invitation,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        status: "error",
        supabaseHost,
        message,
      },
      { status: 500 }
    );
  }
}