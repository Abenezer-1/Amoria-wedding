import { supabase, assertSupabaseConfigured } from '@/services/supabase/client';
import type { RsvpSubmissionValues, WeddingFormValues } from '@/schemas/weddingSchema';
import type {
  HostDashboardData,
  HostInvitationSettingsInput,
  RsvpSummary,
  WeddingRsvp,
} from '@/types/wedding';

const RSVP_RATE_LIMIT_KEY = 'amoria_rsvp_submitted';

export async function submitPublicRsvp(
  weddingId: string,
  payload: RsvpSubmissionValues
): Promise<void> {
  assertSupabaseConfigured();

  // Honeypot guard against automated bots
  if (payload.website && payload.website.length > 0) {
    return;
  }

  // Client-side duplicate/spam cooldown (30s per wedding)
  try {
    const raw = sessionStorage.getItem(RSVP_RATE_LIMIT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, number>;
      const lastTime = parsed[weddingId];
      if (lastTime && Date.now() - lastTime < 30_000) {
        throw new Error('You recently submitted an RSVP. Please wait a moment before sending another.');
      }
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('recently submitted')) {
      throw err;
    }
  }

  // IMPORTANT: Do NOT call .select() after .insert() because public anon users
  // do not have SELECT permission on wedding_rsvps under RLS.
  const { error } = await supabase.from('wedding_rsvps').insert({
    wedding_id: weddingId,
    guest_name: payload.guest_name.trim(),
    attendance_status: payload.attendance_status,
    attendee_count: payload.attendance_status === 'attending' ? payload.attendee_count : 1,
    message: payload.message?.trim() || null,
  });

  if (error) {
    throw new Error(error.message || 'Unable to submit RSVP. Please verify the invitation accepts RSVPs.');
  }

  try {
    const raw = sessionStorage.getItem(RSVP_RATE_LIMIT_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    parsed[weddingId] = Date.now();
    sessionStorage.setItem(RSVP_RATE_LIMIT_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage quota errors
  }
}

export async function getWeddingRsvps(weddingId: string): Promise<WeddingRsvp[]> {
  assertSupabaseConfigured();

  const { data, error } = await supabase
    .from('wedding_rsvps')
    .select('*')
    .eq('wedding_id', weddingId)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to load RSVPs: ${error.message}`);
  }

  return (data ?? []) as WeddingRsvp[];
}

export async function deleteWeddingRsvp(rsvpId: string): Promise<void> {
  assertSupabaseConfigured();

  const { error } = await supabase.from('wedding_rsvps').delete().eq('id', rsvpId);
  if (error) {
    throw new Error(`Failed to delete RSVP: ${error.message}`);
  }
}

export function computeRsvpSummary(rsvps: WeddingRsvp[]): RsvpSummary {
  let attendingResponses = 0;
  let notAttendingResponses = 0;
  let totalExpectedAttendees = 0;

  for (const rsvp of rsvps) {
    if (rsvp.attendance_status === 'attending') {
      attendingResponses += 1;
      totalExpectedAttendees += rsvp.attendee_count || 1;
    } else {
      notAttendingResponses += 1;
    }
  }

  return {
    totalResponses: rsvps.length,
    attendingResponses,
    notAttendingResponses,
    totalExpectedAttendees,
  };
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getHostDashboardByToken(
  token: string
): Promise<HostDashboardData | null> {
  assertSupabaseConfigured();

  const cleaned = token.trim();
  if (!UUID_REGEX.test(cleaned)) {
    return null;
  }

  const { data, error } = await supabase.rpc('get_host_dashboard_by_token', {
    p_token: cleaned,
  });

  if (error) {
    throw new Error(`Failed to load host dashboard: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  const typed = data as HostDashboardData;
  if (typed.wedding.status !== 'published') {
    return null;
  }

  return typed;
}

export async function updateHostInvitationSettings(
  token: string,
  settings: HostInvitationSettingsInput
): Promise<HostDashboardData> {
  assertSupabaseConfigured();

  const cleaned = token.trim();
  if (!UUID_REGEX.test(cleaned)) {
    throw new Error('Invalid host dashboard token.');
  }

  const { data, error } = await supabase.rpc('update_host_invitation_settings', {
    p_token: cleaned,
    p_countdown_enabled: settings.countdown_enabled,
    p_gallery_enabled: settings.gallery_enabled,
    p_map_enabled: settings.map_enabled,
    p_rsvp_enabled: settings.rsvp_enabled,
    p_music_enabled: settings.music_enabled,
    p_music_url: settings.music_url.trim(),
    p_music_title: settings.music_title.trim(),
    p_music_volume: settings.music_volume,
    p_music_loop: settings.music_loop,
  });

  if (error || !data) {
    throw new Error(error?.message || 'Failed to update invitation settings.');
  }

  return data as HostDashboardData;
}

export async function updateHostInvitationContent(
  token: string,
  values: WeddingFormValues
): Promise<HostDashboardData> {
  assertSupabaseConfigured();

  const cleaned = token.trim();
  if (!UUID_REGEX.test(cleaned)) {
    throw new Error('Invalid host dashboard token.');
  }

  const payload = {
    event_type: values.event_type,
    celebrant_age: values.celebrant_age ?? null,
    groom_name: values.groom_name,
    bride_name: values.bride_name ?? '',
    groom_name_am: values.groom_name_am ?? '',
    bride_name_am: values.bride_name_am ?? '',
    groom_description: values.groom_description ?? '',
    bride_description: values.bride_description ?? '',
    wedding_title: values.wedding_title,
    intro_message: values.intro_message ?? '',
    family_names: values.family_names ?? '',
    love_story: values.love_story ?? '',
    invitation_message: values.invitation_message,
    quote_text: values.quote_text ?? '',
    quote_author: values.quote_author ?? '',
    closing_message: values.closing_message ?? '',
    thank_you_message: values.thank_you_message ?? '',
    wedding_date: values.wedding_date,
    wedding_start_time: values.wedding_start_time,
    reception_time: values.reception_time || null,
    timezone: values.timezone,
    date_format: values.date_format,
    cover_image_url: values.cover_image_url || null,
    music_url: values.music_url || '',
    music_title: values.music_title || '',
    music_storage_path: values.music_storage_path || null,
    music_enabled: values.music_enabled,
    music_volume: values.music_volume,
    music_loop: values.music_loop,
    countdown_enabled: values.countdown_enabled,
    gallery_enabled: values.gallery_enabled,
    rsvp_enabled: values.rsvp_enabled,
    map_enabled: values.map_enabled,
    template_key: values.template_key,
    theme_settings: values.theme_settings,
    events: values.events.map((ev, index) => ({
      event_name: ev.event_name,
      venue_name: ev.venue_name,
      address: ev.address,
      google_maps_url: ev.google_maps_url || null,
      latitude: ev.latitude ?? null,
      longitude: ev.longitude ?? null,
      event_date: ev.event_date,
      event_time: ev.event_time,
      display_order: ev.display_order ?? index,
    })),
    photos: values.photos.map((ph, index) => ({
      image_url: ph.image_url,
      storage_path: ph.storage_path || null,
      caption: ph.caption || null,
      category: ph.category,
      display_order: ph.display_order ?? index,
      is_featured: ph.is_featured ?? false,
    })),
  };

  const { data, error } = await supabase.rpc('update_host_invitation_content', {
    p_token: cleaned,
    p_payload: payload,
  });

  if (error || !data) {
    throw new Error(error?.message || 'Failed to save invitation changes.');
  }

  return data as HostDashboardData;
}
