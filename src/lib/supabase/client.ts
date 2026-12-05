import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const cleanUrl = new URL(rawUrl.trim()).origin;

  return createBrowserClient(cleanUrl, anonKey.trim());
}