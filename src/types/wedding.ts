export type EventType = 'wedding' | 'birthday';

export type WeddingStatus = 'draft' | 'published' | 'archived';

export type TemplateKey =
  | 'classic-royal'
  | 'modern-minimalist'
  | 'romantic-floral'
  | 'luxury-dark'
  | 'habesha-gold'
  | 'emerald-garden'
  | 'midnight-sapphire'
  | 'terracotta-sunset'
  | 'birthday-confetti'
  | 'birthday-pastel'
  | 'birthday-midnight'
  | 'birthday-garden';

export type FontCombination =
  | 'royal-serif'
  | 'editorial-sans'
  | 'romantic-script'
  | 'cinematic-serif';

export type ButtonStyle =
  | 'pill-gold'
  | 'sharp-minimal'
  | 'soft-rounded'
  | 'outlined-gold';

export type DecorativeElement =
  | 'floral-gold'
  | 'minimal-lines'
  | 'rose-botanical'
  | 'celestial-gold'
  | 'habesha-tilet'
  | 'olive-wreath'
  | 'birthday-festive'
  | 'none';

export type BackgroundEffect =
  | 'none'
  | 'champagne-shimmer'
  | 'falling-gold-flakes'
  | 'floating-petals'
  | 'celestial-twinkle'
  | 'royal-ribbons';

export type PhotoCategory = 'cover' | 'groom' | 'bride' | 'couple' | 'gallery';

export type AttendanceStatus = 'attending' | 'not_attending';

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  fontCombination: FontCombination;
  buttonStyle: ButtonStyle;
  decorativeElements: DecorativeElement;
  backgroundEffect: BackgroundEffect;
}

export interface InvitationTemplate {
  id: string;
  name: string;
  description: string | null;
  preview_image_url: string | null;
  template_key: TemplateKey;
  default_theme_settings: ThemeSettings;
  is_active: boolean;
  created_at: string;
}

export interface Wedding {
  id: string;
  admin_id: string;
  slug: string;
  host_dashboard_token: string;
  event_type: EventType;
  celebrant_age: number | null;
  groom_name: string;
  bride_name: string;
  groom_name_am: string | null;
  bride_name_am: string | null;
  groom_description: string | null;
  bride_description: string | null;
  wedding_title: string;
  intro_message: string | null;
  family_names: string | null;
  love_story: string | null;
  invitation_message: string;
  quote_text: string | null;
  quote_author: string | null;
  closing_message: string | null;
  thank_you_message: string | null;
  wedding_date: string; // YYYY-MM-DD
  wedding_start_time: string; // HH:mm[:ss]
  reception_time: string | null;
  timezone: string;
  date_format: string;
  cover_image_url: string | null;
  music_url: string | null;
  music_enabled: boolean;
  music_volume: number;
  music_loop: boolean;
  countdown_enabled: boolean;
  gallery_enabled: boolean;
  rsvp_enabled: boolean;
  map_enabled: boolean;
  template_id: string | null;
  template_key: TemplateKey;
  theme_settings: Partial<ThemeSettings>;
  seo_title: string | null;
  seo_description: string | null;
  social_image_url: string | null;
  expires_at: string | null;
  status: WeddingStatus;
  created_at: string;
  updated_at: string;
}

export interface WeddingPhoto {
  id: string;
  wedding_id: string;
  image_url: string;
  storage_path: string | null;
  caption: string | null;
  category: PhotoCategory;
  display_order: number;
  is_featured: boolean;
  created_at: string;
}

export interface WeddingEvent {
  id: string;
  wedding_id: string;
  event_name: string;
  venue_name: string;
  address: string;
  google_maps_url: string | null;
  latitude: number | null;
  longitude: number | null;
  event_date: string;
  event_time: string;
  display_order: number;
  created_at: string;
}

export interface WeddingMusic {
  id: string;
  wedding_id: string;
  title: string;
  audio_url: string;
  storage_path: string | null;
  is_active: boolean;
  loop_enabled: boolean;
  volume: number;
  created_at: string;
}

export interface WeddingRsvp {
  id: string;
  wedding_id: string;
  guest_name: string;
  attendee_count: number;
  attendance_status: AttendanceStatus;
  message: string | null;
  created_at: string;
}

export interface WeddingPageView {
  id: string;
  wedding_id: string;
  viewed_at: string;
  referrer: string | null;
}

export interface FullWeddingInvitation {
  wedding: Wedding;
  photos: WeddingPhoto[];
  events: WeddingEvent[];
  music: WeddingMusic | null;
}

export interface WeddingListItem extends Wedding {
  view_count?: number;
  rsvp_count?: number;
}

export interface DashboardStats {
  totalWeddings: number;
  publishedWeddings: number;
  draftWeddings: number;
  archivedWeddings: number;
  totalViews: number;
}

export interface RsvpSummary {
  totalResponses: number;
  attendingResponses: number;
  notAttendingResponses: number;
  totalExpectedAttendees: number;
}

export interface HostDashboardWedding {
  id: string;
  slug: string;
  event_type?: EventType;
  celebrant_age?: number | null;
  groom_name: string;
  bride_name: string;
  groom_name_am: string | null;
  bride_name_am: string | null;
  groom_description?: string | null;
  bride_description?: string | null;
  wedding_title: string;
  intro_message?: string | null;
  family_names?: string | null;
  love_story?: string | null;
  invitation_message?: string;
  quote_text?: string | null;
  quote_author?: string | null;
  closing_message?: string | null;
  thank_you_message?: string | null;
  wedding_date: string;
  wedding_start_time: string;
  reception_time: string | null;
  timezone: string;
  date_format: string;
  cover_image_url: string | null;
  template_key: TemplateKey;
  theme_settings: Partial<ThemeSettings>;
  status: WeddingStatus;
  countdown_enabled?: boolean;
  gallery_enabled?: boolean;
  map_enabled?: boolean;
  rsvp_enabled: boolean;
  music_enabled?: boolean;
  music_url?: string | null;
  music_title?: string | null;
  music_volume?: number;
  music_loop?: boolean;
  view_count: number;
}

export interface HostInvitationSettingsInput {
  countdown_enabled: boolean;
  gallery_enabled: boolean;
  map_enabled: boolean;
  rsvp_enabled: boolean;
  music_enabled: boolean;
  music_url: string;
  music_title: string;
  music_volume: number;
  music_loop: boolean;
}

export interface HostDashboardData {
  wedding: HostDashboardWedding;
  photos?: WeddingPhoto[];
  events?: WeddingEvent[];
  music?: WeddingMusic | null;
  rsvps: WeddingRsvp[];
}
