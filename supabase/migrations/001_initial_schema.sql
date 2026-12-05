-- ============================================================================
-- MAISON ÉLAN — DIGITAL WEDDING INVITATION PLATFORM
-- Phase 3: Initial Database Schema, Indexes, RLS Policies, Storage & Seed Data
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 1. TABLE: users
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'owner' CHECK (role IN ('admin', 'owner')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS set_users_updated_at ON public.users;
CREATE TRIGGER set_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();

-- ============================================================================
-- 2. TABLE: themes
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  preview_image_url TEXT,
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_themes_slug ON public.themes(slug);

-- ============================================================================
-- 3. TABLE: invitations
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  theme_id UUID NOT NULL REFERENCES public.themes(id) ON DELETE RESTRICT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  opening_title TEXT NOT NULL DEFAULT 'The Wedding of',
  groom_name TEXT NOT NULL,
  groom_full_name TEXT NOT NULL,
  groom_child_order TEXT DEFAULT 'Putra dari',
  groom_father TEXT,
  groom_mother TEXT,
  groom_instagram TEXT,
  bride_name TEXT NOT NULL,
  bride_full_name TEXT NOT NULL,
  bride_child_order TEXT DEFAULT 'Putri dari',
  bride_father TEXT,
  bride_mother TEXT,
  bride_instagram TEXT,
  wedding_date TIMESTAMPTZ NOT NULL,
  quote_text TEXT,
  quote_source TEXT,
  closing_message TEXT,
  audio_url TEXT,
  custom_styles JSONB NOT NULL DEFAULT '{}'::jsonb,
  love_story JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  views_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_invitations_slug ON public.invitations(slug);
CREATE INDEX IF NOT EXISTS idx_invitations_user_id ON public.invitations(user_id);
CREATE INDEX IF NOT EXISTS idx_invitations_theme_id ON public.invitations(theme_id);

DROP TRIGGER IF EXISTS set_invitations_updated_at ON public.invitations;
CREATE TRIGGER set_invitations_updated_at
  BEFORE UPDATE ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 4. TABLE: invitation_sections
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.invitation_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  section_key TEXT NOT NULL CHECK (
    section_key IN (
      'cover', 'hero', 'intro', 'couple', 'story',
      'countdown', 'event', 'location', 'gallery',
      'rsvp', 'wishes', 'gift', 'closing'
    )
  ),
  title TEXT NOT NULL,
  subtitle TEXT,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  sort_order INT NOT NULL DEFAULT 0,
  is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(invitation_id, section_key)
);

CREATE INDEX IF NOT EXISTS idx_invitation_sections_invitation_id
  ON public.invitation_sections(invitation_id, sort_order);

DROP TRIGGER IF EXISTS set_invitation_sections_updated_at ON public.invitation_sections;
CREATE TRIGGER set_invitation_sections_updated_at
  BEFORE UPDATE ON public.invitation_sections
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 5. TABLE: invitation_media
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.invitation_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  media_type TEXT NOT NULL CHECK (
    media_type IN ('cover', 'hero', 'couple_card', 'bride', 'groom', 'gallery', 'closing')
  ),
  file_url TEXT NOT NULL,
  caption TEXT,
  aspect_ratio TEXT NOT NULL DEFAULT 'portrait' CHECK (aspect_ratio IN ('portrait', 'landscape', 'square')),
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_invitation_media_invitation_id
  ON public.invitation_media(invitation_id, media_type, sort_order);

-- ============================================================================
-- 6. TABLE: events
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL DEFAULT 'akad' CHECK (event_type IN ('akad', 'resepsi', 'ngunduh_mantu', 'custom')),
  title TEXT NOT NULL,
  event_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME,
  timezone TEXT NOT NULL DEFAULT 'WIB',
  venue_name TEXT NOT NULL,
  venue_address TEXT NOT NULL,
  city TEXT,
  maps_url TEXT,
  maps_embed_url TEXT,
  dress_code TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_invitation_id ON public.events(invitation_id, sort_order);

-- ============================================================================
-- 7. TABLE: guests
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug_code TEXT NOT NULL,
  phone TEXT,
  category TEXT NOT NULL DEFAULT 'Umum',
  max_pax INT NOT NULL DEFAULT 2,
  wa_sent BOOLEAN NOT NULL DEFAULT FALSE,
  opened_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(invitation_id, slug_code)
);

CREATE INDEX IF NOT EXISTS idx_guests_invitation_id ON public.guests(invitation_id);
CREATE INDEX IF NOT EXISTS idx_guests_slug_code ON public.guests(invitation_id, slug_code);

-- ============================================================================
-- 8. TABLE: rsvps
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES public.guests(id) ON DELETE SET NULL,
  guest_name TEXT NOT NULL,
  attendance TEXT NOT NULL CHECK (attendance IN ('hadir', 'tidak_hadir', 'ragu')),
  pax INT NOT NULL DEFAULT 1 CHECK (pax >= 1 AND pax <= 10),
  phone TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rsvps_invitation_id ON public.rsvps(invitation_id, created_at DESC);

-- ============================================================================
-- 9. TABLE: wishes
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.wishes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  relation TEXT,
  message TEXT NOT NULL,
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wishes_invitation_id ON public.wishes(invitation_id, created_at DESC);

-- ============================================================================
-- 10. TABLE: gift_accounts
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.gift_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  provider_type TEXT NOT NULL DEFAULT 'bank' CHECK (provider_type IN ('bank', 'ewallet', 'gift_address')),
  bank_name TEXT NOT NULL,
  account_number TEXT NOT NULL,
  account_holder TEXT NOT NULL,
  qris_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gift_accounts_invitation_id
  ON public.gift_accounts(invitation_id, sort_order);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.themes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitation_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitation_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gift_accounts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Anyone can view active themes" ON public.themes;
CREATE POLICY "Anyone can view active themes"
  ON public.themes FOR SELECT USING (is_active = TRUE);

DROP POLICY IF EXISTS "Public can view published invitations or owners view own" ON public.invitations;
CREATE POLICY "Public can view published invitations or owners view own"
  ON public.invitations FOR SELECT USING (is_published = TRUE OR auth.uid() = user_id);

DROP POLICY IF EXISTS "Authenticated users can create own invitations" ON public.invitations;
CREATE POLICY "Authenticated users can create own invitations"
  ON public.invitations FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Owners can update own invitations" ON public.invitations;
CREATE POLICY "Owners can update own invitations"
  ON public.invitations FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Owners can delete own invitations" ON public.invitations;
CREATE POLICY "Owners can delete own invitations"
  ON public.invitations FOR DELETE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public can view sections of accessible invitations" ON public.invitation_sections;
CREATE POLICY "Public can view sections of accessible invitations"
  ON public.invitation_sections FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND (i.is_published = TRUE OR i.user_id = auth.uid())));

DROP POLICY IF EXISTS "Owners can manage sections of own invitations" ON public.invitation_sections;
CREATE POLICY "Owners can manage sections of own invitations"
  ON public.invitation_sections FOR ALL
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public can view media of accessible invitations" ON public.invitation_media;
CREATE POLICY "Public can view media of accessible invitations"
  ON public.invitation_media FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND (i.is_published = TRUE OR i.user_id = auth.uid())));

DROP POLICY IF EXISTS "Owners can manage media of own invitations" ON public.invitation_media;
CREATE POLICY "Owners can manage media of own invitations"
  ON public.invitation_media FOR ALL
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public can view events of accessible invitations" ON public.events;
CREATE POLICY "Public can view events of accessible invitations"
  ON public.events FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND (i.is_published = TRUE OR i.user_id = auth.uid())));

DROP POLICY IF EXISTS "Owners can manage events of own invitations" ON public.events;
CREATE POLICY "Owners can manage events of own invitations"
  ON public.events FOR ALL
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public can read guest code on published invitations or owners view all" ON public.guests;
CREATE POLICY "Public can read guest code on published invitations or owners view all"
  ON public.guests FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND (i.is_published = TRUE OR i.user_id = auth.uid())));

DROP POLICY IF EXISTS "Owners can manage guests of own invitations" ON public.guests;
CREATE POLICY "Owners can manage guests of own invitations"
  ON public.guests FOR ALL
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public can view rsvps of published invitations or owners view own" ON public.rsvps;
CREATE POLICY "Public can view rsvps of published invitations or owners view own"
  ON public.rsvps FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND (i.is_published = TRUE OR i.user_id = auth.uid())));

DROP POLICY IF EXISTS "Anyone can submit rsvp to published invitations" ON public.rsvps;
CREATE POLICY "Anyone can submit rsvp to published invitations"
  ON public.rsvps FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.is_published = TRUE));

DROP POLICY IF EXISTS "Owners can manage rsvps of own invitations" ON public.rsvps;
CREATE POLICY "Owners can manage rsvps of own invitations"
  ON public.rsvps FOR UPDATE
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Owners can delete rsvps of own invitations" ON public.rsvps;
CREATE POLICY "Owners can delete rsvps of own invitations"
  ON public.rsvps FOR DELETE
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public can view approved wishes on published invitations" ON public.wishes;
CREATE POLICY "Public can view approved wishes on published invitations"
  ON public.wishes FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND ((i.is_published = TRUE AND is_approved = TRUE) OR i.user_id = auth.uid())));

DROP POLICY IF EXISTS "Anyone can submit wish to published invitations" ON public.wishes;
CREATE POLICY "Anyone can submit wish to published invitations"
  ON public.wishes FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.is_published = TRUE));

DROP POLICY IF EXISTS "Owners can manage wishes of own invitations" ON public.wishes;
CREATE POLICY "Owners can manage wishes of own invitations"
  ON public.wishes FOR UPDATE
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Owners can delete wishes of own invitations" ON public.wishes;
CREATE POLICY "Owners can delete wishes of own invitations"
  ON public.wishes FOR DELETE
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public can view gift accounts of accessible invitations" ON public.gift_accounts;
CREATE POLICY "Public can view gift accounts of accessible invitations"
  ON public.gift_accounts FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND (i.is_published = TRUE OR i.user_id = auth.uid())));

DROP POLICY IF EXISTS "Owners can manage gift accounts of own invitations" ON public.gift_accounts;
CREATE POLICY "Owners can manage gift accounts of own invitations"
  ON public.gift_accounts FOR ALL
  USING (EXISTS (SELECT 1 FROM public.invitations i WHERE i.id = invitation_id AND i.user_id = auth.uid()));

-- ============================================================================
-- STORAGE BUCKETS & SAFE POLICIES
-- ============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('invitation-media', 'invitation-media', TRUE),
  ('invitation-audio', 'invitation-audio', TRUE)
ON CONFLICT (id) DO NOTHING;

DO $$
BEGIN
  DROP POLICY IF EXISTS "Public read access for invitation media and audio" ON storage.objects;
  CREATE POLICY "Public read access for invitation media and audio"
    ON storage.objects FOR SELECT
    USING (bucket_id IN ('invitation-media', 'invitation-audio'));

  DROP POLICY IF EXISTS "Authenticated users can upload invitation media and audio" ON storage.objects;
  CREATE POLICY "Authenticated users can upload invitation media and audio"
    ON storage.objects FOR INSERT
    WITH CHECK (bucket_id IN ('invitation-media', 'invitation-audio') AND auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated users can update own media and audio" ON storage.objects;
  CREATE POLICY "Authenticated users can update own media and audio"
    ON storage.objects FOR UPDATE
    USING (bucket_id IN ('invitation-media', 'invitation-audio') AND auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated users can delete own media and audio" ON storage.objects;
  CREATE POLICY "Authenticated users can delete own media and audio"
    ON storage.objects FOR DELETE
    USING (bucket_id IN ('invitation-media', 'invitation-audio') AND auth.role() = 'authenticated');
EXCEPTION
  WHEN insufficient_privilege THEN
    RAISE NOTICE 'Skipping storage.objects policy creation due to project permissions';
END $$;

-- ============================================================================
-- SEED DATA: 5 INITIAL THEMES + 1 COMPLETE SAMPLE INVITATION (/i/andika-sarah)
-- ============================================================================
INSERT INTO public.themes (id, slug, name, description, sort_order, config)
VALUES
  (
    '11111111-1111-1111-1111-111111111101',
    'luxury-editorial',
    'Luxury Editorial',
    'Palet hangat Ivory, Champagne Silk, Deep Burgundy, dan aksen Burnished Gold dengan bingkai lengkung editorial.',
    1,
    '{"colors":{"bgPrimary":"#FAF7F2","bgSecondary":"#EFE6D8","bgAccentDark":"#4A1525","bgCinematic":"#161618","textPrimary":"#161618","textSecondary":"#5C544D","textInverse":"#FAF7F2","accentGold":"#C5A059"},"frameStyle":"arch","ornamentStyle":"star-hairline","motionPreset":"editorial-smooth"}'::jsonb
  ),
  (
    '11111111-1111-1111-1111-111111111102',
    'royal-luxury',
    'Royal Luxury',
    'Nuansa Emerald Gelap dan Imperial Gold dengan bingkai berornamen klasik megah.',
    2,
    '{"colors":{"bgPrimary":"#F7F3EB","bgSecondary":"#E7DEC8","bgAccentDark":"#18332B","bgCinematic":"#0E1D18","textPrimary":"#14221D","textSecondary":"#4C5B54","textInverse":"#F7F3EB","accentGold":"#D4AF37"},"frameStyle":"arch","ornamentStyle":"royal-crest","motionPreset":"regal-slow"}'::jsonb
  ),
  (
    '11111111-1111-1111-1111-111111111103',
    'modern-minimalist',
    'Modern Minimalist',
    'Kontras monokrom Alabaster Putih dan Slate Hitam dengan garis geometris tajam dan tipografi kontemporer.',
    3,
    '{"colors":{"bgPrimary":"#FFFFFF","bgSecondary":"#F3F3F1","bgAccentDark":"#18181B","bgCinematic":"#09090B","textPrimary":"#18181B","textSecondary":"#52525B","textInverse":"#FFFFFF","accentGold":"#A1824A"},"frameStyle":"editorial-rect","ornamentStyle":"minimal-line","motionPreset":"crisp-snap"}'::jsonb
  ),
  (
    '11111111-1111-1111-1111-111111111104',
    'romantic-floral',
    'Romantic Floral',
    'Sentuhan Soft Blush, Warm Cream, dan Dusty Rose dengan bingkai oval lembut romantis.',
    4,
    '{"colors":{"bgPrimary":"#FDF8F6","bgSecondary":"#F5E6E1","bgAccentDark":"#6E3540","bgCinematic":"#2A161A","textPrimary":"#2C1D20","textSecondary":"#6D565B","textInverse":"#FDF8F6","accentGold":"#C7927E"},"frameStyle":"oval","ornamentStyle":"botanical-line","motionPreset":"editorial-smooth"}'::jsonb
  ),
  (
    '11111111-1111-1111-1111-111111111105',
    'dark-cinematic',
    'Dark Cinematic',
    'Atmosfer malam Obsidian Gelap dengan sorotan Champagne Gold ala film dokumenter sinematik.',
    5,
    '{"colors":{"bgPrimary":"#121214","bgSecondary":"#1C1C20","bgAccentDark":"#2A1219","bgCinematic":"#09090B","textPrimary":"#F5F1EA","textSecondary":"#A89F94","textInverse":"#F5F1EA","accentGold":"#D6B36A"},"frameStyle":"sharp-frame","ornamentStyle":"cinematic-glow","motionPreset":"regal-slow"}'::jsonb
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.invitations (
  id, theme_id, slug, title, opening_title,
  groom_name, groom_full_name, groom_child_order, groom_father, groom_mother, groom_instagram,
  bride_name, bride_full_name, bride_child_order, bride_father, bride_mother, bride_instagram,
  wedding_date, quote_text, quote_source, closing_message, love_story, is_published
)
VALUES (
  '22222222-2222-2222-2222-222222222201',
  '11111111-1111-1111-1111-111111111101',
  'andika-sarah',
  'The Wedding of Andika & Sarah',
  'The Wedding of',
  'Andika',
  'Andika Pratama Wijaya, S.T.',
  'Putra Pertama dari',
  'Bapak Ir. Hendra Wijaya',
  'Ibu Ratna Kusumawardhani',
  '@andikawijaya',
  'Sarah',
  'Sarah Nabila Putri, S.Ars.',
  'Putri Kedua dari',
  'Bapak Drs. Ahmad Fauzi',
  'Ibu Siti Aminah Rahmawati',
  '@sarahnabila',
  '2027-02-14 09:00:00+07',
  'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
  'QS. Ar-Rum: 21',
  'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.',
  '[
    {"year":"2021","title":"Pertemuan Pertama","description":"Kami pertama kali bertemu dalam sebuah pameran arsitektur dan desain di Jakarta Selatan. Percakapan singkat tentang ruang dan cahaya menjadi awal perjalanan panjang."},
    {"year":"2023","title":"Menjalin Komitmen","description":"Setelah dua tahun saling mengenal dan bertumbuh bersama, kami sepakat melangkah lebih serius dengan restu kedua keluarga besar."},
    {"year":"2026","title":"Lamaran","description":"Di hadapan keluarga terdekat, cincin pertunangan disematkan sebagai simbol janji untuk membangun rumah tangga yang penuh kasih."},
    {"year":"2027","title":"Hari Bahagia","description":"Dengan penuh rasa syukur, kami mengundang Anda menjadi saksi dimulainya babak baru kehidupan kami sebagai suami dan istri."}
  ]'::jsonb,
  TRUE
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.invitation_sections (invitation_id, section_key, title, subtitle, sort_order, is_enabled)
VALUES
  ('22222222-2222-2222-2222-222222222201', 'cover', 'Opening Cover', 'The Wedding of', 1, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'hero', 'Hero Portrait', '14 Februari 2027', 2, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'intro', 'We Are Getting Married', 'Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa', 3, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'couple', 'The Bride & Groom', 'Mempelai', 4, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'story', 'Our Love Story', 'Perjalanan Cinta Kami', 5, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'countdown', 'Save The Date', 'Menghitung Hari Bahagia', 6, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'event', 'Wedding Events', 'Rangkaian Acara Pernikahan', 7, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'location', 'Venue & Direction', 'Lokasi Acara', 8, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'gallery', 'Captured Moments', 'Galeri Foto', 9, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'rsvp', 'RSVP', 'Konfirmasi Kehadiran', 10, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'wishes', 'Wedding Wishes', 'Doa & Ucapan Restu', 11, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'gift', 'Wedding Gift', 'Tanda Kasih', 12, TRUE),
  ('22222222-2222-2222-2222-222222222201', 'closing', 'Thank You', 'Terima Kasih', 13, TRUE)
ON CONFLICT (invitation_id, section_key) DO NOTHING;

INSERT INTO public.invitation_media (invitation_id, media_type, file_url, caption, aspect_ratio, sort_order)
SELECT * FROM (
  VALUES
    ('22222222-2222-2222-2222-222222222201'::uuid, 'cover', 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85', 'Cover Portrait', 'portrait', 1),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'hero', 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1200&q=85', 'Hero Editorial', 'portrait', 2),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'couple_card', 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85', 'Couple Editorial', 'portrait', 3),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'bride', 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=900&q=85', 'Sarah Nabila Putri', 'portrait', 4),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'groom', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85', 'Andika Pratama Wijaya', 'portrait', 5),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'gallery', 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85', 'Moment I', 'portrait', 6),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'gallery', 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85', 'Moment II', 'portrait', 7),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'gallery', 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85', 'Moment III', 'landscape', 8),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'gallery', 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85', 'Moment IV', 'portrait', 9),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'closing', 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85', 'Closing Portrait', 'portrait', 10)
) AS v(invitation_id, media_type, file_url, caption, aspect_ratio, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.invitation_media WHERE invitation_id = '22222222-2222-2222-2222-222222222201'::uuid
);

INSERT INTO public.events (invitation_id, event_type, title, event_date, start_time, end_time, timezone, venue_name, venue_address, city, maps_url, dress_code, sort_order)
SELECT * FROM (
  VALUES
    ('22222222-2222-2222-2222-222222222201'::uuid, 'akad', 'Akad Nikah', '2027-02-14'::date, '08:30:00'::time, '10:30:00'::time, 'WIB', 'The Glass House — Plataran Menteng', 'Jl. HOS. Cokroaminoto No. 42, Gondangdia, Menteng', 'Jakarta Pusat', 'https://maps.google.com/?q=Plataran+Menteng+Jakarta', 'Ivory & Champagne Attire', 1),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'resepsi', 'Resepsi Pernikahan', '2027-02-14'::date, '11:30:00'::time, '14:30:00'::time, 'WIB', 'Grand Ballroom — The Hermitage Menteng', 'Jl. Cilacap No. 1, Menteng', 'Jakarta Pusat', 'https://maps.google.com/?q=The+Hermitage+a+Tribute+Portfolio+Hotel+Jakarta', 'Formal / Black Tie & Kebaya Modern', 2)
) AS v(invitation_id, event_type, title, event_date, start_time, end_time, timezone, venue_name, venue_address, city, maps_url, dress_code, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.events WHERE invitation_id = '22222222-2222-2222-2222-222222222201'::uuid
);

INSERT INTO public.guests (invitation_id, name, slug_code, category, max_pax)
VALUES
  ('22222222-2222-2222-2222-222222222201', 'Bapak Billy & Partner', 'billy-partner', 'VIP', 2),
  ('22222222-2222-2222-2222-222222222201', 'Keluarga Besar HBLABS', 'keluarga-hblabs', 'Rekan Kerja', 4)
ON CONFLICT (invitation_id, slug_code) DO NOTHING;

INSERT INTO public.wishes (invitation_id, guest_name, relation, message)
SELECT * FROM (
  VALUES
    ('22222222-2222-2222-2222-222222222201'::uuid, 'Billy Kurniawan', 'Sahabat & Partner', 'Selamat menempuh hidup baru Andika dan Sarah! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah, dan selalu dilimpahi kebahagiaan.'),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'Nadia Kusuma', 'Rekan Arsitektur', 'Turut berbahagia melihat perjalanan kalian berdua sampai di hari istimewa ini. Lancar sampai hari H!')
) AS v(invitation_id, guest_name, relation, message)
WHERE NOT EXISTS (
  SELECT 1 FROM public.wishes WHERE invitation_id = '22222222-2222-2222-2222-222222222201'::uuid
);

INSERT INTO public.gift_accounts (invitation_id, provider_type, bank_name, account_number, account_holder, sort_order)
SELECT * FROM (
  VALUES
    ('22222222-2222-2222-2222-222222222201'::uuid, 'bank', 'Bank Central Asia (BCA)', '5271890432', 'Andika Pratama Wijaya', 1),
    ('22222222-2222-2222-2222-222222222201'::uuid, 'bank', 'Bank Mandiri', '1240009876543', 'Sarah Nabila Putri', 2)
) AS v(invitation_id, provider_type, bank_name, account_number, account_holder, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.gift_accounts WHERE invitation_id = '22222222-2222-2222-2222-222222222201'::uuid
);

-- ============================================================================
-- PERMISSIONS (GRANT ACCESS FOR ANON & AUTHENTICATED ROLES)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT INSERT ON public.rsvps, public.wishes TO anon;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT ON TABLES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT INSERT, UPDATE, DELETE ON TABLES TO authenticated;