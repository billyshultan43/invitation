import { createClient } from "./server";
import type {
  EventRecord,
  FullInvitationData,
  GiftAccountRecord,
  GuestRecord,
  InvitationMediaRecord,
  InvitationRecord,
  InvitationSectionRecord,
  ThemeRecord,
  WishRecord,
} from "@/types/database";

export async function getActiveThemes(): Promise<ThemeRecord[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("themes")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[Supabase] getActiveThemes error:", error.message);
    return [];
  }

  return (data ?? []) as ThemeRecord[];
}

export async function getInvitationBySlug(
  slug: string
): Promise<FullInvitationData | null> {
  const supabase = await createClient();

  const { data: invitation, error: invError } = await supabase
    .from("invitations")
    .select("*")
    .eq("slug", slug)
    .single();

  if (invError || !invitation) {
    return null;
  }

  const typedInvitation = invitation as InvitationRecord;

  const [
    themeRes,
    sectionsRes,
    mediaRes,
    eventsRes,
    wishesRes,
    giftsRes,
  ] = await Promise.all([
    supabase
      .from("themes")
      .select("*")
      .eq("id", typedInvitation.theme_id)
      .single(),
    supabase
      .from("invitation_sections")
      .select("*")
      .eq("invitation_id", typedInvitation.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("invitation_media")
      .select("*")
      .eq("invitation_id", typedInvitation.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("events")
      .select("*")
      .eq("invitation_id", typedInvitation.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("wishes")
      .select("*")
      .eq("invitation_id", typedInvitation.id)
      .eq("is_approved", true)
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("gift_accounts")
      .select("*")
      .eq("invitation_id", typedInvitation.id)
      .order("sort_order", { ascending: true }),
  ]);

  if (themeRes.error || !themeRes.data) {
    return null;
  }

  return {
    invitation: typedInvitation,
    theme: themeRes.data as ThemeRecord,
    sections: (sectionsRes.data ?? []) as InvitationSectionRecord[],
    media: (mediaRes.data ?? []) as InvitationMediaRecord[],
    events: (eventsRes.data ?? []) as EventRecord[],
    wishes: (wishesRes.data ?? []) as WishRecord[],
    giftAccounts: (giftsRes.data ?? []) as GiftAccountRecord[],
  };
}

export async function resolveGuestPersonalization(
  invitationId: string,
  toParam?: string
): Promise<{ displayName: string; guestRecord: GuestRecord | null }> {
  if (!toParam || !toParam.trim()) {
    return { displayName: "Tamu Undangan", guestRecord: null };
  }

  const cleanParam = decodeURIComponent(toParam).trim();
  const supabase = await createClient();

  const { data } = await supabase
    .from("guests")
    .select("*")
    .eq("invitation_id", invitationId)
    .eq("slug_code", cleanParam.toLowerCase())
    .maybeSingle();

  if (data) {
    const guest = data as GuestRecord;
    return { displayName: guest.name, guestRecord: guest };
  }

  return { displayName: cleanParam, guestRecord: null };
}