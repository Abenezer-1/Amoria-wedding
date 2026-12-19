import type {
  BackgroundEffect,
  ButtonStyle,
  DecorativeElement,
  EventType,
  FontCombination,
  TemplateKey,
  ThemeSettings,
} from '@/types/wedding';

export interface ThemePresetDefinition {
  key: TemplateKey;
  category: EventType;
  name: string;
  tagline: string;
  description: string;
  defaults: ThemeSettings;
  previewGradient: string;
}

export const THEME_PRESETS: Record<TemplateKey, ThemePresetDefinition> = {
  'classic-royal': {
    key: 'classic-royal',
    category: 'wedding',
    name: 'Classic Royal Wedding',
    tagline: 'Cream, brushed gold & heirloom elegance',
    description:
      'Cream and brushed gold palette with timeless serif typography, ornamental frames, and delicate floral flourishes.',
    previewGradient: 'linear-gradient(135deg, #fdf9f1 0%, #f5e6c8 100%)',
    defaults: {
      primaryColor: '#b8893a',
      secondaryColor: '#7c5a27',
      backgroundColor: '#fdf9f1',
      surfaceColor: '#ffffff',
      textColor: '#2c2218',
      fontCombination: 'royal-serif',
      buttonStyle: 'pill-gold',
      decorativeElements: 'floral-gold',
      backgroundEffect: 'champagne-shimmer',
    },
  },
  'modern-minimalist': {
    key: 'modern-minimalist',
    category: 'wedding',
    name: 'Modern Minimalist',
    tagline: 'Warm alabaster, clean lines & editorial poise',
    description:
      'White and warm beige tones with crisp architectural typography, generous whitespace, and photography-first layout.',
    previewGradient: 'linear-gradient(135deg, #faf8f5 0%, #ebe5dc 100%)',
    defaults: {
      primaryColor: '#2f2a25',
      secondaryColor: '#8b7d6b',
      backgroundColor: '#faf8f5',
      surfaceColor: '#ffffff',
      textColor: '#1d1b18',
      fontCombination: 'editorial-sans',
      buttonStyle: 'sharp-minimal',
      decorativeElements: 'minimal-lines',
      backgroundEffect: 'none',
    },
  },
  'romantic-floral': {
    key: 'romantic-floral',
    category: 'wedding',
    name: 'Romantic Floral',
    tagline: 'Blush rose, ivory & botanical grace',
    description:
      'Soft blush pink and ivory hues accented with botanical rose illustrations and lyrical calligraphy.',
    previewGradient: 'linear-gradient(135deg, #fff9fa 0%, #f9e4e8 100%)',
    defaults: {
      primaryColor: '#b56372',
      secondaryColor: '#7e8f76',
      backgroundColor: '#fff9fa',
      surfaceColor: '#ffffff',
      textColor: '#3a2429',
      fontCombination: 'romantic-script',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'rose-botanical',
      backgroundEffect: 'floating-petals',
    },
  },
  'luxury-dark': {
    key: 'luxury-dark',
    category: 'wedding',
    name: 'Luxury Dark',
    tagline: 'Deep burgundy, obsidian & champagne gold',
    description:
      'Velvety burgundy and obsidian dark backdrop illuminated by luminous gold typography and cinematic contrast.',
    previewGradient: 'linear-gradient(135deg, #120d10 0%, #3b1721 100%)',
    defaults: {
      primaryColor: '#d4af37',
      secondaryColor: '#8f3443',
      backgroundColor: '#120d10',
      surfaceColor: '#1d1419',
      textColor: '#f6efe4',
      fontCombination: 'cinematic-serif',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'champagne-shimmer',
    },
  },
  'habesha-gold': {
    key: 'habesha-gold',
    category: 'wedding',
    name: 'Habesha Heritage',
    tagline: 'Woven ivory, ceremonial crimson & burnished gold',
    description:
      'Inspired by traditional Ethiopian Shemma weave and geometric Tilet motifs with warm gold and crimson accents.',
    previewGradient: 'linear-gradient(135deg, #fcf8ef 0%, #f1dfb8 65%, #e7c998 100%)',
    defaults: {
      primaryColor: '#a67c2e',
      secondaryColor: '#8c2d2d',
      backgroundColor: '#fcf8ef',
      surfaceColor: '#ffffff',
      textColor: '#261b12',
      fontCombination: 'royal-serif',
      buttonStyle: 'pill-gold',
      decorativeElements: 'habesha-tilet',
      backgroundEffect: 'falling-gold-flakes',
    },
  },
  'emerald-garden': {
    key: 'emerald-garden',
    category: 'wedding',
    name: 'Emerald Botanical',
    tagline: 'Forest emerald, misty sage & antique brass',
    description:
      'Lush garden-estate palette pairing deep emerald and soft sage ivory with delicate olive-branch flourishes.',
    previewGradient: 'linear-gradient(135deg, #f4f8f5 0%, #d5e8dc 100%)',
    defaults: {
      primaryColor: '#1f5c48',
      secondaryColor: '#b08a49',
      backgroundColor: '#f4f8f5',
      surfaceColor: '#ffffff',
      textColor: '#14261f',
      fontCombination: 'romantic-script',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'olive-wreath',
      backgroundEffect: 'floating-petals',
    },
  },
  'midnight-sapphire': {
    key: 'midnight-sapphire',
    category: 'wedding',
    name: 'Midnight Sapphire',
    tagline: 'Royal navy, sapphire mist & moonlight gold',
    description:
      'Dramatic evening gala aesthetic featuring deep midnight navy velvet, celestial crests, and luminous gold.',
    previewGradient: 'linear-gradient(135deg, #0c1322 0%, #1c2e4f 100%)',
    defaults: {
      primaryColor: '#d6b66b',
      secondaryColor: '#5b7fa6',
      backgroundColor: '#0c1322',
      surfaceColor: '#131d33',
      textColor: '#f3f6fc',
      fontCombination: 'cinematic-serif',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'celestial-twinkle',
    },
  },
  'terracotta-sunset': {
    key: 'terracotta-sunset',
    category: 'wedding',
    name: 'Terracotta & Champagne',
    tagline: 'Sunlit clay, warm linen & amber sand',
    description:
      'Earthy terracotta and warm apricot-linen tones crafted for outdoor ceremonies and golden-hour celebrations.',
    previewGradient: 'linear-gradient(135deg, #fdf6f0 0%, #f5dcd0 100%)',
    defaults: {
      primaryColor: '#b8563c',
      secondaryColor: '#c9945b',
      backgroundColor: '#fdf6f0',
      surfaceColor: '#ffffff',
      textColor: '#331f18',
      fontCombination: 'editorial-sans',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'floral-gold',
      backgroundEffect: 'falling-gold-flakes',
    },
  },
  'birthday-confetti': {
    key: 'birthday-confetti',
    category: 'birthday',
    name: 'Golden Confetti Bash',
    tagline: 'Festive gold, warm coral & sparkling joy',
    description:
      'Warm champagne ivory with festive gold and coral accents, celebratory confetti ornaments, and lively shimmer.',
    previewGradient: 'linear-gradient(135deg, #fffaf3 0%, #fde4c8 60%, #fcd5dc 100%)',
    defaults: {
      primaryColor: '#d97706',
      secondaryColor: '#e11d48',
      backgroundColor: '#fffaf3',
      surfaceColor: '#ffffff',
      textColor: '#291d14',
      fontCombination: 'editorial-sans',
      buttonStyle: 'pill-gold',
      decorativeElements: 'birthday-festive',
      backgroundEffect: 'falling-gold-flakes',
    },
  },
  'birthday-pastel': {
    key: 'birthday-pastel',
    category: 'birthday',
    name: 'Dreamy Pastel Celebration',
    tagline: 'Lavender mist, blush rose & soft petals',
    description:
      'Soft blush-lavender and rose hues paired with playful flourishes and drifting silk petals.',
    previewGradient: 'linear-gradient(135deg, #fdf7ff 0%, #f3e1fc 60%, #fce1ee 100%)',
    defaults: {
      primaryColor: '#9333ea',
      secondaryColor: '#ec4899',
      backgroundColor: '#fdf7ff',
      surfaceColor: '#ffffff',
      textColor: '#2e1a3b',
      fontCombination: 'romantic-script',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'birthday-festive',
      backgroundEffect: 'floating-petals',
    },
  },
  'birthday-midnight': {
    key: 'birthday-midnight',
    category: 'birthday',
    name: 'Midnight VIP Milestone',
    tagline: 'Obsidian night, rose-gold & champagne sparkle',
    description:
      'Sleek obsidian backdrop with champagne gold and rose-gold highlights crafted for milestone birthdays.',
    previewGradient: 'linear-gradient(135deg, #111119 0%, #2b192c 100%)',
    defaults: {
      primaryColor: '#eab308',
      secondaryColor: '#f43f5e',
      backgroundColor: '#111119',
      surfaceColor: '#1b1b29',
      textColor: '#f8fafc',
      fontCombination: 'cinematic-serif',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'champagne-shimmer',
    },
  },
  'birthday-garden': {
    key: 'birthday-garden',
    category: 'birthday',
    name: 'Sunlit Garden Party',
    tagline: 'Fresh emerald teal, citrus gold & sunlit linen',
    description:
      'Fresh botanical sage, warm citrus amber, and natural linen crafted for daytime birthday gatherings.',
    previewGradient: 'linear-gradient(135deg, #f4fbf8 0%, #d3f2e6 65%, #fef0d3 100%)',
    defaults: {
      primaryColor: '#0f766e',
      secondaryColor: '#f59e0b',
      backgroundColor: '#f4fbf8',
      surfaceColor: '#ffffff',
      textColor: '#132a24',
      fontCombination: 'royal-serif',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'olive-wreath',
      backgroundEffect: 'celestial-twinkle',
    },
  },
};

export function getTemplatesForEventType(eventType: EventType): ThemePresetDefinition[] {
  return Object.values(THEME_PRESETS).filter((preset) => preset.category === eventType);
}

export function getDefaultTemplateForEventType(eventType: EventType): TemplateKey {
  return eventType === 'birthday' ? 'birthday-confetti' : 'classic-royal';
}

export const FONT_COMBINATIONS: Record<
  FontCombination,
  {
    label: string;
    description: string;
    displayClass: string;
    scriptClass: string;
    bodyClass: string;
  }
> = {
  'royal-serif': {
    label: 'Royal Serif & Script',
    description: 'Cormorant Garamond + Great Vibes + Lora',
    displayClass: 'font-royal-display',
    scriptClass: 'font-script',
    bodyClass: 'font-editorial-body',
  },
  'editorial-sans': {
    label: 'Modern Editorial',
    description: 'Playfair Display + Montserrat',
    displayClass: 'font-playfair',
    scriptClass: 'font-playfair italic',
    bodyClass: 'font-modern-sans',
  },
  'romantic-script': {
    label: 'Romantic Calligraphy',
    description: 'Great Vibes + Cormorant Garamond + Lora',
    displayClass: 'font-royal-display',
    scriptClass: 'font-script',
    bodyClass: 'font-editorial-body',
  },
  'cinematic-serif': {
    label: 'Cinematic Classic',
    description: 'Cinzel + Cormorant Garamond + Montserrat',
    displayClass: 'font-cinzel',
    scriptClass: 'font-script',
    bodyClass: 'font-modern-sans',
  },
};

export const BUTTON_STYLE_OPTIONS: { value: ButtonStyle; label: string }[] = [
  { value: 'pill-gold', label: 'Pill Classic' },
  { value: 'sharp-minimal', label: 'Sharp Minimal' },
  { value: 'soft-rounded', label: 'Soft Rounded' },
  { value: 'outlined-gold', label: 'Outlined Luxury' },
];

export const DECORATIVE_ELEMENT_OPTIONS: {
  value: DecorativeElement;
  label: string;
}[] = [
  { value: 'floral-gold', label: 'Golden Botanical' },
  { value: 'minimal-lines', label: 'Minimal Hairlines' },
  { value: 'rose-botanical', label: 'Romantic Rose' },
  { value: 'celestial-gold', label: 'Celestial Crest' },
  { value: 'habesha-tilet', label: 'Habesha Tilet Geometric' },
  { value: 'olive-wreath', label: 'Olive & Botanical Wreath' },
  { value: 'birthday-festive', label: 'Festive Stars & Confetti' },
  { value: 'none', label: 'None (Clean)' },
];

export const BACKGROUND_EFFECT_OPTIONS: {
  value: BackgroundEffect;
  label: string;
}[] = [
  { value: 'champagne-shimmer', label: 'Champagne Shimmer' },
  { value: 'falling-gold-flakes', label: 'Falling Gold Sparkles' },
  { value: 'floating-petals', label: 'Floating Petals' },
  { value: 'celestial-twinkle', label: 'Celestial Starlight' },
  { value: 'royal-ribbons', label: 'Golden Hearts & Dust' },
  { value: 'none', label: 'None (Static)' },
];

export function resolveThemeSettings(
  templateKey: TemplateKey,
  overrides?: Partial<ThemeSettings> | null
): ThemeSettings {
  const preset = THEME_PRESETS[templateKey] ?? THEME_PRESETS['classic-royal'];
  return {
    ...preset.defaults,
    ...(overrides ?? {}),
  };
}

export function isDarkTheme(theme: ThemeSettings, templateKey: TemplateKey): boolean {
  if (
    templateKey === 'luxury-dark' ||
    templateKey === 'midnight-sapphire' ||
    templateKey === 'birthday-midnight'
  ) {
    return true;
  }
  const hex = theme.backgroundColor.replace('#', '');
  if (hex.length !== 6) return false;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

export function getButtonClasses(style: ButtonStyle): string {
  switch (style) {
    case 'sharp-minimal':
      return 'rounded-none tracking-[0.2em] uppercase text-xs font-medium';
    case 'soft-rounded':
      return 'rounded-2xl tracking-wide font-medium';
    case 'outlined-gold':
      return 'rounded-full tracking-[0.16em] uppercase text-xs font-semibold border';
    case 'pill-gold':
    default:
      return 'rounded-full tracking-[0.12em] uppercase text-xs font-semibold';
  }
}
