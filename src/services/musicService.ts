import { supabase, assertSupabaseConfigured } from '@/services/supabase/client';
import type { WeddingMusic } from '@/types/wedding';

const MEDIA_BUCKET = 'wedding-media';

export interface UploadedAudioResult {
  audio_url: string;
  storage_path: string;
}

function validateAndGetAudioExtension(file: File): string {
  const allowedTypes = ['audio/mpeg', 'audio/mp3', 'audio/mp4', 'audio/wav', 'audio/ogg'];
  if (!allowedTypes.includes(file.type) && !file.name.toLowerCase().endsWith('.mp3')) {
    throw new Error('Please upload a valid MP3, OGG, WAV, or M4A audio file.');
  }

  if (file.size > 20 * 1024 * 1024) {
    throw new Error('Audio file must be 20 MB or smaller.');
  }

  return file.name.split('.').pop()?.toLowerCase() || 'mp3';
}

async function uploadAudioToPath(storagePath: string, file: File): Promise<UploadedAudioResult> {
  assertSupabaseConfigured();

  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(storagePath, file, {
    cacheControl: '31536000',
    upsert: false,
    contentType: file.type || 'audio/mpeg',
  });

  if (error) {
    throw new Error(`Audio upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);

  return {
    audio_url: data.publicUrl,
    storage_path: storagePath,
  };
}

export async function uploadWeddingAudio(
  adminId: string,
  weddingId: string,
  file: File
): Promise<UploadedAudioResult> {
  const ext = validateAndGetAudioExtension(file);
  const storagePath = `${adminId}/${weddingId}/music/${crypto.randomUUID()}.${ext}`;
  return uploadAudioToPath(storagePath, file);
}

export async function uploadHostWeddingAudio(
  hostDashboardToken: string,
  file: File
): Promise<UploadedAudioResult> {
  const ext = validateAndGetAudioExtension(file);
  const storagePath = `host-music/${hostDashboardToken}/${crypto.randomUUID()}.${ext}`;
  return uploadAudioToPath(storagePath, file);
}

export async function saveWeddingMusic(
  weddingId: string,
  params: {
    title: string;
    audio_url: string;
    storage_path?: string | null;
    is_active: boolean;
    loop_enabled: boolean;
    volume: number;
  }
): Promise<WeddingMusic | null> {
  assertSupabaseConfigured();

  // Remove prior tracks for this weddingId
  const { error: deleteErr } = await supabase
    .from('wedding_music')
    .delete()
    .eq('wedding_id', weddingId);

  if (deleteErr) {
    throw new Error(`Failed to update music settings: ${deleteErr.message}`);
  }

  if (!params.audio_url) {
    return null;
  }

  const { data, error } = await supabase
    .from('wedding_music')
    .insert({
      wedding_id: weddingId,
      title: params.title || 'Wedding Theme',
      audio_url: params.audio_url,
      storage_path: params.storage_path ?? null,
      is_active: params.is_active,
      loop_enabled: params.loop_enabled,
      volume: params.volume,
    })
    .select('*')
    .single();

  if (error) {
    throw new Error(`Failed to save music track: ${error.message}`);
  }

  return data as WeddingMusic;
}
