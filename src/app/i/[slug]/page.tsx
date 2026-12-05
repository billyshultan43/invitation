import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getActiveThemes,
  getInvitationBySlug,
  resolveGuestPersonalization,
} from "@/lib/supabase/queries";
import { formatIndonesianDate } from "@/lib/utils";
import { InvitationExperience } from "@/components/invitation/InvitationExperience";

interface InvitationPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const FALLBACK_OG_IMAGE =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80";

export async function generateMetadata({
  params,
  searchParams,
}: InvitationPageProps): Promise<Metadata> {
  const [{ slug }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);

  const rawTo = resolvedSearchParams.to;
  const toParam = (Array.isArray(rawTo) ? rawTo[0] : rawTo)?.trim();

  const data = await getInvitationBySlug(slug);

  if (!data) {
    return {
      title: "Undangan Tidak Ditemukan — Maison Élan",
      description: "Undangan pernikahan digital eksklusif.",
    };
  }

  const coverImg =
    data.media.find((m) => (m.media_type as string) === "cover")?.file_url ||
    data.media.find((m) => (m.media_type as string) === "hero")?.file_url ||
    data.media.find((m) => (m.media_type as string) === "gallery")?.file_url ||
    data.media[0]?.file_url ||
    FALLBACK_OG_IMAGE;

  const coupleTitle =
    data.invitation.title ||
    `The Wedding of ${data.invitation.groom_name} & ${data.invitation.bride_name}`;

  const pageTitle = toParam
    ? `${coupleTitle} — Kepada Yth. ${toParam}`
    : `${coupleTitle} — Maison Élan`;

  const formattedDate = data.invitation.wedding_date
    ? formatIndonesianDate(data.invitation.wedding_date)
    : "";

  const description = formattedDate
    ? `Kami mengundang Anda hadir dalam pernikahan ${data.invitation.groom_name} & ${data.invitation.bride_name} • ${formattedDate}.`
    : `Kami mengundang Anda hadir dalam pernikahan ${data.invitation.groom_name} & ${data.invitation.bride_name}.`;

  return {
    title: pageTitle,
    description,
    openGraph: {
      title: pageTitle,
      description,
      type: "website",
      locale: "id_ID",
      images: [
        {
          url: coverImg,
          width: 1200,
          height: 630,
          alt: coupleTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [coverImg],
    },
  };
}

export default async function PublicInvitationPage({
  params,
  searchParams,
}: InvitationPageProps) {
  const [{ slug }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);

  const [data, activeThemes] = await Promise.all([
    getInvitationBySlug(slug),
    getActiveThemes(),
  ]);

  if (!data || !data.invitation.is_published) {
    notFound();
  }

  const rawTo = resolvedSearchParams.to;
  const toParam = Array.isArray(rawTo) ? rawTo[0] : rawTo;

  const rawTheme = resolvedSearchParams.theme;
  const themeParam = Array.isArray(rawTheme) ? rawTheme[0] : rawTheme;

  const { displayName, guestRecord } = await resolveGuestPersonalization(
    data.invitation.id,
    toParam
  );

  return (
    <InvitationExperience
      data={data}
      guestName={displayName}
      guestId={guestRecord?.id}
      availableThemes={activeThemes}
      initialThemeSlug={themeParam}
    />
  );
}