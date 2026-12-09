-- ============================================================================
-- Migration 005: Additional Built-in Invitation Templates
-- ============================================================================

INSERT INTO public.invitation_templates (name, description, template_key, default_theme_settings, is_active)
VALUES
  (
    'Habesha Heritage',
    'Inspired by traditional Ethiopian Shemma weave and geometric Tilet motifs with warm gold and crimson accents.',
    'habesha-gold',
    '{"primaryColor":"#a67c2e","secondaryColor":"#8c2d2d","backgroundColor":"#fcf8ef","surfaceColor":"#ffffff","textColor":"#261b12","fontCombination":"royal-serif","buttonStyle":"pill-gold","decorativeElements":"habesha-tilet"}'::jsonb,
    true
  ),
  (
    'Emerald Botanical',
    'Lush garden-estate palette pairing deep emerald and soft sage ivory with delicate olive-branch flourishes.',
    'emerald-garden',
    '{"primaryColor":"#1f5c48","secondaryColor":"#b08a49","backgroundColor":"#f4f8f5","surfaceColor":"#ffffff","textColor":"#14261f","fontCombination":"romantic-script","buttonStyle":"soft-rounded","decorativeElements":"olive-wreath"}'::jsonb,
    true
  ),
  (
    'Midnight Sapphire',
    'Dramatic evening gala aesthetic featuring deep midnight navy velvet, celestial crests, and luminous gold.',
    'midnight-sapphire',
    '{"primaryColor":"#d6b66b","secondaryColor":"#5b7fa6","backgroundColor":"#0c1322","surfaceColor":"#131d33","textColor":"#f3f6fc","fontCombination":"cinematic-serif","buttonStyle":"outlined-gold","decorativeElements":"celestial-gold"}'::jsonb,
    true
  ),
  (
    'Terracotta & Champagne',
    'Earthy terracotta and warm apricot-linen tones crafted for outdoor ceremonies and golden-hour celebrations.',
    'terracotta-sunset',
    '{"primaryColor":"#b8563c","secondaryColor":"#c9945b","backgroundColor":"#fdf6f0","surfaceColor":"#ffffff","textColor":"#331f18","fontCombination":"editorial-sans","buttonStyle":"soft-rounded","decorativeElements":"floral-gold"}'::jsonb,
    true
  )
ON CONFLICT (template_key) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  default_theme_settings = EXCLUDED.default_theme_settings,
  is_active = EXCLUDED.is_active;
