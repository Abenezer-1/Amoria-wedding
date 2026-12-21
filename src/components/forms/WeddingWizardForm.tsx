import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Image as ImageIcon,
  MapPin,
  Music,
  Palette,
  PartyPopper,
  Save,
  Send,
  Settings,
  X,
} from 'lucide-react';
import { weddingFormSchema, type WeddingFormValues } from '@/schemas/weddingSchema';
import type { EventType, FullWeddingInvitation, WeddingStatus } from '@/types/wedding';
import { getDefaultTemplateForEventType, THEME_PRESETS } from '@/utils/themes';
import { generateWeddingSlug } from '@/utils/slug';
import { useLanguage } from '@/context/LanguageContext';
import { CoupleInfoSection } from './CoupleInfoSection';
import { DateTimeSection } from './DateTimeSection';
import { LocationsSection } from './LocationsSection';
import { PhotosSection } from './PhotosSection';
import { MusicSection } from './MusicSection';
import { ThemeDesignSection } from './ThemeDesignSection';
import { SettingsSeoSection } from './SettingsSeoSection';
import { WeddingInvitationView } from '@/components/invitation/WeddingInvitationView';

interface WeddingWizardFormProps {
  mode: 'create' | 'edit';
  weddingId: string;
  initialData?: FullWeddingInvitation;
  onSave: (values: WeddingFormValues, targetStatus?: WeddingStatus) => Promise<void>;
  hostMode?: boolean;
  hostDashboardToken?: string;
}

function toDatetimeLocalValue(iso: string | null | undefined): string {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}`;
  } catch {
    return '';
  }
}

export function WeddingWizardForm({
  mode,
  weddingId,
  initialData,
  onSave,
  hostMode = false,
  hostDashboardToken,
}: WeddingWizardFormProps) {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const steps = useMemo(
    () => [
      { id: 'couple', label: t.wizard.steps.couple, icon: Heart },
      { id: 'datetime', label: t.wizard.steps.datetime, icon: Calendar },
      { id: 'locations', label: t.wizard.steps.locations, icon: MapPin },
      { id: 'photos', label: t.wizard.steps.photos, icon: ImageIcon },
      { id: 'music', label: t.wizard.steps.music, icon: Music },
      { id: 'design', label: t.wizard.steps.design, icon: Palette },
      { id: 'settings', label: t.wizard.steps.settings, icon: Settings },
    ],
    [t]
  );

  const defaultValues: WeddingFormValues = useMemo(() => {
    if (initialData) {
      const w = initialData.wedding;
      const eventType: EventType = w.event_type === 'birthday' ? 'birthday' : 'wedding';
      const fallbackTemplate = getDefaultTemplateForEventType(eventType);
      const preset = THEME_PRESETS[w.template_key] ?? THEME_PRESETS[fallbackTemplate];
      return {
        event_type: eventType,
        celebrant_age: w.celebrant_age ?? null,
        groom_name: w.groom_name,
        bride_name: w.bride_name ?? '',
        groom_name_am: w.groom_name_am ?? '',
        bride_name_am: w.bride_name_am ?? '',
        groom_description: w.groom_description ?? '',
        bride_description: w.bride_description ?? '',
        wedding_title: w.wedding_title,
        intro_message: w.intro_message ?? '',
        family_names: w.family_names ?? '',
        love_story: w.love_story ?? '',
        invitation_message: w.invitation_message,
        quote_text: w.quote_text ?? '',
        quote_author: w.quote_author ?? '',
        closing_message: w.closing_message ?? '',
        thank_you_message: w.thank_you_message ?? '',
        wedding_date: w.wedding_date,
        wedding_start_time: w.wedding_start_time.slice(0, 5),
        reception_time: w.reception_time ? w.reception_time.slice(0, 5) : '',
        timezone: w.timezone || 'Africa/Addis_Ababa',
        date_format: w.date_format || 'MMMM d, yyyy',
        events: initialData.events.map((e) => ({
          id: e.id,
          event_name: e.event_name,
          venue_name: e.venue_name,
          address: e.address,
          google_maps_url: e.google_maps_url ?? '',
          latitude: e.latitude,
          longitude: e.longitude,
          event_date: e.event_date,
          event_time: e.event_time.slice(0, 5),
          display_order: e.display_order,
        })),
        cover_image_url: w.cover_image_url ?? '',
        photos: initialData.photos.map((p) => ({
          id: p.id,
          image_url: p.image_url,
          storage_path: p.storage_path,
          caption: p.caption ?? '',
          category: p.category,
          display_order: p.display_order,
          is_featured: p.is_featured,
        })),
        music_enabled: w.music_enabled,
        music_title: initialData.music?.title ?? 'Wedding Soundtrack',
        music_url: initialData.music?.audio_url ?? w.music_url ?? '',
        music_storage_path: initialData.music?.storage_path ?? null,
        music_volume: initialData.music?.volume ?? w.music_volume ?? 0.6,
        music_loop: initialData.music?.loop_enabled ?? w.music_loop ?? true,
        template_key: w.template_key || 'classic-royal',
        theme_settings: {
          ...preset.defaults,
          ...(w.theme_settings ?? {}),
        },
        slug: w.slug,
        countdown_enabled: w.countdown_enabled,
        gallery_enabled: w.gallery_enabled,
        rsvp_enabled: w.rsvp_enabled,
        map_enabled: w.map_enabled,
        status: w.status,
        expires_at: toDatetimeLocalValue(w.expires_at),
        seo_title: w.seo_title ?? '',
        seo_description: w.seo_description ?? '',
        social_image_url: w.social_image_url ?? '',
      };
    }

    return {
      event_type: 'wedding',
      celebrant_age: null,
      groom_name: '',
      bride_name: '',
      groom_name_am: '',
      bride_name_am: '',
      groom_description: '',
      bride_description: '',
      wedding_title: 'የሰርግ ጥሪ',
      intro_message:
        'የአዲስ ሕይወታችንን ጅማሬ ከቤተሰቦቻችን ጋር በመሆን አብረውን እንዲያከብሩ በደስታ ጋብዘንዎታል።',
      family_names: '',
      love_story: '',
      invitation_message:
        'በዚህ የተቀደሰ የሰርጋችን ቀን መገኘትዎ ለእኛ ታላቅ ክብር እና ደስታ ነው።',
      quote_text: '',
      quote_author: '',
      closing_message: 'በዚህ ታላቅ ቀን አብረን ለማክበር በጉጉት እንጠብቅዎታለን።',
      thank_you_message: 'በምስጋና እና በፍቅር',
      wedding_date: '',
      wedding_start_time: '10:00',
      reception_time: '14:00',
      timezone: 'Africa/Addis_Ababa',
      date_format: 'MMMM d, yyyy',
      events: [],
      cover_image_url: '',
      photos: [],
      music_enabled: false,
      music_title: 'Wedding Soundtrack',
      music_url: '',
      music_storage_path: null,
      music_volume: 0.6,
      music_loop: true,
      template_key: 'classic-royal',
      theme_settings: { ...THEME_PRESETS['classic-royal'].defaults },
      slug: '',
      countdown_enabled: true,
      gallery_enabled: true,
      rsvp_enabled: true,
      map_enabled: true,
      status: 'draft',
      expires_at: '',
      seo_title: '',
      seo_description: '',
      social_image_url: '',
    };
  }, [initialData]);

  const form = useForm<WeddingFormValues>({
    resolver: zodResolver(weddingFormSchema) as never,
    defaultValues,
    mode: 'onBlur',
  });

  const currentValues = form.watch();
  const isBirthday = currentValues.event_type === 'birthday';

  const handleEventTypeChange = (nextType: EventType) => {
    if (nextType === currentValues.event_type) return;
    form.setValue('event_type', nextType, { shouldDirty: true });

    const nextTemplateKey = getDefaultTemplateForEventType(nextType);
    const nextPreset = THEME_PRESETS[nextTemplateKey];
    form.setValue('template_key', nextTemplateKey, { shouldDirty: true });
    form.setValue('theme_settings', { ...nextPreset.defaults }, { shouldDirty: true });

    if (mode === 'create' && !form.formState.dirtyFields.wedding_title) {
      if (nextType === 'birthday') {
        form.setValue('wedding_title', 'የልደት በዓል ጥሪ');
        form.setValue(
          'intro_message',
          'የልደት በዓላችንን ከቤተሰቦቻችንና ከወዳጆቻችን ጋር በደስታ እንዲያከብሩ ተጋብዘዋል።'
        );
        form.setValue(
          'invitation_message',
          'በዚህ ልዩ የልደት በዓል ቀን አብረውን ሆነው ደስታችንን እንዲጋሩ በአክብሮት ጋብዘንዎታል።'
        );
        form.setValue('closing_message', 'በዚህ አስደሳች ቀን አብረን ለማክበር በጉጉት እንጠብቅዎታለን።');
      } else {
        form.setValue('wedding_title', 'የሰርግ ጥሪ');
        form.setValue(
          'intro_message',
          'የአዲስ ሕይወታችንን ጅማሬ ከቤተሰቦቻችን ጋር በመሆን አብረውን እንዲያከብሩ በደስታ ጋብዘንዎታል።'
        );
        form.setValue(
          'invitation_message',
          'በዚህ የተቀደሰ የሰርጋችን ቀን መገኘትዎ ለእኛ ታላቅ ክብር እና ደስታ ነው።'
        );
        form.setValue('closing_message', 'በዚህ ታላቅ ቀን አብረን ለማክበር በጉጉት እንጠብቅዎታለን።');
      }
    }
  };

  const buildLivePreviewData = (): FullWeddingInvitation => {
    const v = currentValues;
    return {
      wedding: {
        id: weddingId,
        admin_id: initialData?.wedding.admin_id ?? '',
        slug:
          v.slug ||
          generateWeddingSlug(
            v.groom_name || (v.event_type === 'birthday' ? 'celebrant' : 'groom'),
            v.bride_name || 'bride',
            v.event_type,
            v.celebrant_age
          ),
        host_dashboard_token: initialData?.wedding.host_dashboard_token ?? '',
        event_type: v.event_type,
        celebrant_age: v.event_type === 'birthday' ? v.celebrant_age ?? null : null,
        groom_name: v.groom_name || (v.event_type === 'birthday' ? 'Celebrant Name' : 'Groom Name'),
        bride_name: v.event_type === 'birthday' ? '' : v.bride_name || 'Bride Name',
        groom_name_am:
          v.groom_name_am || (v.event_type === 'birthday' ? 'የልደቱ ባለቤት ስም' : 'የሙሽራው ስም'),
        bride_name_am: v.event_type === 'birthday' ? null : v.bride_name_am || 'የሙሽሪት ስም',
        groom_description: v.groom_description || null,
        bride_description: v.bride_description || null,
        wedding_title: v.wedding_title || t.invitation.ourInvitation,
        intro_message: v.intro_message || null,
        family_names: v.family_names || null,
        love_story: v.love_story || null,
        invitation_message: v.invitation_message || t.invitation.ourInvitation,
        quote_text: v.quote_text || null,
        quote_author: v.quote_author || null,
        closing_message: v.closing_message || null,
        thank_you_message: v.thank_you_message || null,
        wedding_date: v.wedding_date || new Date().toISOString().slice(0, 10),
        wedding_start_time: v.wedding_start_time || '10:00',
        reception_time: v.reception_time || null,
        timezone: v.timezone || 'Africa/Addis_Ababa',
        date_format: v.date_format || 'MMMM d, yyyy',
        cover_image_url: v.cover_image_url || null,
        music_url: v.music_url || null,
        music_enabled: v.music_enabled,
        music_volume: v.music_volume,
        music_loop: v.music_loop,
        countdown_enabled: v.countdown_enabled,
        gallery_enabled: v.gallery_enabled,
        rsvp_enabled: v.rsvp_enabled,
        map_enabled: v.map_enabled,
        template_id: null,
        template_key: v.template_key,
        theme_settings: v.theme_settings,
        seo_title: v.seo_title || null,
        seo_description: v.seo_description || null,
        social_image_url: v.social_image_url || null,
        expires_at: v.expires_at || null,
        status: v.status,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      photos: (v.photos ?? []).map((p, idx) => ({
        id: p.id || `preview-photo-${idx}`,
        wedding_id: weddingId,
        image_url: p.image_url,
        storage_path: p.storage_path ?? null,
        caption: p.caption ?? null,
        category: p.category,
        display_order: idx,
        is_featured: p.is_featured,
        created_at: new Date().toISOString(),
      })),
      events: (v.events ?? []).map((e, idx) => ({
        id: e.id || `preview-event-${idx}`,
        wedding_id: weddingId,
        event_name: e.event_name || 'Wedding Event',
        venue_name: e.venue_name || 'Venue Name',
        address: e.address || 'Venue Address',
        google_maps_url: e.google_maps_url || null,
        latitude: e.latitude ?? null,
        longitude: e.longitude ?? null,
        event_date: e.event_date || v.wedding_date || new Date().toISOString().slice(0, 10),
        event_time: e.event_time || '10:00',
        display_order: idx,
        created_at: new Date().toISOString(),
      })),
      music: v.music_url
        ? {
            id: 'preview-music',
            wedding_id: weddingId,
            title: v.music_title || t.invitation.defaultMusicTitle,
            audio_url: v.music_url,
            storage_path: v.music_storage_path ?? null,
            is_active: v.music_enabled,
            loop_enabled: v.music_loop,
            volume: v.music_volume,
            created_at: new Date().toISOString(),
          }
        : null,
    };
  };

  const handleAction = async (targetStatus?: WeddingStatus) => {
    const currentSlug = form.getValues('slug');
    if (!currentSlug) {
      const auto = generateWeddingSlug(
        form.getValues('groom_name'),
        form.getValues('bride_name') ?? '',
        form.getValues('event_type'),
        form.getValues('celebrant_age')
      );
      if (auto.length >= 3) {
        form.setValue('slug', auto);
      }
    }

    if (targetStatus) {
      form.setValue('status', targetStatus);
    }

    const valid = await form.trigger();
    if (!valid) {
      const errs = form.formState.errors;
      if (
        errs.groom_name ||
        errs.bride_name ||
        errs.groom_name_am ||
        errs.bride_name_am ||
        errs.wedding_title ||
        errs.invitation_message
      ) {
        setActiveStep(0);
      } else if (errs.wedding_date || errs.wedding_start_time) {
        setActiveStep(1);
      } else if (errs.events) {
        setActiveStep(2);
      } else if (errs.music_url) {
        setActiveStep(4);
      } else if (errs.slug) {
        setActiveStep(6);
      }
      return;
    }

    setSubmitting(true);
    try {
      await onSave(form.getValues(), targetStatus);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Event Type Switcher (Wedding vs Birthday) — Admin only */}
      {!hostMode && (
        <div className="rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              {t.wizard.eventTypeLabel}
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
            <button
              type="button"
              onClick={() => handleEventTypeChange('wedding')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                !isBirthday
                  ? 'bg-amber-700 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>{t.wizard.eventTypeWedding}</span>
            </button>
            <button
              type="button"
              onClick={() => handleEventTypeChange('birthday')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                isBirthday
                  ? 'bg-amber-700 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <PartyPopper className="h-3.5 w-3.5" />
              <span>{t.wizard.eventTypeBirthday}</span>
            </button>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-stone-200/80 bg-white p-3 shadow-2xs overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const active = activeStep === index;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>
                  {index + 1}.{' '}
                  {index === 0 && isBirthday
                    ? t.wizard.birthdaySectionTitle
                    : step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200/80 bg-white p-6 sm:p-8 shadow-2xs">
        {activeStep === 0 && <CoupleInfoSection form={form} />}
        {activeStep === 1 && <DateTimeSection form={form} />}
        {activeStep === 2 && <LocationsSection form={form} />}
        {activeStep === 3 && (
          <PhotosSection
            form={form}
            weddingId={weddingId}
            hostDashboardToken={hostDashboardToken}
          />
        )}
        {activeStep === 4 && (
          <MusicSection
            form={form}
            weddingId={weddingId}
            hostDashboardToken={hostDashboardToken}
            hostMode={hostMode}
          />
        )}
        {activeStep === 5 && <ThemeDesignSection form={form} />}
        {activeStep === 6 && (
          <SettingsSeoSection
            form={form}
            weddingId={mode === 'edit' ? weddingId : undefined}
            hostDashboardToken={initialData?.wedding.host_dashboard_token}
            hostMode={hostMode}
          />
        )}
      </div>

      <div className="sticky bottom-4 z-20 rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-lg backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={activeStep === 0}
            onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            {t.common.previous}
          </button>
          <button
            type="button"
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep((s) => Math.min(steps.length - 1, s + 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
          >
            {t.common.next}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
          >
            <Eye className="h-4 w-4" />
            {t.wizard.livePreview}
          </button>

          {hostMode ? (
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleAction(currentValues.status)}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-700 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-50 transition-colors cursor-pointer shadow-xs"
            >
              <Save className="h-4 w-4" />
              <span>
                {submitting ? t.hostDashboard.savingSettings : t.hostDashboard.saveSettings}
              </span>
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleAction('draft')}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Save className="h-4 w-4" />
                {submitting ? t.wizard.saving : t.wizard.saveAsDraft}
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => handleAction('published')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-700 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-50 transition-colors cursor-pointer shadow-xs"
              >
                {currentValues.status === 'published' ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>
                  {submitting
                    ? t.wizard.publishing
                    : mode === 'edit' && currentValues.status === 'published'
                      ? t.wizard.saveKeepPublished
                      : t.wizard.publishInvitation}
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {previewOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-stone-950/90 backdrop-blur-sm">
          <div className="relative z-30 flex items-center justify-between border-b border-stone-800 bg-stone-900 px-4 sm:px-6 py-3 text-white">
            <div>
              <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                {t.wizard.livePreviewTitle}
              </p>
              <p className="text-xs text-stone-400">{t.wizard.livePreviewSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/20 cursor-pointer"
            >
              <X className="h-4 w-4" />
              {t.wizard.closePreview}
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <WeddingInvitationView
              data={buildLivePreviewData()}
              isPreview={true}
              startOpened={false}
            />
          </div>
        </div>
      )}
    </div>
  );
}
