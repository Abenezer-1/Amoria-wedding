-- ============================================================================
-- Multi-Wedding Digital Invitation Platform
-- Migration 002: Row Level Security (RLS) Policies & Multi-Tenant Isolation
-- ============================================================================

-- Helper function: checks whether a wedding is currently publicly accessible
CREATE OR REPLACE FUNCTION public.is_wedding_public(p_wedding_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.weddings w
    WHERE w.id = p_wedding_id
      AND w.status = 'published'
      AND (w.expires_at IS NULL OR w.expires_at > now())
  );
$$;

-- Helper function: checks whether the current authenticated admin owns a wedding
CREATE OR REPLACE FUNCTION public.is_wedding_owner(p_wedding_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.weddings w
    WHERE w.id = p_wedding_id
      AND w.admin_id = auth.uid()
  );
$$;

-- Enable RLS on all tables
ALTER TABLE public.invitation_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_music ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_page_views ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- 1. invitation_templates policies
-- Public & admins can read active templates. No client-side mutations.
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can read active templates" ON public.invitation_templates;
CREATE POLICY "Public can read active templates"
  ON public.invitation_templates
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- ----------------------------------------------------------------------------
-- 2. weddings policies
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view published non-expired weddings" ON public.weddings;
CREATE POLICY "Public can view published non-expired weddings"
  ON public.weddings
  FOR SELECT
  TO anon, authenticated
  USING (
    status = 'published'
    AND (expires_at IS NULL OR expires_at > now())
  );

DROP POLICY IF EXISTS "Admins can view their own weddings" ON public.weddings;
CREATE POLICY "Admins can view their own weddings"
  ON public.weddings
  FOR SELECT
  TO authenticated
  USING (admin_id = auth.uid());

DROP POLICY IF EXISTS "Admins can create their own weddings" ON public.weddings;
CREATE POLICY "Admins can create their own weddings"
  ON public.weddings
  FOR INSERT
  TO authenticated
  WITH CHECK (admin_id = auth.uid());

DROP POLICY IF EXISTS "Admins can update their own weddings" ON public.weddings;
CREATE POLICY "Admins can update their own weddings"
  ON public.weddings
  FOR UPDATE
  TO authenticated
  USING (admin_id = auth.uid())
  WITH CHECK (admin_id = auth.uid());

DROP POLICY IF EXISTS "Admins can delete their own weddings" ON public.weddings;
CREATE POLICY "Admins can delete their own weddings"
  ON public.weddings
  FOR DELETE
  TO authenticated
  USING (admin_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 3. wedding_photos policies
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view photos of published weddings" ON public.wedding_photos;
CREATE POLICY "Public can view photos of published weddings"
  ON public.wedding_photos
  FOR SELECT
  TO anon, authenticated
  USING (public.is_wedding_public(wedding_id));

DROP POLICY IF EXISTS "Admins can manage photos of their own weddings" ON public.wedding_photos;
CREATE POLICY "Admins can manage photos of their own weddings"
  ON public.wedding_photos
  FOR ALL
  TO authenticated
  USING (public.is_wedding_owner(wedding_id))
  WITH CHECK (public.is_wedding_owner(wedding_id));

-- ----------------------------------------------------------------------------
-- 4. wedding_events policies
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view events of published weddings" ON public.wedding_events;
CREATE POLICY "Public can view events of published weddings"
  ON public.wedding_events
  FOR SELECT
  TO anon, authenticated
  USING (public.is_wedding_public(wedding_id));

DROP POLICY IF EXISTS "Admins can manage events of their own weddings" ON public.wedding_events;
CREATE POLICY "Admins can manage events of their own weddings"
  ON public.wedding_events
  FOR ALL
  TO authenticated
  USING (public.is_wedding_owner(wedding_id))
  WITH CHECK (public.is_wedding_owner(wedding_id));

-- ----------------------------------------------------------------------------
-- 5. wedding_music policies
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view active music of published weddings" ON public.wedding_music;
CREATE POLICY "Public can view active music of published weddings"
  ON public.wedding_music
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true AND public.is_wedding_public(wedding_id));

DROP POLICY IF EXISTS "Admins can manage music of their own weddings" ON public.wedding_music;
CREATE POLICY "Admins can manage music of their own weddings"
  ON public.wedding_music
  FOR ALL
  TO authenticated
  USING (public.is_wedding_owner(wedding_id))
  WITH CHECK (public.is_wedding_owner(wedding_id));

-- ----------------------------------------------------------------------------
-- 6. wedding_rsvps policies
-- Public can ONLY submit RSVPs for published weddings with RSVP enabled.
-- Public CANNOT read, edit, or delete any RSVPs.
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can submit RSVP when enabled on published wedding" ON public.wedding_rsvps;
CREATE POLICY "Public can submit RSVP when enabled on published wedding"
  ON public.wedding_rsvps
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.weddings w
      WHERE w.id = wedding_id
        AND w.status = 'published'
        AND w.rsvp_enabled = true
        AND (w.expires_at IS NULL OR w.expires_at > now())
    )
  );

DROP POLICY IF EXISTS "Admins can view RSVPs for their own weddings" ON public.wedding_rsvps;
CREATE POLICY "Admins can view RSVPs for their own weddings"
  ON public.wedding_rsvps
  FOR SELECT
  TO authenticated
  USING (public.is_wedding_owner(wedding_id));

DROP POLICY IF EXISTS "Admins can delete RSVPs for their own weddings" ON public.wedding_rsvps;
CREATE POLICY "Admins can delete RSVPs for their own weddings"
  ON public.wedding_rsvps
  FOR DELETE
  TO authenticated
  USING (public.is_wedding_owner(wedding_id));

-- ----------------------------------------------------------------------------
-- 7. wedding_page_views policies
-- Public can ONLY insert page views for published weddings.
-- Only the owning admin can read analytics.
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can record page view on published wedding" ON public.wedding_page_views;
CREATE POLICY "Public can record page view on published wedding"
  ON public.wedding_page_views
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (public.is_wedding_public(wedding_id));

DROP POLICY IF EXISTS "Admins can view analytics for their own weddings" ON public.wedding_page_views;
CREATE POLICY "Admins can view analytics for their own weddings"
  ON public.wedding_page_views
  FOR SELECT
  TO authenticated
  USING (public.is_wedding_owner(wedding_id));
