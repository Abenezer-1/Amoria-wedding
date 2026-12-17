-- ============================================================================
-- Migration 006: Private Host / Inviter Hospitality Dashboard Token & RPC
-- ============================================================================

ALTER TABLE public.weddings
  ADD COLUMN IF NOT EXISTS host_dashboard_token UUID NOT NULL DEFAULT gen_random_uuid();

CREATE UNIQUE INDEX IF NOT EXISTS idx_weddings_host_dashboard_token
  ON public.weddings (host_dashboard_token);

-- Security-definer RPC so an inviter holding the secret host_dashboard_token
-- can view their wedding's RSVP feedback and hospitality stats without
-- exposing wedding_rsvps to public/anon table queries.
CREATE OR REPLACE FUNCTION public.get_host_dashboard_by_token(p_token UUID)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_wedding public.weddings%ROWTYPE;
  v_view_count INTEGER := 0;
  v_rsvps JSONB := '[]'::jsonb;
BEGIN
  IF p_token IS NULL THEN
    RETURN NULL;
  END IF;

  SELECT *
  INTO v_wedding
  FROM public.weddings w
  WHERE w.host_dashboard_token = p_token
    AND w.status = 'published'
    AND (w.expires_at IS NULL OR w.expires_at > now())
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  SELECT COUNT(*)::INTEGER
  INTO v_view_count
  FROM public.wedding_page_views pv
  WHERE pv.wedding_id = v_wedding.id;

  SELECT COALESCE(
    jsonb_agg(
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
    ),
    '[]'::jsonb
  )
  INTO v_rsvps
  FROM public.wedding_rsvps r
  WHERE r.wedding_id = v_wedding.id;

  RETURN jsonb_build_object(
    'wedding', jsonb_build_object(
      'id', v_wedding.id,
      'slug', v_wedding.slug,
      'groom_name', v_wedding.groom_name,
      'bride_name', v_wedding.bride_name,
      'groom_name_am', v_wedding.groom_name_am,
      'bride_name_am', v_wedding.bride_name_am,
      'wedding_title', v_wedding.wedding_title,
      'wedding_date', v_wedding.wedding_date,
      'wedding_start_time', v_wedding.wedding_start_time,
      'reception_time', v_wedding.reception_time,
      'timezone', v_wedding.timezone,
      'date_format', v_wedding.date_format,
      'cover_image_url', v_wedding.cover_image_url,
      'template_key', v_wedding.template_key,
      'theme_settings', v_wedding.theme_settings,
      'status', v_wedding.status,
      'rsvp_enabled', v_wedding.rsvp_enabled,
      'view_count', v_view_count
    ),
    'rsvps', v_rsvps
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_host_dashboard_by_token(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_host_dashboard_by_token(UUID) TO anon, authenticated;
