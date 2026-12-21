import { useState } from 'react';
import { useFieldArray, type UseFormReturn } from 'react-hook-form';
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Link as LinkIcon,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import type { PhotoCategory } from '@/types/wedding';
import {
  deleteStorageObject,
  uploadHostWeddingPhoto,
  uploadWeddingPhoto,
} from '@/services/photoService';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  form: UseFormReturn<WeddingFormValues>;
  weddingId: string;
  hostDashboardToken?: string;
}

const CATEGORY_KEYS: PhotoCategory[] = ['cover', 'couple', 'groom', 'bride', 'gallery'];

export function PhotosSection({ form, weddingId, hostDashboardToken }: Props) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { t } = useLanguage();
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<PhotoCategory>('gallery');
  const [manualUrl, setManualUrl] = useState('');

  const { control, register, setValue, watch } = form;
  const { fields, append, remove, swap } = useFieldArray({
    control,
    name: 'photos',
  });

  const eventType = watch('event_type');
  const isBirthday = eventType === 'birthday';
  const categoryKeys: PhotoCategory[] = isBirthday
    ? ['cover', 'groom', 'gallery']
    : CATEGORY_KEYS;
  const coverUrl = watch('cover_image_url');
  const photos = watch('photos');

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    if (!hostDashboardToken && !user) {
      showToast('Please sign in to upload photos.', 'error');
      return;
    }

    setUploading(true);
    try {
      const files = Array.from(fileList);
      for (const file of files) {
        const uploaded = hostDashboardToken
          ? await uploadHostWeddingPhoto(hostDashboardToken, file)
          : await uploadWeddingPhoto(user!.id, weddingId, file);
        const isFirst = photos.length === 0;
        append({
          image_url: uploaded.image_url,
          storage_path: uploaded.storage_path,
          caption: '',
          category: selectedCategory,
          display_order: photos.length,
          is_featured: isFirst || selectedCategory === 'cover',
        });
        if (isFirst || selectedCategory === 'cover') {
          setValue('cover_image_url', uploaded.image_url, { shouldDirty: true });
        }
      }
      showToast(`${files.length} photo(s) uploaded.`, 'success');
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Photo upload failed.',
        'error'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddExternalUrl = () => {
    const trimmed = manualUrl.trim();
    if (!trimmed) return;
    try {
      new URL(trimmed);
    } catch {
      showToast('Invalid URL.', 'error');
      return;
    }

    const isFirst = photos.length === 0;
    append({
      image_url: trimmed,
      storage_path: null,
      caption: '',
      category: selectedCategory,
      display_order: photos.length,
      is_featured: isFirst || selectedCategory === 'cover',
    });
    if (isFirst || selectedCategory === 'cover') {
      setValue('cover_image_url', trimmed, { shouldDirty: true });
    }
    setManualUrl('');
    showToast(t.wizard.addUrl, 'success');
  };

  const setFeaturedPhoto = (index: number) => {
    photos.forEach((_, idx) => {
      setValue(`photos.${idx}.is_featured`, idx === index, { shouldDirty: true });
    });
    const targetUrl = photos[index]?.image_url;
    if (targetUrl) {
      setValue('cover_image_url', targetUrl, { shouldDirty: true });
    }
  };

  const handleRemovePhoto = async (index: number) => {
    const target = photos[index];
    remove(index);
    if (target?.storage_path) {
      await deleteStorageObject(target.storage_path);
    }
    if (target?.image_url && coverUrl === target.image_url) {
      setValue('cover_image_url', '', { shouldDirty: true });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-stone-900">
          {isBirthday ? t.wizard.birthdayPhotosTitle : t.wizard.photosSectionTitle}
        </h3>
        <p className="text-sm text-stone-500">
          {isBirthday ? t.wizard.birthdayPhotosDesc : t.wizard.photosSectionDesc}
        </p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-5 space-y-4">
        <div className="flex flex-wrap items-end gap-4">
          <div className="w-full sm:w-52">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
              {t.wizard.photoCategory}
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as PhotoCategory)}
              className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none"
            >
              {categoryKeys.map((key) => (
                <option key={key} value={key}>
                  {isBirthday && key === 'groom'
                    ? t.invitation.birthdayCelebrant
                    : t.wizard.photoCategories[key]}
                </option>
              ))}
            </select>
          </div>

          <label className="inline-flex items-center gap-2 rounded-xl bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-800 transition-colors cursor-pointer">
            <Upload className="h-4 w-4" />
            <span>{uploading ? t.wizard.uploadingPhotos : t.wizard.uploadPhotos}</span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading}
              onChange={handleFilesSelected}
              className="hidden"
            />
          </label>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-stone-200/80">
          <div className="relative flex-1">
            <LinkIcon className="h-4 w-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="url"
              value={manualUrl}
              onChange={(e) => setManualUrl(e.target.value)}
              placeholder={t.wizard.pasteImageUrl}
              className="w-full rounded-xl border border-stone-200 bg-white pl-9 pr-3.5 py-2 text-sm text-stone-900 outline-none"
            />
          </div>
          <button
            type="button"
            onClick={handleAddExternalUrl}
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
          >
            {t.wizard.addUrl}
          </button>
        </div>
      </div>

      {fields.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center">
          <ImagePlus className="mx-auto h-8 w-8 text-stone-400 mb-2" />
          <p className="text-sm font-medium text-stone-700">{t.wizard.noPhotosTitle}</p>
          <p className="text-xs text-stone-500 mt-1">{t.wizard.noPhotosDesc}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map((field, index) => {
            const current = photos[index];
            const isFeatured = current?.is_featured;

            return (
              <div
                key={field.id}
                className={`rounded-2xl border bg-white p-4 shadow-2xs space-y-3 ${
                  isFeatured ? 'border-amber-500 ring-2 ring-amber-500/15' : 'border-stone-200'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={current?.image_url}
                    alt={current?.caption || 'Wedding photo preview'}
                    className="h-full w-full object-cover"
                  />
                  {isFeatured && (
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-amber-700 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
                      <Star className="h-3 w-3 fill-current" />
                      {t.wizard.primaryCoverBadge}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    {...register(`photos.${index}.category`)}
                    className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-700 outline-none"
                  >
                    {CATEGORY_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {t.wizard.photoCategories[key]}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    placeholder={t.wizard.photoCaptionPlaceholder}
                    {...register(`photos.${index}.caption`)}
                    className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-800 outline-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setFeaturedPhoto(index)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      isFeatured
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${isFeatured ? 'fill-amber-700' : ''}`} />
                    <span>{isFeatured ? t.wizard.featured : t.wizard.setPrimary}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => swap(index, index - 1)}
                      className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === fields.length - 1}
                      onClick={() => swap(index, index + 1)}
                      className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(index)}
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
