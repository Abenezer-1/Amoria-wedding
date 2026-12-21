-- ============================================================================
-- Migration 011: Full Host Invitation Content Editor & Photo Storage Policy
-- ============================================================================

-- Allow inviter with valid published, non-expired host_dashboard_token to upload photos
DROP POLICY IF EXISTS "Hosts can upload photos via valid dashboard token" ON storage.objects;
CREATE POLICY "Hosts can upload photos via valid dashboard token"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = 'host-photos'
    AND EXISTS (
      SELECT 1
      FROM public.weddings w
      WHERE w.host_dashboard_token::text = (storage.foldername(name))[2]
        AND w.status = 'published'
        AND (w.expires_at IS NULL OR w.expires_at > now())
    )
  );

-- Allow inviter with valid token to delete their own host-uploaded media
DROP POLICY IF EXISTS "Hosts can delete media via valid dashboard token" ON storage.objects;
CREATE POLICY "Hosts can delete media via valid dashboard token"
  ON storage.objects
  FOR DELETE
  TO anon, authenticated
  USING (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] IN ('host-photos', 'host-music')
    AND EXISTS (
      SELECT 1
      FROM public.weddings w
      WHERE w.host_dashboard_token::text = (storage.foldername(name))[2]
        AND w.status = 'published'
        AND (w.expires_at IS NULL OR w.expires_at > now())
    )
  );

-- Update get_host_dashboard_by_token to return full invitation content, photos, events, music, and RSVPs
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
      'groom_description', w.groom_description,
      'bride_description', w.bride_description,
      'wedding_title', w.wedding_title,
      'intro_message', w.intro_message,
      'family_names', w.family_names,
      'love_story', w.love_story,
      'invitation_message', w.invitation_message,
      'quote_text', w.quote_text,
      'quote_author', w.quote_author,
      'closing_message', w.closing_message,
      'thank_you_message', w.thank_you_message,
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
    'photos', COALESCE(
      (
        SELECT jsonb_agg(
          jsonb_build_object(
            'id', p.id,
            'wedding_id', p.wedding_id,
            'image_url', p.image_url,
            'storage_path', p.storage_path,
            'caption', p.caption,
            'category', p.category,
            'display_order', p.display_order,
            'is_featured', p.is_featured,
            'created_at', p.created_at
          )
          ORDER BY p.display_order ASC
        )
        FROM public.wedding_photos p
        WHERE p.wedding_id = w.id
      ),
      '[]'::jsonb
    ),
    'events', COALESCE(
      (
        SELECT jsonb_agg(
          jsonb_build_object(
            'id', e.id,
            'wedding_id', e.wedding_id,
            'event_name', e.event_name,
            'venue_name', e.venue_name,
            'address', e.address,
            'google_maps_url', e.google_maps_url,
            'latitude', e.latitude,
            'longitude', e.longitude,
            'event_date', e.event_date,
            'event_time', e.event_time,
            'display_order', e.display_order,
            'created_at', e.created_at
          )
          ORDER BY e.display_order ASC
        )
        FROM public.wedding_events e
        WHERE e.wedding_id = w.id
      ),
      '[]'::jsonb
    ),
    'music', (
      SELECT jsonb_build_object(
        'id', m.id,
        'wedding_id', m.wedding_id,
        'title', m.title,
        'audio_url', m.audio_url,
        'storage_path', m.storage_path,
        'is_active', m.is_active,
        'loop_enabled', m.loop_enabled,
        'volume', m.volume,
        'created_at', m.created_at
      )
      FROM public.wedding_music m
      WHERE m.wedding_id = w.id
      ORDER BY m.created_at DESC
      LIMIT 1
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

-- Allow inviter to update all non-admin content, events, photos, music, theme, and module toggles
CREATE OR REPLACE FUNCTION public.update_host_invitation_content(
  p_token UUID,
  p_payload JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_wedding_id UUID;
  v_event_type TEXT;
  v_clean_music_url TEXT;
  v_clean_music_title TEXT;
  v_safe_volume NUMERIC(3, 2);
  v_event JSONB;
  v_photo JSONB;
  v_idx INTEGER;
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

  v_event_type := CASE
    WHEN (p_payload->>'event_type') = 'birthday' THEN 'birthday'
    ELSE 'wedding'
  END;

  v_clean_music_url := NULLIF(trim(COALESCE(p_payload->>'music_url', '')), '');
  IF v_clean_music_url IS NOT NULL AND v_clean_music_url !~* '^https?://' THEN
    RAISE EXCEPTION 'Audio URL must start with http:// or https://';
  END IF;

  v_clean_music_title := COALESCE(
    NULLIF(trim(COALESCE(p_payload->>'music_title', '')), ''),
    'Background Music'
  );
  v_safe_volume := LEAST(
    1.0,
    GREATEST(0.0, COALESCE((p_payload->>'music_volume')::NUMERIC, 0.6))
  );

  UPDATE public.weddings
  SET
    event_type = v_event_type,
    celebrant_age = CASE
      WHEN v_event_type = 'birthday' AND NULLIF(trim(COALESCE(p_payload->>'celebrant_age', '')), '') IS NOT NULL
        THEN (p_payload->>'celebrant_age')::INTEGER
      ELSE NULL
    END,
    groom_name = COALESCE(NULLIF(trim(COALESCE(p_payload->>'groom_name', '')), ''), groom_name),
    bride_name = CASE
      WHEN v_event_type = 'birthday' THEN NULL
      ELSE NULLIF(trim(COALESCE(p_payload->>'bride_name', '')), '')
    END,
    groom_name_am = NULLIF(trim(COALESCE(p_payload->>'groom_name_am', '')), ''),
    bride_name_am = CASE
      WHEN v_event_type = 'birthday' THEN NULL
      ELSE NULLIF(trim(COALESCE(p_payload->>'bride_name_am', '')), '')
    END,
    groom_description = NULLIF(trim(COALESCE(p_payload->>'groom_description', '')), ''),
    bride_description = NULLIF(trim(COALESCE(p_payload->>'bride_description', '')), ''),
    wedding_title = COALESCE(NULLIF(trim(COALESCE(p_payload->>'wedding_title', '')), ''), wedding_title),
    intro_message = NULLIF(trim(COALESCE(p_payload->>'intro_message', '')), ''),
    family_names = NULLIF(trim(COALESCE(p_payload->>'family_names', '')), ''),
    love_story = NULLIF(trim(COALESCE(p_payload->>'love_story', '')), ''),
    invitation_message = COALESCE(NULLIF(trim(COALESCE(p_payload->>'invitation_message', '')), ''), invitation_message),
    quote_text = NULLIF(trim(COALESCE(p_payload->>'quote_text', '')), ''),
    quote_author = NULLIF(trim(COALESCE(p_payload->>'quote_author', '')), ''),
    closing_message = NULLIF(trim(COALESCE(p_payload->>'closing_message', '')), ''),
    thank_you_message = NULLIF(trim(COALESCE(p_payload->>'thank_you_message', '')), ''),
    wedding_date = COALESCE(NULLIF(trim(COALESCE(p_payload->>'wedding_date', '')), '')::DATE, wedding_date),
    wedding_start_time = COALESCE(NULLIF(trim(COALESCE(p_payload->>'wedding_start_time', '')), '')::TIME, wedding_start_time),
    reception_time = CASE
      WHEN NULLIF(trim(COALESCE(p_payload->>'reception_time', '')), '') IS NOT NULL
        THEN (p_payload->>'reception_time')::TIME
      ELSE NULL
    END,
    timezone = COALESCE(NULLIF(trim(COALESCE(p_payload->>'timezone', '')), ''), timezone),
    date_format = COALESCE(NULLIF(trim(COALESCE(p_payload->>'date_format', '')), ''), date_format),
    cover_image_url = NULLIF(trim(COALESCE(p_payload->>'cover_image_url', '')), ''),
    music_url = v_clean_music_url,
    music_enabled = COALESCE((p_payload->>'music_enabled')::BOOLEAN, music_enabled),
    music_volume = v_safe_volume,
    music_loop = COALESCE((p_payload->>'music_loop')::BOOLEAN, music_loop),
    countdown_enabled = COALESCE((p_payload->>'countdown_enabled')::BOOLEAN, countdown_enabled),
    gallery_enabled = COALESCE((p_payload->>'gallery_enabled')::BOOLEAN, gallery_enabled),
    rsvp_enabled = COALESCE((p_payload->>'rsvp_enabled')::BOOLEAN, rsvp_enabled),
    map_enabled = COALESCE((p_payload->>'map_enabled')::BOOLEAN, map_enabled),
    template_key = COALESCE(NULLIF(trim(COALESCE(p_payload->>'template_key', '')), ''), template_key),
    theme_settings = COALESCE(p_payload->'theme_settings', theme_settings),
    updated_at = now()
  WHERE id = v_wedding_id;

  -- Replace events
  IF jsonb_typeof(p_payload->'events') = 'array' THEN
    DELETE FROM public.wedding_events WHERE wedding_id = v_wedding_id;
    v_idx := 0;
    FOR v_event IN SELECT value FROM jsonb_array_elements(p_payload->'events')
    LOOP
      INSERT INTO public.wedding_events (
        wedding_id,
        event_name,
        venue_name,
        address,
        google_maps_url,
        latitude,
        longitude,
        event_date,
        event_time,
        display_order
      ) VALUES (
        v_wedding_id,
        COALESCE(v_event->>'event_name', ''),
        COALESCE(v_event->>'venue_name', ''),
        COALESCE(v_event->>'address', ''),
        NULLIF(trim(COALESCE(v_event->>'google_maps_url', '')), ''),
        CASE
          WHEN NULLIF(trim(COALESCE(v_event->>'latitude', '')), '') IS NOT NULL
            THEN (v_event->>'latitude')::DOUBLE PRECISION
          ELSE NULL
        END,
        CASE
          WHEN NULLIF(trim(COALESCE(v_event->>'longitude', '')), '') IS NOT NULL
            THEN (v_event->>'longitude')::DOUBLE PRECISION
          ELSE NULL
        END,
        (v_event->>'event_date')::DATE,
        (v_event->>'event_time')::TIME,
        COALESCE((v_event->>'display_order')::INTEGER, v_idx)
      );
      v_idx := v_idx + 1;
    END LOOP;
  END IF;

  -- Replace photos
  IF jsonb_typeof(p_payload->'photos') = 'array' THEN
    DELETE FROM public.wedding_photos WHERE wedding_id = v_wedding_id;
    v_idx := 0;
    FOR v_photo IN SELECT value FROM jsonb_array_elements(p_payload->'photos')
    LOOP
      INSERT INTO public.wedding_photos (
        wedding_id,
        image_url,
        storage_path,
        caption,
        category,
        display_order,
        is_featured
      ) VALUES (
        v_wedding_id,
        COALESCE(v_photo->>'image_url', ''),
        NULLIF(trim(COALESCE(v_photo->>'storage_path', '')), ''),
        NULLIF(trim(COALESCE(v_photo->>'caption', '')), ''),
        COALESCE(NULLIF(trim(COALESCE(v_photo->>'category', '')), ''), 'gallery'),
        COALESCE((v_photo->>'display_order')::INTEGER, v_idx),
        COALESCE((v_photo->>'is_featured')::BOOLEAN, false)
      );
      v_idx := v_idx + 1;
    END LOOP;
  END IF;

  -- Replace music track
  DELETE FROM public.wedding_music WHERE wedding_id = v_wedding_id;
  IF v_clean_music_url IS NOT NULL THEN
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
      v_clean_music_title,
      v_clean_music_url,
      NULLIF(trim(COALESCE(p_payload->>'music_storage_path', '')), ''),
      COALESCE((p_payload->>'music_enabled')::BOOLEAN, false),
      COALESCE((p_payload->>'music_loop')::BOOLEAN, true),
      v_safe_volume
    );
  END IF;

  RETURN public.get_host_dashboard_by_token(p_token);
END;
$$;

REVOKE ALL ON FUNCTION public.update_host_invitation_content(UUID, JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_host_invitation_content(UUID, JSONB) TO anon, authenticated;
