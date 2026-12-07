-- ============================================================================
-- Multi-Wedding Digital Invitation Platform
-- Migration 003: Supabase Storage Bucket & Policies
-- ============================================================================

-- Create a public bucket for wedding photos and background audio files.
-- Objects are stored under: {admin_id}/{wedding_id}/photos/... or {admin_id}/{wedding_id}/music/...
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'wedding-media',
  'wedding-media',
  true,
  20971520, -- 20 MB per file limit
  ARRAY[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'audio/mpeg',
    'audio/mp3',
    'audio/mp4',
    'audio/wav',
    'audio/ogg'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read access so visitors can view photos & play music on invitations
DROP POLICY IF EXISTS "Public read access for wedding-media" ON storage.objects;
CREATE POLICY "Public read access for wedding-media"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'wedding-media');

-- Authenticated admins can only upload into their own {auth.uid()}/... prefix
DROP POLICY IF EXISTS "Admins can upload to their own wedding-media folder" ON storage.objects;
CREATE POLICY "Admins can upload to their own wedding-media folder"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Authenticated admins can only update their own uploaded files
DROP POLICY IF EXISTS "Admins can update their own wedding-media files" ON storage.objects;
CREATE POLICY "Admins can update their own wedding-media files"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  )
  WITH CHECK (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Authenticated admins can only delete their own uploaded files
DROP POLICY IF EXISTS "Admins can delete their own wedding-media files" ON storage.objects;
CREATE POLICY "Admins can delete their own wedding-media files"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
