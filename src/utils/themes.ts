import type {
  ButtonStyle,
  DecorativeElement,
  FontCombination,
  TemplateKey,
  ThemeSettings,
} from '@/types/wedding';

export interface ThemePresetDefinition {
  key: TemplateKey;
  name: string;
  tagline: string;
  description: string;
  defaults: ThemeSettings;
  previewGradient: string;
}

export const THEME_PRESETS: Record<TemplateKey, ThemePresetDefinition> = {
  'classic-royal': {
    key: 'classic-royal',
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
    },
  },
  'modern-minimalist': {
    key: 'modern-minimalist',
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
    },
  },
  'romantic-floral': {
    key: 'romantic-floral',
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
    },
  },
  'luxury-dark': {
    key: 'luxury-dark',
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
    },
  },
};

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
  { value: 'none', label: 'None (Clean)' },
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
  if (templateKey === 'luxury-dark') return true;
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
