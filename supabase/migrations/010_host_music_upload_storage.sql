-- ============================================================================
-- Migration 010: Allow Host Dashboard Music Uploads Scoped by Token
-- ============================================================================

DROP POLICY IF EXISTS "Hosts can upload music via valid dashboard token" ON storage.objects;
CREATE POLICY "Hosts can upload music via valid dashboard token"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = 'host-music'
    AND EXISTS (
      SELECT 1
      FROM public.weddings w
      WHERE w.host_dashboard_token::text = (storage.foldername(name))[2]
        AND w.status = 'published'
        AND (w.expires_at IS NULL OR w.expires_at > now())
    )
  );
