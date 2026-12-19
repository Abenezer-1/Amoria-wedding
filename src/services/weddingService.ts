import { supabase, assertSupabaseConfigured } from '@/services/supabase/client';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import { replaceWeddingPhotos, deleteStorageObject } from '@/services/photoService';
import { saveWeddingMusic } from '@/services/musicService';
import type {
  DashboardStats,
  FullWeddingInvitation,
  InvitationTemplate,
  Wedding,
  WeddingEvent,
  WeddingListItem,
  WeddingMusic,
  WeddingPhoto,
  WeddingStatus,
} from '@/types/wedding';

export async function getInvitationTemplates(): Promise<InvitationTemplate[]> {
  assertSupabaseConfigured();
  const { data, error } = await supabase
    .from('invitation_templates')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(`Failed to load templates: ${error.message}`);
  }
  return (data ?? []) as InvitationTemplate[];
}

export async function getAdminWeddings(): Promise<{
  weddings: WeddingListItem[];
  stats: DashboardStats;
}> {
  assertSupabaseConfigured();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error('Authentication required.');
  }

  const { data: weddingsData, error } = await supabase
    .from('weddings')
    .select('*')
    .eq('admin_id', userData.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to load weddings: ${error.message}`);
  }

  const weddings = (weddingsData ?? []) as Wedding[];
  const weddingIds = weddings.map((w) => w.id);

  const viewCounts: Record<string, number> = {};
  const rsvpCounts: Record<string, number> = {};
  let totalViews = 0;

  if (weddingIds.length > 0) {
    const [{ data: viewsData }, { data: rsvpsData }] = await Promise.all([
      supabase
        .from('wedding_page_views')
        .select('wedding_id')
        .in('wedding_id', weddingIds),
      supabase
        .from('wedding_rsvps')
        .select('wedding_id')
        .in('wedding_id', weddingIds),
    ]);

    for (const row of viewsData ?? []) {
      const wid = (row as { wedding_id: string }).wedding_id;
      viewCounts[wid] = (viewCounts[wid] ?? 0) + 1;
      totalViews += 1;
    }

    for (const row of rsvpsData ?? []) {
      const wid = (row as { wedding_id: string }).wedding_id;
      rsvpCounts[wid] = (rsvpCounts[wid] ?? 0) + 1;
    }
  }

  const listItems: WeddingListItem[] = weddings.map((w) => ({
    ...w,
    view_count: viewCounts[w.id] ?? 0,
    rsvp_count: rsvpCounts[w.id] ?? 0,
  }));

  const stats: DashboardStats = {
    totalWeddings: weddings.length,
    publishedWeddings: weddings.filter((w) => w.status === 'published').length,
    draftWeddings: weddings.filter((w) => w.status === 'draft').length,
    archivedWeddings: weddings.filter((w) => w.status === 'archived').length,
    totalViews,
  };

  return { weddings: listItems, stats };
}

export async function getWeddingByIdForAdmin(
  weddingId: string
): Promise<FullWeddingInvitation> {
  assertSupabaseConfigured();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error('Authentication required.');
  }

  const { data: wedding, error } = await supabase
    .from('weddings')
    .select('*')
    .eq('id', weddingId)
    .eq('admin_id', userData.user.id)
    .single();

  if (error || !wedding) {
    throw new Error(error?.message || 'Wedding not found or access denied.');
  }

  const [{ data: photos }, { data: events }, { data: musicList }] = await Promise.all([
    supabase
      .from('wedding_photos')
      .select('*')
      .eq('wedding_id', weddingId)
      .order('display_order', { ascending: true }),
    supabase
      .from('wedding_events')
      .select('*')
      .eq('wedding_id', weddingId)
      .order('display_order', { ascending: true }),
    supabase
      .from('wedding_music')
      .select('*')
      .eq('wedding_id', weddingId)
      .order('created_at', { ascending: false })
      .limit(1),
  ]);

  return {
    wedding: wedding as Wedding,
    photos: (photos ?? []) as WeddingPhoto[],
    events: (events ?? []) as WeddingEvent[],
    music: (musicList?.[0] as WeddingMusic | undefined) ?? null,
  };
}

export async function getPublishedWeddingBySlug(
  slug: string
): Promise<FullWeddingInvitation | null> {
  assertSupabaseConfigured();

  const { data: wedding, error } = await supabase
    .from('weddings')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to load wedding invitation: ${error.message}`);
  }

  if (!wedding) {
    return null;
  }

  const typedWedding = wedding as Wedding;
  if (typedWedding.expires_at && new Date(typedWedding.expires_at) <= new Date()) {
    return null;
  }

  const [{ data: photos }, { data: events }, { data: musicList }] = await Promise.all([
    supabase
      .from('wedding_photos')
      .select('*')
      .eq('wedding_id', typedWedding.id)
      .order('display_order', { ascending: true }),
    supabase
      .from('wedding_events')
      .select('*')
      .eq('wedding_id', typedWedding.id)
      .order('display_order', { ascending: true }),
    supabase
      .from('wedding_music')
      .select('*')
      .eq('wedding_id', typedWedding.id)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(1),
  ]);

  return {
    wedding: typedWedding,
    photos: (photos ?? []) as WeddingPhoto[],
    events: (events ?? []) as WeddingEvent[],
    music: (musicList?.[0] as WeddingMusic | undefined) ?? null,
  };
}

export async function recordWeddingPageView(weddingId: string): Promise<void> {
  try {
    await supabase.from('wedding_page_views').insert({
      wedding_id: weddingId,
      referrer: typeof document !== 'undefined' ? document.referrer || null : null,
    });
  } catch {
    // Non-blocking analytics
  }
}

export async function checkSlugAvailability(
  slug: string,
  excludeWeddingId?: string
): Promise<boolean> {
  assertSupabaseConfigured();

  let query = supabase.from('weddings').select('id').eq('slug', slug);
  if (excludeWeddingId) {
    query = query.neq('id', excludeWeddingId);
  }
  const { data, error } = await query.maybeSingle();
  if (error) {
    return false;
  }
  return !data;
}

async function replaceWeddingEvents(
  weddingId: string,
  events: WeddingFormValues['events']
): Promise<WeddingEvent[]> {
  const { error: deleteErr } = await supabase
    .from('wedding_events')
    .delete()
    .eq('wedding_id', weddingId);

  if (deleteErr) {
    throw new Error(`Failed to update events: ${deleteErr.message}`);
  }

  if (!events || events.length === 0) {
    return [];
  }

  const rows = events.map((ev, index) => ({
    wedding_id: weddingId,
    event_name: ev.event_name.trim(),
    venue_name: ev.venue_name.trim(),
    address: ev.address.trim(),
    google_maps_url: ev.google_maps_url?.trim() || null,
    latitude: ev.latitude ?? null,
    longitude: ev.longitude ?? null,
    event_date: ev.event_date,
    event_time: ev.event_time,
    display_order: index,
  }));

  const { data, error: insertErr } = await supabase
    .from('wedding_events')
    .insert(rows)
    .select('*')
    .order('display_order', { ascending: true });

  if (insertErr) {
    throw new Error(`Failed to save event locations: ${insertErr.message}`);
  }

  return (data ?? []) as WeddingEvent[];
}

function buildWeddingRowPayload(values: WeddingFormValues, adminId: string) {
  const featuredPhoto =
    values.photos.find((p) => p.is_featured) ??
    values.photos.find((p) => p.category === 'cover') ??
    values.photos[0];

  const coverUrl = values.cover_image_url?.trim() || featuredPhoto?.image_url || null;

  return {
    admin_id: adminId,
    slug: values.slug.trim().toLowerCase(),
    event_type: values.event_type,
    celebrant_age: values.event_type === 'birthday' ? values.celebrant_age ?? null : null,
    groom_name: values.groom_name.trim(),
    bride_name:
      values.event_type === 'birthday'
        ? (values.bride_name?.trim() ?? '')
        : (values.bride_name?.trim() ?? ''),
    groom_name_am: values.groom_name_am.trim(),
    bride_name_am:
      values.event_type === 'birthday'
        ? values.bride_name_am?.trim() || null
        : values.bride_name_am?.trim() || null,
    groom_description: values.groom_description?.trim() || null,
    bride_description: values.bride_description?.trim() || null,
    wedding_title: values.wedding_title.trim(),
    intro_message: values.intro_message?.trim() || null,
    family_names: values.family_names?.trim() || null,
    love_story: values.love_story?.trim() || null,
    invitation_message: values.invitation_message.trim(),
    quote_text: values.quote_text?.trim() || null,
    quote_author: values.quote_author?.trim() || null,
    closing_message: values.closing_message?.trim() || null,
    thank_you_message: values.thank_you_message?.trim() || null,
    wedding_date: values.wedding_date,
    wedding_start_time: values.wedding_start_time,
    reception_time: values.reception_time?.trim() || null,
    timezone: values.timezone,
    date_format: values.date_format,
    cover_image_url: coverUrl,
    music_url: values.music_url?.trim() || null,
    music_enabled: values.music_enabled,
    music_volume: values.music_volume,
    music_loop: values.music_loop,
    countdown_enabled: values.countdown_enabled,
    gallery_enabled: values.gallery_enabled,
    rsvp_enabled: values.rsvp_enabled,
    map_enabled: values.map_enabled,
    template_key: values.template_key,
    theme_settings: values.theme_settings,
    seo_title: values.seo_title?.trim() || null,
    seo_description: values.seo_description?.trim() || null,
    social_image_url: values.social_image_url?.trim() || coverUrl,
    expires_at: values.expires_at ? new Date(values.expires_at).toISOString() : null,
    status: values.status,
  };
}

export async function createWedding(
  values: WeddingFormValues,
  explicitWeddingId?: string
): Promise<FullWeddingInvitation> {
  assertSupabaseConfigured();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error('You must be signed in as an administrator to create a wedding.');
  }

  const row = buildWeddingRowPayload(values, userData.user.id);
  const insertPayload = explicitWeddingId ? { id: explicitWeddingId, ...row } : row;

  const { data: created, error } = await supabase
    .from('weddings')
    .insert(insertPayload)
    .select('*')
    .single();

  if (error || !created) {
    if (error?.code === '23505') {
      throw new Error(`The URL slug "${values.slug}" is already taken. Please choose another.`);
    }
    throw new Error(`Failed to create wedding: ${error?.message || 'Unknown error'}`);
  }

  const wedding = created as Wedding;

  const [photos, events, music] = await Promise.all([
    replaceWeddingPhotos(wedding.id, values.photos),
    replaceWeddingEvents(wedding.id, values.events),
    saveWeddingMusic(wedding.id, {
      title: values.music_title || 'Wedding Soundtrack',
      audio_url: values.music_url || '',
      storage_path: values.music_storage_path ?? null,
      is_active: values.music_enabled,
      loop_enabled: values.music_loop,
      volume: values.music_volume,
    }),
  ]);

  return { wedding, photos, events, music };
}

export async function updateWedding(
  weddingId: string,
  values: WeddingFormValues
): Promise<FullWeddingInvitation> {
  assertSupabaseConfigured();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error('You must be signed in as an administrator to update a wedding.');
  }

  const row = buildWeddingRowPayload(values, userData.user.id);

  const { data: updated, error } = await supabase
    .from('weddings')
    .update(row)
    .eq('id', weddingId)
    .eq('admin_id', userData.user.id)
    .select('*')
    .single();

  if (error || !updated) {
    if (error?.code === '23505') {
      throw new Error(`The URL slug "${values.slug}" is already taken. Please choose another.`);
    }
    throw new Error(`Failed to update wedding: ${error?.message || 'Unknown error'}`);
  }

  const wedding = updated as Wedding;

  const [photos, events, music] = await Promise.all([
    replaceWeddingPhotos(wedding.id, values.photos),
    replaceWeddingEvents(wedding.id, values.events),
    saveWeddingMusic(wedding.id, {
      title: values.music_title || 'Wedding Soundtrack',
      audio_url: values.music_url || '',
      storage_path: values.music_storage_path ?? null,
      is_active: values.music_enabled,
      loop_enabled: values.music_loop,
      volume: values.music_volume,
    }),
  ]);

  return { wedding, photos, events, music };
}

export async function updateWeddingStatus(
  weddingId: string,
  status: WeddingStatus
): Promise<Wedding> {
  assertSupabaseConfigured();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error('Authentication required.');
  }

  const { data, error } = await supabase
    .from('weddings')
    .update({ status })
    .eq('id', weddingId)
    .eq('admin_id', userData.user.id)
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(`Failed to update status: ${error?.message || 'Unknown error'}`);
  }

  return data as Wedding;
}

export async function duplicateWedding(sourceWeddingId: string): Promise<Wedding> {
  assertSupabaseConfigured();

  const original = await getWeddingByIdForAdmin(sourceWeddingId);
  const baseSlug = `${original.wedding.slug}-copy`;
  let uniqueSlug = baseSlug;
  let counter = 2;

  while (!(await checkSlugAvailability(uniqueSlug))) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error('Authentication required.');
  }

  const { data: cloned, error } = await supabase
    .from('weddings')
    .insert({
      admin_id: userData.user.id,
      slug: uniqueSlug,
      event_type: original.wedding.event_type ?? 'wedding',
      celebrant_age: original.wedding.celebrant_age ?? null,
      groom_name: original.wedding.groom_name,
      bride_name: original.wedding.bride_name ?? '',
      groom_name_am: original.wedding.groom_name_am,
      bride_name_am: original.wedding.bride_name_am,
      groom_description: original.wedding.groom_description,
      bride_description: original.wedding.bride_description,
      wedding_title: `${original.wedding.wedding_title} (Copy)`,
      intro_message: original.wedding.intro_message,
      family_names: original.wedding.family_names,
      love_story: original.wedding.love_story,
      invitation_message: original.wedding.invitation_message,
      quote_text: original.wedding.quote_text,
      quote_author: original.wedding.quote_author,
      closing_message: original.wedding.closing_message,
      thank_you_message: original.wedding.thank_you_message,
      wedding_date: original.wedding.wedding_date,
      wedding_start_time: original.wedding.wedding_start_time,
      reception_time: original.wedding.reception_time,
      timezone: original.wedding.timezone,
      date_format: original.wedding.date_format,
      cover_image_url: original.wedding.cover_image_url,
      music_url: original.wedding.music_url,
      music_enabled: original.wedding.music_enabled,
      music_volume: original.wedding.music_volume,
      music_loop: original.wedding.music_loop,
      countdown_enabled: original.wedding.countdown_enabled,
      gallery_enabled: original.wedding.gallery_enabled,
      rsvp_enabled: original.wedding.rsvp_enabled,
      map_enabled: original.wedding.map_enabled,
      template_key: original.wedding.template_key,
      theme_settings: original.wedding.theme_settings,
      seo_title: original.wedding.seo_title,
      seo_description: original.wedding.seo_description,
      social_image_url: original.wedding.social_image_url,
      expires_at: original.wedding.expires_at,
      status: 'draft', // Never auto-publish duplicates; never copy RSVPs
    })
    .select('*')
    .single();

  if (error || !cloned) {
    throw new Error(`Failed to duplicate wedding: ${error?.message || 'Unknown error'}`);
  }

  const newWedding = cloned as Wedding;

  await Promise.all([
    replaceWeddingPhotos(
      newWedding.id,
      original.photos.map((p) => ({
        image_url: p.image_url,
        storage_path: null, // Do not bind storage deletion of original to clone
        caption: p.caption,
        category: p.category,
        display_order: p.display_order,
        is_featured: p.is_featured,
      }))
    ),
    replaceWeddingEvents(
      newWedding.id,
      original.events.map((e) => ({
        event_name: e.event_name,
        venue_name: e.venue_name,
        address: e.address,
        google_maps_url: e.google_maps_url ?? '',
        latitude: e.latitude,
        longitude: e.longitude,
        event_date: e.event_date,
        event_time: e.event_time,
        display_order: e.display_order,
      }))
    ),
    original.music
      ? saveWeddingMusic(newWedding.id, {
          title: original.music.title,
          audio_url: original.music.audio_url,
          storage_path: null,
          is_active: original.music.is_active,
          loop_enabled: original.music.loop_enabled,
          volume: original.music.volume,
        })
      : Promise.resolve(null),
  ]);

  return newWedding;
}

export async function deleteWedding(weddingId: string): Promise<void> {
  assertSupabaseConfigured();

  const full = await getWeddingByIdForAdmin(weddingId);

  // Clean up storage objects owned by this wedding
  const storagePaths = [
    ...full.photos.map((p) => p.storage_path).filter((p): p is string => Boolean(p)),
    ...(full.music?.storage_path ? [full.music.storage_path] : []),
  ];

  const { error } = await supabase
    .from('weddings')
    .delete()
    .eq('id', weddingId)
    .eq('admin_id', full.wedding.admin_id);

  if (error) {
    throw new Error(`Failed to delete wedding: ${error.message}`);
  }

  await Promise.all(storagePaths.map((p) => deleteStorageObject(p)));
}

export async function regenerateHostDashboardToken(
  weddingId: string
): Promise<Wedding> {
  assertSupabaseConfigured();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error('Authentication required.');
  }

  const nextToken = crypto.randomUUID();

  const { data, error } = await supabase
    .from('weddings')
    .update({ host_dashboard_token: nextToken })
    .eq('id', weddingId)
    .eq('admin_id', userData.user.id)
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to regenerate host dashboard link: ${error?.message || 'Unknown error'}`
    );
  }

  return data as Wedding;
}
