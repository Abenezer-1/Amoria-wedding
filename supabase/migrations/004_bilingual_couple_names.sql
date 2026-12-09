-- ============================================================================
-- Migration 004: Bilingual Couple Names (English & Amharic)
-- ============================================================================

ALTER TABLE public.weddings
  ADD COLUMN IF NOT EXISTS groom_name_am TEXT,
  ADD COLUMN IF NOT EXISTS bride_name_am TEXT;
