export type UserRole = "admin" | "owner";

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface ThemeColorTokens {
  bgPrimary: string;
  bgSecondary: string;
  bgAccentDark: string;
  bgCinematic: string;
  textPrimary: string;
  textSecondary: string;
  textInverse: string;
  accentGold: string;
}

export interface ThemeConfigJSON {
  colors: ThemeColorTokens;
  frameStyle: "arch" | "editorial-rect" | "oval" | "sharp-frame";
  ornamentStyle:
    | "star-hairline"
    | "royal-crest"
    | "minimal-line"
    | "botanical-line"
    | "cinematic-glow";
  motionPreset: "editorial-smooth" | "regal-slow" | "crisp-snap";
}

export interface ThemeRecord {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  preview_image_url: string | null;
  config: ThemeConfigJSON;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface LoveStoryItem {
  year: string;
  title: string;
  description: string;
  image_url?: string;
}

export interface InvitationRecord {
  id: string;
  user_id: string | null;
  theme_id: string;
  slug: string;
  title: string;
  opening_title: string;
  groom_name: string;
  groom_full_name: string;
  groom_child_order: string | null;
  groom_father: string | null;
  groom_mother: string | null;
  groom_instagram: string | null;
  bride_name: string;
  bride_full_name: string;
  bride_child_order: string | null;
  bride_father: string | null;
  bride_mother: string | null;
  bride_instagram: string | null;
  wedding_date: string;
  quote_text: string | null;
  quote_source: string | null;
  closing_message: string | null;
  audio_url: string | null;
  custom_styles: Record<string, unknown>;
  love_story: LoveStoryItem[];
  is_published: boolean;
  views_count: number;
  created_at: string;
  updated_at: string;
}

export type SectionKey =
  | "cover"
  | "hero"
  | "intro"
  | "couple"
  | "story"
  | "countdown"
  | "event"
  | "location"
  | "gallery"
  | "rsvp"
  | "wishes"
  | "gift"
  | "closing";

export interface InvitationSectionRecord {
  id: string;
  invitation_id: string;
  section_key: SectionKey;
  title: string;
  subtitle: string | null;
  content: Record<string, unknown>;
  sort_order: number;
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export type MediaType =
  | "cover"
  | "hero"
  | "couple_card"
  | "bride"
  | "groom"
  | "gallery"
  | "closing";

export interface InvitationMediaRecord {
  id: string;
  invitation_id: string;
  media_type: MediaType;
  file_url: string;
  caption: string | null;
  aspect_ratio: "portrait" | "landscape" | "square";
  sort_order: number;
  created_at: string;
}

export interface EventRecord {
  id: string;
  invitation_id: string;
  event_type: "akad" | "resepsi" | "ngunduh_mantu" | "custom";
  title: string;
  event_date: string;
  start_time: string;
  end_time: string | null;
  timezone: string;
  venue_name: string;
  venue_address: string;
  city: string | null;
  maps_url: string | null;
  maps_embed_url: string | null;
  dress_code: string | null;
  sort_order: number;
  created_at: string;
}

export interface GuestRecord {
  id: string;
  invitation_id: string;
  name: string;
  slug_code: string;
  phone: string | null;
  category: string;
  max_pax: number;
  wa_sent: boolean;
  opened_at: string | null;
  created_at: string;
}

export type AttendanceStatus = "hadir" | "tidak_hadir" | "ragu";

export interface RsvpRecord {
  id: string;
  invitation_id: string;
  guest_id: string | null;
  guest_name: string;
  attendance: AttendanceStatus;
  pax: number;
  phone: string | null;
  notes: string | null;
  created_at: string;
}

export interface WishRecord {
  id: string;
  invitation_id: string;
  guest_name: string;
  relation: string | null;
  message: string;
  is_approved: boolean;
  created_at: string;
}

export interface GiftAccountRecord {
  id: string;
  invitation_id: string;
  provider_type: "bank" | "ewallet" | "gift_address";
  bank_name: string;
  account_number: string;
  account_holder: string;
  qris_url: string | null;
  sort_order: number;
  created_at: string;
}

export interface FullInvitationData {
  invitation: InvitationRecord;
  theme: ThemeRecord;
  sections: InvitationSectionRecord[];
  media: InvitationMediaRecord[];
  events: EventRecord[];
  wishes: WishRecord[];
  giftAccounts: GiftAccountRecord[];
}