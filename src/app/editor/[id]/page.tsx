import React from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AuthPortal } from "@/components/admin/AuthPortal";
import { InvitationEditorStudio } from "@/components/editor/InvitationEditorStudio";
import type {
  EventRecord,
  FullInvitationData,
  GiftAccountRecord,
  InvitationMediaRecord,
  InvitationRecord,
  InvitationSectionRecord,
  ThemeRecord,
  WishRecord,
} from "@/types/database";

interface EditorPageProps {
  params: Promise<{ id: string }>;
}

export default async function InvitationEditorPage({ params }: EditorPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <AuthPortal redirectTo={`/editor/${id}`} />;
  }

  const [invRes, themesRes] = await Promise.all([
    supabase
      .from("invitations")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("themes")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
  ]);

  if (!invRes.data) {
    notFound();
  }

  const invitation = invRes.data as InvitationRecord;
  const availableThemes = (themesRes.data ?? []) as ThemeRecord[];

  const [sectionsRes, mediaRes, eventsRes, wishesRes, giftsRes] =
    await Promise.all([
      supabase
        .from("invitation_sections")
        .select("*")
        .eq("invitation_id", invitation.id)
        .order("sort_order", { ascending: true }),
      supabase
        .from("invitation_media")
        .select("*")
        .eq("invitation_id", invitation.id)
        .order("sort_order", { ascending: true }),
      supabase
        .from("events")
        .select("*")
        .eq("invitation_id", invitation.id)
        .order("sort_order", { ascending: true }),
      supabase
        .from("wishes")
        .select("*")
        .eq("invitation_id", invitation.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("gift_accounts")
        .select("*")
        .eq("invitation_id", invitation.id)
        .order("sort_order", { ascending: true }),
    ]);

  const activeTheme =
    availableThemes.find((t) => t.id === invitation.theme_id) ||
    availableThemes[0];

  const fullData: FullInvitationData = {
    invitation,
    theme: activeTheme,
    sections: (sectionsRes.data ?? []) as InvitationSectionRecord[],
    media: (mediaRes.data ?? []) as InvitationMediaRecord[],
    events: (eventsRes.data ?? []) as EventRecord[],
    wishes: (wishesRes.data ?? []) as WishRecord[],
    giftAccounts: (giftsRes.data ?? []) as GiftAccountRecord[],
  };

  return (
    <InvitationEditorStudio
      initialData={fullData}
      availableThemes={availableThemes}
    />
  );
}