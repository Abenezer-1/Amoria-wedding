-- ============================================================================
-- Migration 008: Event Type Support (Wedding & Birthday) + Birthday Templates
-- ============================================================================

ALTER TABLE public.weddings
  ADD COLUMN IF NOT EXISTS event_type TEXT NOT NULL DEFAULT 'wedding',
  ADD COLUMN IF NOT EXISTS celebrant_age INTEGER;

ALTER TABLE public.weddings
  DROP CONSTRAINT IF EXISTS weddings_event_type_chk;

ALTER TABLE public.weddings
  ADD CONSTRAINT weddings_event_type_chk
  CHECK (event_type IN ('wedding', 'birthday'));

ALTER TABLE public.weddings
  DROP CONSTRAINT IF EXISTS weddings_celebrant_age_chk;

ALTER TABLE public.weddings
  ADD CONSTRAINT weddings_celebrant_age_chk
  CHECK (celebrant_age IS NULL OR (celebrant_age >= 1 AND celebrant_age <= 150));

-- Allow single-celebrant birthday events where bride_name is empty
ALTER TABLE public.weddings
  ALTER COLUMN bride_name DROP NOT NULL;

ALTER TABLE public.weddings
  DROP CONSTRAINT IF EXISTS weddings_names_nonempty_chk;

ALTER TABLE public.weddings
  ADD CONSTRAINT weddings_names_nonempty_chk CHECK (
    char_length(trim(groom_name)) >= 1
    AND (event_type = 'birthday' OR char_length(trim(COALESCE(bride_name, ''))) >= 1)
    AND char_length(trim(wedding_title)) >= 1
  );

CREATE INDEX IF NOT EXISTS idx_weddings_event_type
  ON public.weddings (event_type);

-- Seed built-in birthday templates into invitation_templates
INSERT INTO public.invitation_templates (name, description, template_key, default_theme_settings, is_active)
VALUES
  (
    'Golden Confetti Bash',
    'Warm champagne ivory with festive gold and coral accents, sparkling confetti ornaments, and lively shimmer.',
    'birthday-confetti',
    '{"primaryColor":"#d97706","secondaryColor":"#e11d48","backgroundColor":"#fffaf3","surfaceColor":"#ffffff","textColor":"#291d14","fontCombination":"editorial-sans","buttonStyle":"pill-gold","decorativeElements":"birthday-festive","backgroundEffect":"falling-gold-flakes"}'::jsonb,
    true
  ),
  (
    'Dreamy Pastel Celebration',
    'Soft blush-lavender and rose hues with playful pastel flourishes and drifting silk petals.',
    'birthday-pastel',
    '{"primaryColor":"#9333ea","secondaryColor":"#ec4899","backgroundColor":"#fdf7ff","surfaceColor":"#ffffff","textColor":"#2e1a3b","fontCombination":"romantic-script","buttonStyle":"soft-rounded","decorativeElements":"birthday-festive","backgroundEffect":"floating-petals"}'::jsonb,
    true
  ),
  (
    'Midnight VIP Milestone',
    'Sleek obsidian backdrop with champagne gold and rose-gold highlights crafted for milestone birthdays.',
    'birthday-midnight',
    '{"primaryColor":"#eab308","secondaryColor":"#f43f5e","backgroundColor":"#111119","surfaceColor":"#1b1b29","textColor":"#f8fafc","fontCombination":"cinematic-serif","buttonStyle":"outlined-gold","decorativeElements":"celestial-gold","backgroundEffect":"champagne-shimmer"}'::jsonb,
    true
  ),
  (
    'Sunlit Garden Party',
    'Fresh botanical sage, warm citrus apricot, and natural linen crafted for daytime birthday gatherings.',
    'birthday-garden',
    '{"primaryColor":"#0f766e","secondaryColor":"#f59e0b","backgroundColor":"#f4fbf8","surfaceColor":"#ffffff","textColor":"#132a24","fontCombination":"royal-serif","buttonStyle":"soft-rounded","decorativeElements":"olive-wreath","backgroundEffect":"celestial-twinkle"}'::jsonb,
    true
  )
ON CONFLICT (template_key) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  default_theme_settings = EXCLUDED.default_theme_settings,
  is_active = EXCLUDED.is_active;

-- Update host dashboard RPC so it also exposes event_type and celebrant_age
CREATE OR REPLACE FUNCTION public.get_host_dashboard_by_token(p_token UUID)
RETURNS JSONB
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'wedding', jsonb_build_object(
      'id', w.id,
      'slug', w.slug,
      'event_type', w.event_type,
      'celebrant_age', w.celebrant_age,
      'groom_name', w.groom_name,
      'bride_name', COALESCE(w.bride_name, ''),
      'groom_name_am', w.groom_name_am,
      'bride_name_am', w.bride_name_am,
      'wedding_title', w.wedding_title,
      'wedding_date', w.wedding_date,
      'wedding_start_time', w.wedding_start_time,
      'reception_time', w.reception_time,
      'timezone', w.timezone,
      'date_format', w.date_format,
      'cover_image_url', w.cover_image_url,
      'template_key', w.template_key,
      'theme_settings', w.theme_settings,
      'status', w.status,
      'rsvp_enabled', w.rsvp_enabled,
      'view_count', (
        SELECT COUNT(*)::INTEGER
        FROM public.wedding_page_views pv
        WHERE pv.wedding_id = w.id
      )
    ),
    'rsvps', COALESCE(
      (
        SELECT jsonb_agg(
          jsonb_build_object(
            'id', r.id,
            'wedding_id', r.wedding_id,
            'guest_name', r.guest_name,
            'attendee_count', r.attendee_count,
            'attendance_status', r.attendance_status,
            'message', r.message,
            'created_at', r.created_at
          )
          ORDER BY r.created_at DESC
        )
        FROM public.wedding_rsvps r
        WHERE r.wedding_id = w.id
      ),
      '[]'::jsonb
    )
  )
  FROM public.weddings w
  WHERE p_token IS NOT NULL
    AND w.host_dashboard_token = p_token
    AND w.status = 'published'
    AND (w.expires_at IS NULL OR w.expires_at > now())
  LIMIT 1;
$$;
