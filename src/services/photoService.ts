import { supabase, assertSupabaseConfigured } from '@/services/supabase/client';
import type { PhotoCategory, WeddingPhoto } from '@/types/wedding';
import { optimizeImageForUpload } from '@/utils/image';

const MEDIA_BUCKET = 'wedding-media';

export interface UploadedPhotoResult {
  image_url: string;
  storage_path: string;
}

async function uploadPhotoToPath(
  storagePath: string,
  file: File
): Promise<UploadedPhotoResult> {
  assertSupabaseConfigured();

  if (!file.type.startsWith('image/')) {
    throw new Error('Only image files (JPG, PNG, WebP, AVIF) are allowed.');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Image size must be 15 MB or smaller.');
  }

  const optimized = await optimizeImageForUpload(file);
  const ext = optimized.name.split('.').pop()?.toLowerCase() || 'jpg';
  const uniqueName = `${crypto.randomUUID()}.${ext}`;
  const fullPath = `${storagePath}/${uniqueName}`;

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(fullPath, optimized, {
      cacheControl: '31536000',
      upsert: false,
      contentType: optimized.type,
    });

  if (error) {
    throw new Error(`Photo upload failed: ${error.message}`);
  }

  const { data: urlData } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(fullPath);

  return {
    image_url: urlData.publicUrl,
    storage_path: fullPath,
  };
}

export async function uploadWeddingPhoto(
  adminId: string,
  weddingId: string,
  file: File
): Promise<UploadedPhotoResult> {
  return uploadPhotoToPath(`${adminId}/${weddingId}/photos`, file);
}

export async function uploadHostWeddingPhoto(
  hostDashboardToken: string,
  file: File
): Promise<UploadedPhotoResult> {
  return uploadPhotoToPath(`host-photos/${hostDashboardToken}`, file);
}

export async function deleteStorageObject(storagePath: string): Promise<void> {
  if (!storagePath) return;
  assertSupabaseConfigured();
  const { error } = await supabase.storage.from(MEDIA_BUCKET).remove([storagePath]);
  if (error) {
    console.warn('Unable to delete storage file:', error.message);
  }
}

export interface SavePhotoPayload {
  id?: string;
  image_url: string;
  storage_path?: string | null;
  caption?: string | null;
  category: PhotoCategory;
  display_order: number;
  is_featured: boolean;
}

export async function replaceWeddingPhotos(
  weddingId: string,
  photos: SavePhotoPayload[]
): Promise<WeddingPhoto[]> {
  assertSupabaseConfigured();

  // Delete existing photo records strictly for this weddingId
  const { error: deleteError } = await supabase
    .from('wedding_photos')
    .delete()
    .eq('wedding_id', weddingId);

  if (deleteError) {
    throw new Error(`Failed to update photos: ${deleteError.message}`);
  }

  if (photos.length === 0) {
    return [];
  }

  const rows = photos.map((photo, index) => ({
    wedding_id: weddingId,
    image_url: photo.image_url,
    storage_path: photo.storage_path ?? null,
    caption: photo.caption?.trim() || null,
    category: photo.category,
    display_order: index,
    is_featured: photo.is_featured,
  }));

  const { data, error: insertError } = await supabase
    .from('wedding_photos')
    .insert(rows)
    .select('*')
    .order('display_order', { ascending: true });

  if (insertError) {
    throw new Error(`Failed to save photos: ${insertError.message}`);
  }

  return (data ?? []) as WeddingPhoto[];
}
