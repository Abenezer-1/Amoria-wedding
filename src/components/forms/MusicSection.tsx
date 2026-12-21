import { useState } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { Disc3, Music, Upload, Volume2 } from 'lucide-react';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import { PREDEFINED_MUSIC_TRACKS } from '@/utils/musicPresets';
import { uploadHostWeddingAudio, uploadWeddingAudio } from '@/services/musicService';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  form: UseFormReturn<WeddingFormValues>;
  weddingId: string;
  hostDashboardToken?: string;
  hostMode?: boolean;
}

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/15 transition-all';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function MusicSection({ form, weddingId, hostDashboardToken, hostMode = false }: Props) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { t } = useLanguage();
  const [uploading, setUploading] = useState(false);

  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const musicEnabled = watch('music_enabled');
  const musicUrl = watch('music_url');
  const musicVolume = watch('music_volume');
  const musicLoop = watch('music_loop');

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!hostDashboardToken && !user) {
      showToast('Please sign in to upload audio.', 'error');
      return;
    }

    setUploading(true);
    try {
      const uploaded = hostDashboardToken
        ? await uploadHostWeddingAudio(hostDashboardToken, file)
        : await uploadWeddingAudio(user!.id, weddingId, file);
      setValue('music_url', uploaded.audio_url, { shouldDirty: true });
      setValue('music_storage_path', uploaded.storage_path, { shouldDirty: true });
      setValue('music_title', file.name.replace(/\.[^.]+$/, ''), { shouldDirty: true });
      setValue('music_enabled', true, { shouldDirty: true });
      showToast('Audio uploaded.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Audio upload failed.', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-stone-900">{t.wizard.musicSectionTitle}</h3>
        <p className="text-sm text-stone-500">{t.wizard.musicSectionDesc}</p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-stone-900">{t.wizard.enableMusic}</p>
          <p className="text-xs text-stone-500">{t.wizard.enableMusicDesc}</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" {...register('music_enabled')} className="sr-only peer" />
          <div className="w-11 h-6 bg-stone-300 rounded-full peer peer-checked:bg-amber-700 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
          <span className="ml-2 text-xs font-medium text-stone-600">
            {musicEnabled ? t.common.on : t.common.off}
          </span>
        </label>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-stone-900">{t.wizard.uploadAudioTitle}</p>
            <p className="text-xs text-stone-500">{t.wizard.uploadAudioDesc}</p>
          </div>
          <label className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors cursor-pointer">
            <Upload className="h-3.5 w-3.5" />
            <span>{uploading ? t.wizard.uploadingAudio : t.wizard.uploadMp3}</span>
            <input
              type="file"
              accept="audio/mpeg,audio/mp3,audio/ogg,audio/wav,audio/mp4"
              disabled={uploading}
              onChange={handleAudioUpload}
              className="hidden"
            />
          </label>
        </div>

        <div className={`grid grid-cols-1 ${hostMode ? '' : 'md:grid-cols-2'} gap-4 pt-2`}>
          <div>
            <label className={labelCls}>{t.wizard.trackTitle}</label>
            <input type="text" {...register('music_title')} className={inputCls} />
          </div>
          {!hostMode && (
            <div>
              <label className={labelCls}>{t.wizard.audioUrl}</label>
              <input
                type="url"
                placeholder="https://..."
                {...register('music_url')}
                className={inputCls}
              />
              {errors.music_url && (
                <p className="mt-1 text-xs text-rose-600">{errors.music_url.message}</p>
              )}
            </div>
          )}
        </div>

        {musicUrl && (
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3">
            <p className="text-xs font-medium text-stone-600 mb-2 flex items-center gap-1.5">
              <Music className="h-3.5 w-3.5 text-amber-700" />
              {t.wizard.audioPreview}
            </p>
            <audio controls src={musicUrl} className="w-full h-9" />
          </div>
        )}
      </div>

      {!hostMode && (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
            {t.wizard.predefinedTracksTitle}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PREDEFINED_MUSIC_TRACKS.map((track) => {
              const isSelected = musicUrl === track.audioUrl;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setValue('music_url', track.audioUrl, { shouldDirty: true });
                    setValue('music_title', track.title, { shouldDirty: true });
                    setValue('music_storage_path', null, { shouldDirty: true });
                    setValue('music_enabled', true, { shouldDirty: true });
                  }}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50/70 ring-2 ring-amber-500/15'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Disc3
                      className={`h-4 w-4 ${
                        isSelected ? 'text-amber-700' : 'text-stone-400'
                      }`}
                    />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                      {track.mood}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-stone-900">{track.title}</p>
                  <p className="text-xs text-stone-500">{track.composer}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 inline-flex items-center gap-1.5">
              <Volume2 className="h-3.5 w-3.5" />
              {t.wizard.defaultVolume}
            </label>
            <span className="text-xs font-semibold text-amber-800">
              {Math.round((musicVolume ?? 0.6) * 100)}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            {...register('music_volume', { valueAsNumber: true })}
            className="w-full accent-amber-700"
          />
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-stone-900">{t.wizard.loopMusic}</p>
            <p className="text-xs text-stone-500">{t.wizard.loopMusicDesc}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" {...register('music_loop')} className="sr-only peer" />
            <div className="w-11 h-6 bg-stone-300 rounded-full peer peer-checked:bg-amber-700 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
            <span className="ml-2 text-xs font-medium text-stone-600">
              {musicLoop ? t.wizard.loopLabel : t.wizard.onceLabel}
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
