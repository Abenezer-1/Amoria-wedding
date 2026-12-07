-- ============================================================================
-- Multi-Wedding Digital Invitation Platform
-- Migration 001: Initial Schema, Indexes, Constraints, and Triggers
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. invitation_templates
-- Reusable design templates for wedding invitations.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.invitation_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  preview_image_url TEXT,
  template_key TEXT NOT NULL UNIQUE,
  default_theme_settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_invitation_templates_active
  ON public.invitation_templates (is_active, template_key);

-- ----------------------------------------------------------------------------
-- 2. weddings
-- Core multi-tenant wedding entity. Each row is an independent wedding.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.weddings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  groom_name TEXT NOT NULL,
  bride_name TEXT NOT NULL,
  groom_description TEXT,
  bride_description TEXT,
  wedding_title TEXT NOT NULL,
  intro_message TEXT,
  family_names TEXT,
  love_story TEXT,
  invitation_message TEXT NOT NULL,
  quote_text TEXT,
  quote_author TEXT,
  closing_message TEXT,
  thank_you_message TEXT,
  wedding_date DATE NOT NULL,
  wedding_start_time TIME NOT NULL,
  reception_time TIME,
  timezone TEXT NOT NULL DEFAULT 'Africa/Addis_Ababa',
  date_format TEXT NOT NULL DEFAULT 'MMMM d, yyyy',
  cover_image_url TEXT,
  music_url TEXT,
  music_enabled BOOLEAN NOT NULL DEFAULT false,
  music_volume NUMERIC(3, 2) NOT NULL DEFAULT 0.60,
  music_loop BOOLEAN NOT NULL DEFAULT true,
  countdown_enabled BOOLEAN NOT NULL DEFAULT true,
  gallery_enabled BOOLEAN NOT NULL DEFAULT true,
  rsvp_enabled BOOLEAN NOT NULL DEFAULT true,
  map_enabled BOOLEAN NOT NULL DEFAULT true,
  template_id UUID REFERENCES public.invitation_templates(id) ON DELETE SET NULL,
  template_key TEXT NOT NULL DEFAULT 'classic-royal',
  theme_settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  seo_title TEXT,
  seo_description TEXT,
  social_image_url TEXT,
  expires_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT weddings_slug_format_chk CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  CONSTRAINT weddings_slug_length_chk CHECK (char_length(slug) BETWEEN 3 AND 100),
  CONSTRAINT weddings_status_chk CHECK (status IN ('draft', 'published', 'archived')),
  CONSTRAINT weddings_music_volume_chk CHECK (music_volume >= 0 AND music_volume <= 1),
  CONSTRAINT weddings_names_nonempty_chk CHECK (
    char_length(trim(groom_name)) >= 1
    AND char_length(trim(bride_name)) >= 1
    AND char_length(trim(wedding_title)) >= 1
  )
);

CREATE INDEX IF NOT EXISTS idx_weddings_admin_id ON public.weddings (admin_id);
CREATE INDEX IF NOT EXISTS idx_weddings_status ON public.weddings (status);
CREATE INDEX IF NOT EXISTS idx_weddings_created_at ON public.weddings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_weddings_slug_status ON public.weddings (slug, status);

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_weddings_updated_at ON public.weddings;
CREATE TRIGGER trg_weddings_updated_at
  BEFORE UPDATE ON public.weddings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. wedding_photos
-- Photos strictly scoped to a wedding_id.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wedding_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES public.weddings(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  caption TEXT,
  category TEXT NOT NULL DEFAULT 'gallery',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT wedding_photos_category_chk CHECK (
    category IN ('cover', 'groom', 'bride', 'couple', 'gallery')
  ),
  CONSTRAINT wedding_photos_order_chk CHECK (display_order >= 0)
);

CREATE INDEX IF NOT EXISTS idx_wedding_photos_wedding_order
  ON public.wedding_photos (wedding_id, display_order, created_at);

-- ----------------------------------------------------------------------------
-- 4. wedding_events
-- Ceremony, reception, and other event locations scoped to a wedding_id.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wedding_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES public.weddings(id) ON DELETE CASCADE,
  event_name TEXT NOT NULL,
  venue_name TEXT NOT NULL,
  address TEXT NOT NULL,
  google_maps_url TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT wedding_events_order_chk CHECK (display_order >= 0),
  CONSTRAINT wedding_events_lat_chk CHECK (latitude IS NULL OR (latitude BETWEEN -90 AND 90)),
  CONSTRAINT wedding_events_lng_chk CHECK (longitude IS NULL OR (longitude BETWEEN -180 AND 180))
);

CREATE INDEX IF NOT EXISTS idx_wedding_events_wedding_order
  ON public.wedding_events (wedding_id, display_order, event_date, event_time);

-- ----------------------------------------------------------------------------
-- 5. wedding_music
-- Background audio tracks scoped to a wedding_id.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wedding_music (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES public.weddings(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  storage_path TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  loop_enabled BOOLEAN NOT NULL DEFAULT true,
  volume NUMERIC(3, 2) NOT NULL DEFAULT 0.60,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT wedding_music_volume_chk CHECK (volume >= 0 AND volume <= 1)
);

CREATE INDEX IF NOT EXISTS idx_wedding_music_wedding_active
  ON public.wedding_music (wedding_id, is_active);

-- ----------------------------------------------------------------------------
-- 6. wedding_rsvps
-- Guest RSVP submissions scoped to a wedding_id. Private to the owning admin.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wedding_rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES public.weddings(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  attendee_count INTEGER NOT NULL DEFAULT 1,
  attendance_status TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT wedding_rsvps_guest_name_chk CHECK (
    char_length(trim(guest_name)) BETWEEN 1 AND 120
  ),
  CONSTRAINT wedding_rsvps_attendee_count_chk CHECK (
    attendee_count BETWEEN 1 AND 20
  ),
  CONSTRAINT wedding_rsvps_status_chk CHECK (
    attendance_status IN ('attending', 'not_attending')
  ),
  CONSTRAINT wedding_rsvps_message_chk CHECK (
    message IS NULL OR char_length(message) <= 1000
  )
);

CREATE INDEX IF NOT EXISTS idx_wedding_rsvps_wedding_created
  ON public.wedding_rsvps (wedding_id, created_at DESC);

-- Sanitize and normalize RSVP input before insert
CREATE OR REPLACE FUNCTION public.sanitize_wedding_rsvp()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.guest_name = trim(NEW.guest_name);
  IF NEW.message IS NOT NULL THEN
    NEW.message = nullif(trim(NEW.message), '');
  END IF;
  IF NEW.attendance_status = 'not_attending' THEN
    NEW.attendee_count = 1;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_wedding_rsvps_sanitize ON public.wedding_rsvps;
CREATE TRIGGER trg_wedding_rsvps_sanitize
  BEFORE INSERT ON public.wedding_rsvps
  FOR EACH ROW
  EXECUTE FUNCTION public.sanitize_wedding_rsvp();

-- ----------------------------------------------------------------------------
-- 7. wedding_page_views
-- Lightweight view analytics scoped to a wedding_id.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wedding_page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wedding_id UUID NOT NULL REFERENCES public.weddings(id) ON DELETE CASCADE,
  viewed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  referrer TEXT
);

CREATE INDEX IF NOT EXISTS idx_wedding_page_views_wedding_viewed
  ON public.wedding_page_views (wedding_id, viewed_at DESC);

-- ----------------------------------------------------------------------------
-- 8. Seed built-in invitation templates
-- ----------------------------------------------------------------------------
INSERT INTO public.invitation_templates (name, description, template_key, default_theme_settings, is_active)
VALUES
  (
    'Classic Royal Wedding',
    'Cream and brushed gold palette with timeless serif typography, ornamental borders, and botanical flourishes.',
    'classic-royal',
    '{"primaryColor":"#b8893a","secondaryColor":"#7c5a27","backgroundColor":"#fdf9f1","surfaceColor":"#ffffff","textColor":"#2c2218","fontCombination":"royal-serif","buttonStyle":"pill-gold","decorativeElements":"floral-gold"}'::jsonb,
    true
  ),
  (
    'Modern Minimalist',
    'Crisp alabaster and warm sand tones with architectural typography and generous editorial whitespace.',
    'modern-minimalist',
    '{"primaryColor":"#2f2a25","secondaryColor":"#8b7d6b","backgroundColor":"#faf8f5","surfaceColor":"#ffffff","textColor":"#1d1b18","fontCombination":"editorial-sans","buttonStyle":"sharp-minimal","decorativeElements":"minimal-lines"}'::jsonb,
    true
  ),
  (
    'Romantic Floral',
    'Blush rose and soft ivory hues paired with delicate botanical accents and lyrical calligraphy.',
    'romantic-floral',
    '{"primaryColor":"#b56372","secondaryColor":"#7e8f76","backgroundColor":"#fff9fa","surfaceColor":"#ffffff","textColor":"#3a2429","fontCombination":"romantic-script","buttonStyle":"soft-rounded","decorativeElements":"rose-botanical"}'::jsonb,
    true
  ),
  (
    'Luxury Dark',
    'Deep obsidian and burgundy velvet with luminous champagne-gold accents and cinematic contrast.',
    'luxury-dark',
    '{"primaryColor":"#d4af37","secondaryColor":"#722f37","backgroundColor":"#120d10","surfaceColor":"#1d1419","textColor":"#f6efe4","fontCombination":"cinematic-serif","buttonStyle":"outlined-gold","decorativeElements":"celestial-gold"}'::jsonb,
    true
  )
ON CONFLICT (template_key) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  default_theme_settings = EXCLUDED.default_theme_settings,
  is_active = EXCLUDED.is_active;
