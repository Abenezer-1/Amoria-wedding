-- ============================================================================
-- Migration 007: Enforce Published & Non-Expired Check on Host Dashboard RPC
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
      'groom_name', w.groom_name,
      'bride_name', w.bride_name,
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
