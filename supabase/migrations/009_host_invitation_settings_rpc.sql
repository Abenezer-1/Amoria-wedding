-- ============================================================================
-- Migration 009: Inviter Host Dashboard Settings (Song & Module Visibility)
-- ============================================================================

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
      'countdown_enabled', w.countdown_enabled,
      'gallery_enabled', w.gallery_enabled,
      'map_enabled', w.map_enabled,
      'rsvp_enabled', w.rsvp_enabled,
      'music_enabled', w.music_enabled,
      'music_url', COALESCE(
        (
          SELECT m.audio_url
          FROM public.wedding_music m
          WHERE m.wedding_id = w.id
          ORDER BY m.created_at DESC
          LIMIT 1
        ),
        w.music_url
      ),
      'music_title', (
        SELECT m.title
        FROM public.wedding_music m
        WHERE m.wedding_id = w.id
        ORDER BY m.created_at DESC
        LIMIT 1
      ),
      'music_volume', w.music_volume,
      'music_loop', w.music_loop,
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

CREATE OR REPLACE FUNCTION public.update_host_invitation_settings(
  p_token UUID,
  p_countdown_enabled BOOLEAN,
  p_gallery_enabled BOOLEAN,
  p_map_enabled BOOLEAN,
  p_rsvp_enabled BOOLEAN,
  p_music_enabled BOOLEAN,
  p_music_url TEXT,
  p_music_title TEXT,
  p_music_volume NUMERIC DEFAULT 0.6,
  p_music_loop BOOLEAN DEFAULT true
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_wedding_id UUID;
  v_clean_url TEXT;
  v_clean_title TEXT;
  v_safe_volume NUMERIC(3, 2);
BEGIN
  IF p_token IS NULL THEN
    RAISE EXCEPTION 'Invalid host dashboard token.';
  END IF;
  SELECT w.id
  INTO v_wedding_id
  FROM public.weddings w
  WHERE w.host_dashboard_token = p_token
    AND w.status = 'published'
    AND (w.expires_at IS NULL OR w.expires_at > now())
  LIMIT 1;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invitation not found or not published.';
  END IF;
  v_clean_url := NULLIF(trim(COALESCE(p_music_url, '')), '');
  IF v_clean_url IS NOT NULL AND v_clean_url !~* '^https?://' THEN
    RAISE EXCEPTION 'Audio URL must start with http:// or https://';
  END IF;
  v_clean_title := COALESCE(NULLIF(trim(COALESCE(p_music_title, '')), ''), 'Background Music');
  v_safe_volume := LEAST(1.0, GREATEST(0.0, COALESCE(p_music_volume, 0.6)));
  UPDATE public.weddings
  SET
    countdown_enabled = COALESCE(p_countdown_enabled, countdown_enabled),
    gallery_enabled = COALESCE(p_gallery_enabled, gallery_enabled),
    map_enabled = COALESCE(p_map_enabled, map_enabled),
    rsvp_enabled = COALESCE(p_rsvp_enabled, rsvp_enabled),
    music_enabled = COALESCE(p_music_enabled, music_enabled),
    music_url = v_clean_url,
    music_volume = v_safe_volume,
    music_loop = COALESCE(p_music_loop, music_loop)
  WHERE id = v_wedding_id;
  DELETE FROM public.wedding_music
  WHERE wedding_id = v_wedding_id;
  IF v_clean_url IS NOT NULL THEN
    INSERT INTO public.wedding_music (
      wedding_id,
      title,
      audio_url,
      storage_path,
      is_active,
      loop_enabled,
      volume
    ) VALUES (
      v_wedding_id,
      v_clean_title,
      v_clean_url,
      NULL,
      COALESCE(p_music_enabled, false),
      COALESCE(p_music_loop, true),
      v_safe_volume
    );
  END IF;
  RETURN public.get_host_dashboard_by_token(p_token);
END;
$$;

REVOKE ALL ON FUNCTION public.update_host_invitation_settings(UUID, BOOLEAN, BOOLEAN, BOOLEAN, BOOLEAN, BOOLEAN, TEXT, TEXT, NUMERIC, BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_host_invitation_settings(UUID, BOOLEAN, BOOLEAN, BOOLEAN, BOOLEAN, BOOLEAN, TEXT, TEXT, NUMERIC, BOOLEAN) TO anon, authenticated;
