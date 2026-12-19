import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid administrator email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const weddingEventSchema = z.object({
  id: z.string().optional(),
  event_name: z.string().trim().min(1, 'Event name is required').max(120),
  venue_name: z.string().trim().min(1, 'Venue name is required').max(160),
  address: z.string().trim().min(1, 'Full address is required').max(300),
  google_maps_url: z
    .string()
    .trim()
    .refine(
      (val) => !val || val.startsWith('http://') || val.startsWith('https://'),
      'Google Maps URL must start with http:// or https://'
    )
    .optional()
    .or(z.literal('')),
  latitude: z
    .union([z.number().min(-90).max(90), z.nan(), z.null()])
    .optional()
    .transform((v) => (typeof v === 'number' && !Number.isNaN(v) ? v : null)),
  longitude: z
    .union([z.number().min(-180).max(180), z.nan(), z.null()])
    .optional()
    .transform((v) => (typeof v === 'number' && !Number.isNaN(v) ? v : null)),
  event_date: z.string().min(1, 'Event date is required'),
  event_time: z.string().min(1, 'Event time is required'),
  display_order: z.number().int().min(0).default(0),
});

export const weddingPhotoInputSchema = z.object({
  id: z.string().optional(),
  image_url: z.string().url('Valid image URL is required'),
  storage_path: z.string().nullable().optional(),
  caption: z.string().max(240).nullable().optional(),
  category: z.enum(['cover', 'groom', 'bride', 'couple', 'gallery']).default('gallery'),
  display_order: z.number().int().min(0).default(0),
  is_featured: z.boolean().default(false),
});

export const themeSettingsSchema = z.object({
  primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  secondaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  backgroundColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  surfaceColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  textColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  fontCombination: z.enum([
    'royal-serif',
    'editorial-sans',
    'romantic-script',
    'cinematic-serif',
  ]),
  buttonStyle: z.enum(['pill-gold', 'sharp-minimal', 'soft-rounded', 'outlined-gold']),
  decorativeElements: z.enum([
    'floral-gold',
    'minimal-lines',
    'rose-botanical',
    'celestial-gold',
    'habesha-tilet',
    'olive-wreath',
    'birthday-festive',
    'none',
  ]),
  backgroundEffect: z
    .enum([
      'none',
      'champagne-shimmer',
      'falling-gold-flakes',
      'floating-petals',
      'celestial-twinkle',
      'royal-ribbons',
    ])
    .default('champagne-shimmer'),
});

export const weddingFormSchema = z
  .object({
    // Event type
    event_type: z.enum(['wedding', 'birthday']).default('wedding'),
    celebrant_age: z
      .union([z.number().int().min(1).max(150), z.nan(), z.null()])
      .optional()
      .transform((v) => (typeof v === 'number' && !Number.isNaN(v) ? v : null)),

    // Section 1: Couple / Celebrant Information
    groom_name: z.string().trim().min(1, 'Name (English) is required').max(120),
    bride_name: z.string().trim().max(120).optional().or(z.literal('')),
    groom_name_am: z.string().trim().min(1, 'Name (Amharic) is required').max(120),
    bride_name_am: z.string().trim().max(120).optional().or(z.literal('')),
  groom_description: z.string().max(400).optional().or(z.literal('')),
  bride_description: z.string().max(400).optional().or(z.literal('')),
  wedding_title: z.string().trim().min(1, 'Wedding title is required').max(160),
  intro_message: z.string().max(500).optional().or(z.literal('')),
  family_names: z.string().max(240).optional().or(z.literal('')),
  love_story: z.string().max(3000).optional().or(z.literal('')),
  invitation_message: z
    .string()
    .trim()
    .min(1, 'Invitation message is required')
    .max(1500),
  quote_text: z.string().max(500).optional().or(z.literal('')),
  quote_author: z.string().max(120).optional().or(z.literal('')),
  closing_message: z.string().max(600).optional().or(z.literal('')),
  thank_you_message: z.string().max(400).optional().or(z.literal('')),

  // Section 2: Wedding Date & Time
  wedding_date: z.string().min(1, 'Wedding date is required'),
  wedding_start_time: z.string().min(1, 'Wedding start time is required'),
  reception_time: z.string().optional().or(z.literal('')),
  timezone: z.string().min(1, 'Timezone is required').default('Africa/Addis_Ababa'),
  date_format: z.string().min(1).default('MMMM d, yyyy'),

  // Section 3: Locations
  events: z.array(weddingEventSchema).default([]),

  // Section 4: Photos
  cover_image_url: z.string().optional().or(z.literal('')),
  photos: z.array(weddingPhotoInputSchema).default([]),

  // Section 5: Music
  music_enabled: z.boolean().default(false),
  music_title: z.string().max(160).optional().or(z.literal('')),
  music_url: z
    .string()
    .trim()
    .refine(
      (val) => !val || val.startsWith('http://') || val.startsWith('https://'),
      'Audio URL must be a valid http(s) URL'
    )
    .optional()
    .or(z.literal('')),
  music_storage_path: z.string().nullable().optional(),
  music_volume: z.number().min(0).max(1).default(0.6),
  music_loop: z.boolean().default(true),

  // Section 6: Design & Theme
  template_key: z
    .enum([
      'classic-royal',
      'modern-minimalist',
      'romantic-floral',
      'luxury-dark',
      'habesha-gold',
      'emerald-garden',
      'midnight-sapphire',
      'terracotta-sunset',
      'birthday-confetti',
      'birthday-pastel',
      'birthday-midnight',
      'birthday-garden',
    ])
    .default('classic-royal'),
  theme_settings: themeSettingsSchema,

  // Section 7: Additional Settings
  slug: z
    .string()
    .trim()
    .min(3, 'URL slug must be at least 3 characters')
    .max(100, 'URL slug cannot exceed 100 characters')
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Slug may only contain lowercase letters, numbers, and single hyphens (e.g. abebe-and-almaz)'
    ),
  countdown_enabled: z.boolean().default(true),
  gallery_enabled: z.boolean().default(true),
  rsvp_enabled: z.boolean().default(true),
  map_enabled: z.boolean().default(true),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  expires_at: z.string().optional().or(z.literal('')),
  seo_title: z.string().max(160).optional().or(z.literal('')),
  seo_description: z.string().max(320).optional().or(z.literal('')),
  social_image_url: z.string().optional().or(z.literal('')),
}).superRefine((val, ctx) => {
  if (val.event_type === 'wedding') {
    if (!val.bride_name || val.bride_name.trim().length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['bride_name'],
        message: "Bride's English name is required",
      });
    }
    if (!val.bride_name_am || val.bride_name_am.trim().length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['bride_name_am'],
        message: "Bride's Amharic name is required",
      });
    }
  }
});

export type WeddingFormValues = z.infer<typeof weddingFormSchema>;

export const rsvpSubmissionSchema = z.object({
  guest_name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name')
    .max(120, 'Name must be under 120 characters'),
  attendance_status: z.enum(['attending', 'not_attending']),
  attendee_count: z.coerce
    .number()
    .int()
    .min(1, 'At least 1 guest')
    .max(20, 'Maximum 20 guests per RSVP'),
  message: z
    .string()
    .max(1000, 'Message must be 1000 characters or fewer')
    .optional()
    .or(z.literal('')),
  // Honeypot field — must stay empty
  website: z.string().max(0).optional().or(z.literal('')),
});

export type RsvpSubmissionValues = z.infer<typeof rsvpSubmissionSchema>;
