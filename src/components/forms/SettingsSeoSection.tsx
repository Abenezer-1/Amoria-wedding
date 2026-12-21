import { useState } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  Lock,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import { checkSlugAvailability } from '@/services/weddingService';
import { generateWeddingSlug, sanitizeSlugInput } from '@/utils/slug';
import {
  copyToClipboard,
  getHostDashboardUrl,
  getPublicInvitationUrl,
} from '@/utils/share';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  form: UseFormReturn<WeddingFormValues>;
  weddingId?: string;
  hostDashboardToken?: string;
  hostMode?: boolean;
}

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/15 transition-all';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function SettingsSeoSection({ form, weddingId, hostDashboardToken, hostMode = false }: Props) {
  const { t } = useLanguage();
  const [copiedUrl, setCopiedUrl] = useState<'public' | 'host' | null>(null);
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const [slugStatus, setSlugStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>(
    'idle'
  );

  const slug = watch('slug');
  const eventType = watch('event_type');
  const celebrantAge = watch('celebrant_age');
  const groomName = watch('groom_name');
  const brideName = watch('bride_name');

  const handleGenerateSlug = () => {
    const generated = generateWeddingSlug(
      groomName || (eventType === 'birthday' ? 'celebrant' : 'groom'),
      brideName || 'bride',
      eventType,
      celebrantAge
    );
    setValue('slug', generated, { shouldValidate: true, shouldDirty: true });
    setSlugStatus('idle');
  };

  const handleCheckSlug = async () => {
    if (!slug || slug.length < 3) return;
    setSlugStatus('checking');
    const available = await checkSlugAvailability(slug, weddingId);
    setSlugStatus(available ? 'available' : 'taken');
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-stone-900">{t.wizard.settingsSectionTitle}</h3>
        <p className="text-sm text-stone-500">{t.wizard.settingsSectionDesc}</p>
      </div>

      {!hostMode && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className={labelCls}>{t.wizard.slugLabel}</label>
          <button
            type="button"
            onClick={handleGenerateSlug}
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t.wizard.autoGenerateSlug}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex flex-1 items-center rounded-xl border border-stone-200 bg-stone-50 overflow-hidden focus-within:border-amber-600 focus-within:ring-2 focus-within:ring-amber-500/15">
            <span className="px-3 text-xs font-medium text-stone-500 border-r border-stone-200 bg-stone-100 py-2.5">
              /w/
            </span>
            <input
              type="text"
              placeholder="abebe-and-almaz"
              {...register('slug', {
                onChange: (e) => {
                  const cleaned = sanitizeSlugInput(e.target.value);
                  setValue('slug', cleaned, { shouldValidate: true });
                  setSlugStatus('idle');
                },
              })}
              className="flex-1 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none"
            />
          </div>
          <button
            type="button"
            onClick={handleCheckSlug}
            className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            {slugStatus === 'checking' ? t.wizard.checkingSlug : t.wizard.checkAvailability}
          </button>
        </div>

        {errors.slug && (
          <p className="text-xs text-rose-600">{errors.slug.message}</p>
        )}

        {slugStatus === 'available' && (
          <p className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.wizard.slugAvailable}
          </p>
        )}
        {slugStatus === 'taken' && (
          <p className="inline-flex items-center gap-1.5 text-xs text-rose-600 font-medium">
            <XCircle className="h-3.5 w-3.5" />
            {t.wizard.slugTaken}
          </p>
        )}

        {(slug || hostDashboardToken) && (
          <div className="pt-2 space-y-2 border-t border-stone-100">
            {slug && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-stone-500" />
                  <span className="font-medium">{t.wizard.publicUrlPrefix}</span>
                  <span className="font-mono truncate">{getPublicInvitationUrl(slug)}</span>
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    if (await copyToClipboard(getPublicInvitationUrl(slug))) {
                      setCopiedUrl('public');
                      setTimeout(() => setCopiedUrl(null), 2000);
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
                >
                  {copiedUrl === 'public' ? (
                    <Check className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>{copiedUrl === 'public' ? t.admin.copied : t.admin.copy}</span>
                </button>
              </div>
            )}

            {hostDashboardToken && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                  <span className="font-medium">{t.admin.coupleDashboardBadge}:</span>
                  <span className="font-mono truncate">
                    {getHostDashboardUrl(hostDashboardToken)}
                  </span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={async () => {
                      if (await copyToClipboard(getHostDashboardUrl(hostDashboardToken))) {
                        setCopiedUrl('host');
                        setTimeout(() => setCopiedUrl(null), 2000);
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
                  >
                    {copiedUrl === 'host' ? (
                      <Check className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copiedUrl === 'host' ? t.admin.copied : t.admin.copy}</span>
                  </button>
                  <a
                    href={`/host/${hostDashboardToken}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-50"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>{t.admin.openHostDashboard}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      )}

      <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
          {t.wizard.invitationModules}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            [
              ['countdown_enabled', t.wizard.moduleLabels.countdown_enabled],
              ['gallery_enabled', t.wizard.moduleLabels.gallery_enabled],
              ['rsvp_enabled', t.wizard.moduleLabels.rsvp_enabled],
              ['map_enabled', t.wizard.moduleLabels.map_enabled],
              ['music_enabled', t.wizard.moduleLabels.music_enabled],
            ] as const
          ).map(([field, label]) => (
            <label
              key={field}
              className="flex items-center justify-between rounded-xl border border-stone-200 px-4 py-3 cursor-pointer hover:bg-stone-50"
            >
              <span className="text-sm font-medium text-stone-800">{label}</span>
              <input
                type="checkbox"
                {...register(field)}
                className="h-4 w-4 accent-amber-700"
              />
            </label>
          ))}
        </div>
      </div>

      {!hostMode && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>{t.wizard.invitationStatus}</label>
              <select {...register('status')} className={inputCls}>
                <option value="draft">{t.wizard.statusOptions.draft}</option>
                <option value="published">{t.wizard.statusOptions.published}</option>
                <option value="archived">{t.wizard.statusOptions.archived}</option>
              </select>
            </div>

            <div>
              <label className={labelCls}>{t.wizard.expirationDate}</label>
              <input type="datetime-local" {...register('expires_at')} className={inputCls} />
              <p className="mt-1 text-xs text-stone-500">{t.wizard.expirationHint}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
              {t.wizard.seoSectionTitle}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>{t.wizard.seoTitle}</label>
                <input type="text" {...register('seo_title')} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>{t.wizard.socialImageUrl}</label>
                <input type="url" {...register('social_image_url')} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>{t.wizard.seoDescription}</label>
              <textarea rows={2} {...register('seo_description')} className={inputCls} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
