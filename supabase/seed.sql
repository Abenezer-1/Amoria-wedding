-- ============================================================================
-- Optional Demo Seed Script
-- Run this ONLY if you want sample weddings populated for testing.
-- Replace :ADMIN_USER_ID with an actual UUID from auth.users in your Supabase project.
-- ============================================================================

DO $$
DECLARE
  v_admin_id UUID;
  v_wedding_1 UUID := gen_random_uuid();
  v_wedding_2 UUID := gen_random_uuid();
BEGIN
  -- Pick the first existing user in auth.users (or replace with a specific UUID)
  SELECT id INTO v_admin_id FROM auth.users ORDER BY created_at ASC LIMIT 1;

  IF v_admin_id IS NULL THEN
    RAISE NOTICE 'No user found in auth.users yet. Skipping optional demo seed.';
    RETURN;
  END IF;

  INSERT INTO public.weddings (
    id, admin_id, slug, groom_name, bride_name, groom_name_am, bride_name_am, groom_description, bride_description,
    wedding_title, intro_message, family_names, love_story, invitation_message,
    quote_text, quote_author, closing_message, thank_you_message,
    wedding_date, wedding_start_time, reception_time, timezone, date_format,
    cover_image_url, music_enabled, countdown_enabled, gallery_enabled, rsvp_enabled, map_enabled,
    template_key, theme_settings, status
  ) VALUES
  (
    v_wedding_1,
    v_admin_id,
    'abebe-and-almaz',
    'Abebe Kebede',
    'Almaz Tadesse',
    'አበበ ከበደ',
    'አልማዝ ታደሰ',
    'Architect and coffee enthusiast from Addis Ababa.',
    'Pediatric physician with a love for botanical gardens and music.',
    'The Wedding of Abebe & Almaz',
    'Together with our families, we joyfully invite you to share in the beginning of our forever.',
    'The Families of Ato Kebede & Ato Tadesse',
    'What began as a rainy-afternoon conversation at a neighborhood café in Bole blossomed into five unforgettable years of shared dreams, travels across Ethiopia, and endless laughter.',
    'Your presence, prayers, and blessings mean the world to us as we exchange vows and celebrate our union surrounded by the people we love most.',
    'Love is patient, love is kind. It always protects, always trusts, always hopes, always perseveres.',
    '1 Corinthians 13:4-7',
    'We cannot wait to celebrate this sacred milestone with you in Addis Ababa.',
    'With heartfelt gratitude, Abebe & Almaz',
    (CURRENT_DATE + INTERVAL '95 days')::DATE,
    '10:00:00',
    '14:00:00',
    'Africa/Addis_Ababa',
    'MMMM d, yyyy',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
    false, true, true, true, true,
    'classic-royal',
    '{"primaryColor":"#b8893a","secondaryColor":"#7c5a27","backgroundColor":"#fdf9f1","surfaceColor":"#ffffff","textColor":"#2c2218","fontCombination":"royal-serif","buttonStyle":"pill-gold","decorativeElements":"floral-gold"}'::jsonb,
    'published'
  ),
  (
    v_wedding_2,
    v_admin_id,
    'dawit-and-hana',
    'Dawit Bekele',
    'Hana Girma',
    'ዳዊት በቀለ',
    'ሃና ግርማ',
    'Software engineer & jazz pianist.',
    'Interior designer & art curator.',
    'Dawit & Hana — Forever Begins',
    'Join us for an intimate twilight celebration of love, music, and new beginnings.',
    'Families of Bekele & Girma',
    'From university design studios to late-night gallery openings, we discovered a partnership built on curiosity, grace, and joy.',
    'We would be deeply honored to have you dine, dance, and toast with us under the stars.',
    'Two souls with but a single thought, two hearts that beat as one.',
    'Friedrich Halm',
    'Dress in evening attire and bring your warmest smiles.',
    'Thank you for being part of our story.',
    (CURRENT_DATE + INTERVAL '150 days')::DATE,
    '16:30:00',
    '19:00:00',
    'Africa/Addis_Ababa',
    'MMMM d, yyyy',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80',
    false, true, true, true, true,
    'luxury-dark',
    '{"primaryColor":"#d4af37","secondaryColor":"#722f37","backgroundColor":"#120d10","surfaceColor":"#1d1419","textColor":"#f6efe4","fontCombination":"cinematic-serif","buttonStyle":"outlined-gold","decorativeElements":"celestial-gold"}'::jsonb,
    'published'
  );

  INSERT INTO public.wedding_events (
    wedding_id, event_name, venue_name, address, google_maps_url, latitude, longitude, event_date, event_time, display_order
  ) VALUES
  (
    v_wedding_1,
    'Wedding Ceremony',
    'Holy Trinity Cathedral',
    'Arada Sub-City, Addis Ababa, Ethiopia',
    'https://www.google.com/maps/search/?api=1&query=Holy+Trinity+Cathedral+Addis+Ababa',
    9.0309, 38.7664,
    (CURRENT_DATE + INTERVAL '95 days')::DATE,
    '10:00:00',
    0
  ),
  (
    v_wedding_1,
    'Wedding Reception & Dinner',
    'Sheraton Addis Grand Ballroom',
    'Taitu Street, Addis Ababa, Ethiopia',
    'https://www.google.com/maps/search/?api=1&query=Sheraton+Addis+Hotel+Addis+Ababa',
    9.0205, 38.7600,
    (CURRENT_DATE + INTERVAL '95 days')::DATE,
    '14:00:00',
    1
  ),
  (
    v_wedding_2,
    'Twilight Ceremony & Reception',
    'Kuriftu Resort & Spa',
    'Bishoftu, Oromia, Ethiopia',
    'https://www.google.com/maps/search/?api=1&query=Kuriftu+Resort+Bishoftu',
    8.7523, 38.9785,
    (CURRENT_DATE + INTERVAL '150 days')::DATE,
    '16:30:00',
    0
  );

  INSERT INTO public.wedding_photos (
    wedding_id, image_url, caption, category, display_order, is_featured
  ) VALUES
  (v_wedding_1, 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80', 'Our engagement portrait', 'cover', 0, true),
  (v_wedding_1, 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80', 'Golden hour stroll', 'couple', 1, false),
  (v_wedding_1, 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80', 'A quiet promise', 'gallery', 2, false),
  (v_wedding_2, 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80', 'Under the evening lights', 'cover', 0, true),
  (v_wedding_2, 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80', 'Together forever', 'couple', 1, false);
END $$;
