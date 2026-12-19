import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake, Send, Users } from 'lucide-react';
import { rsvpSubmissionSchema, type RsvpSubmissionValues } from '@/schemas/weddingSchema';
import { submitPublicRsvp } from '@/services/rsvpService';
import { useLanguage } from '@/context/LanguageContext';
import type { EventType, TemplateKey, ThemeSettings } from '@/types/wedding';
import {
  FONT_COMBINATIONS,
  getButtonClasses,
  isDarkTheme,
} from '@/utils/themes';
import { DecorativeDivider } from './DecorativeOrnament';

interface RsvpSectionProps {
  eventType?: EventType;
  weddingId: string;
  groomName: string;
  brideName: string;
  isPreview?: boolean;
  templateKey: TemplateKey;
  theme: ThemeSettings;
}

export function RsvpSection({
  eventType = 'wedding',
  weddingId,
  groomName,
  brideName,
  isPreview = false,
  templateKey,
  theme,
}: RsvpSectionProps) {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const isBirthday = eventType === 'birthday';
  const fonts = FONT_COMBINATIONS[theme.fontCombination];
  const dark = isDarkTheme(theme, templateKey);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RsvpSubmissionValues>({
    resolver: zodResolver(rsvpSubmissionSchema),
    defaultValues: {
      guest_name: '',
      attendance_status: 'attending',
      attendee_count: 1,
      message: '',
      website: '',
    },
  });

  const attendanceStatus = watch('attendance_status');

  const onSubmit = async (values: RsvpSubmissionValues) => {
    setSubmitError(null);
    if (isPreview) {
      setSubmitted(true);
      return;
    }

    try {
      await submitPublicRsvp(weddingId, values);
      setSubmitted(true);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : t.invitation.rsvpGenericError
      );
    }
  };

  return (
    <section id="rsvp" className="px-4 sm:px-6 py-16 sm:py-20 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl"
      >
        <div className="text-center mb-10">
          <p
            className="text-xs uppercase tracking-[0.22em] font-medium"
            style={{ color: theme.primaryColor }}
          >
            {t.invitation.kindlyRespond}
          </p>
          <h2 className={`${fonts.displayClass} mt-2 text-3xl sm:text-4xl font-semibold`}>
            {t.invitation.rsvpHeading}
          </h2>
          <DecorativeDivider
            variant={theme.decorativeElements}
            primaryColor={theme.primaryColor}
            secondaryColor={theme.secondaryColor}
            className="my-5"
          />
          <p className={`${fonts.bodyClass} text-sm sm:text-base opacity-80 max-w-md mx-auto`}>
            {isBirthday
              ? t.invitation.birthdayRsvpIntro(groomName)
              : t.invitation.rsvpIntro(groomName, brideName)}
          </p>
        </div>

        <div
          className="rounded-3xl border p-6 sm:p-10 shadow-xl"
          style={{
            backgroundColor: theme.surfaceColor,
            borderColor: `${theme.primaryColor}35`,
          }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center space-y-4"
            >
              <CheckCircle2
                className="mx-auto h-12 w-12"
                style={{ color: theme.primaryColor }}
              />
              <h3 className={`${fonts.displayClass} text-2xl sm:text-3xl font-semibold`}>
                {t.invitation.rsvpThankYou}
              </h3>
              <p className={`${fonts.bodyClass} text-sm opacity-80 max-w-md mx-auto`}>
                {isPreview ? t.invitation.rsvpSavedPreview : t.invitation.rsvpSavedLive}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs underline opacity-70 hover:opacity-100 cursor-pointer"
              >
                {t.invitation.submitAnotherResponse}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register('website')}
              />

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] font-semibold opacity-80 mb-2">
                  {t.invitation.guestNameLabel}
                </label>
                <input
                  type="text"
                  placeholder={t.invitation.guestNamePlaceholder}
                  {...register('guest_name')}
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors"
                  style={{
                    backgroundColor: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                    borderColor: `${theme.primaryColor}40`,
                    color: theme.textColor,
                  }}
                />
                {errors.guest_name && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.guest_name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] font-semibold opacity-80 mb-2">
                  {isBirthday
                    ? t.invitation.birthdayWillYouAttend
                    : t.invitation.willYouAttend}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className="flex items-center gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-all"
                    style={{
                      borderColor:
                        attendanceStatus === 'attending'
                          ? theme.primaryColor
                          : `${theme.primaryColor}30`,
                      backgroundColor:
                        attendanceStatus === 'attending'
                          ? `${theme.primaryColor}16`
                          : 'transparent',
                    }}
                  >
                    <input
                      type="radio"
                      value="attending"
                      {...register('attendance_status')}
                      className="accent-current"
                    />
                    <span className="text-sm font-medium">
                      {t.invitation.joyfullyAttending}
                    </span>
                  </label>

                  <label
                    className="flex items-center gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-all"
                    style={{
                      borderColor:
                        attendanceStatus === 'not_attending'
                          ? theme.primaryColor
                          : `${theme.primaryColor}30`,
                      backgroundColor:
                        attendanceStatus === 'not_attending'
                          ? `${theme.primaryColor}16`
                          : 'transparent',
                    }}
                  >
                    <input
                      type="radio"
                      value="not_attending"
                      {...register('attendance_status')}
                      className="accent-current"
                    />
                    <span className="text-sm font-medium">
                      {t.invitation.regretfullyUnable}
                    </span>
                  </label>
                </div>
              </div>

              {attendanceStatus === 'attending' && (
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] font-semibold opacity-80 mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" />
                      {t.invitation.numberOfAttendees}
                    </span>
                  </label>
                  <select
                    {...register('attendee_count', { valueAsNumber: true })}
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                    style={{
                      backgroundColor: dark ? '#1d1419' : '#ffffff',
                      borderColor: `${theme.primaryColor}40`,
                      color: theme.textColor,
                    }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num}{' '}
                        {num === 1
                          ? t.invitation.guestSingular
                          : t.invitation.guestPlural}
                      </option>
                    ))}
                  </select>
                  {errors.attendee_count && (
                    <p className="mt-1.5 text-xs text-rose-500">
                      {errors.attendee_count.message}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] font-semibold opacity-80 mb-2">
                  {isBirthday ? t.invitation.birthdayWishesLabel : t.invitation.wishesLabel}
                </label>
                <textarea
                  rows={3}
                  placeholder={t.invitation.wishesPlaceholder}
                  {...register('message')}
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors resize-none"
                  style={{
                    backgroundColor: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                    borderColor: `${theme.primaryColor}40`,
                    color: theme.textColor,
                  }}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.message.message}</p>
                )}
              </div>

              {submitError && (
                <div className="rounded-xl border border-rose-400/50 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 shadow-md transition-transform hover:scale-[1.01] disabled:opacity-50 cursor-pointer ${getButtonClasses(
                  theme.buttonStyle
                )}`}
                style={{
                  backgroundColor:
                    theme.buttonStyle === 'outlined-gold'
                      ? 'transparent'
                      : theme.primaryColor,
                  color:
                    theme.buttonStyle === 'outlined-gold'
                      ? theme.primaryColor
                      : dark
                        ? '#120d10'
                        : '#ffffff',
                  borderColor: theme.primaryColor,
                }}
              >
                {isSubmitting ? (
                  <span>{t.invitation.sendingRsvp}</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{t.invitation.confirmRsvp}</span>
                  </>
                )}
              </button>

              {isPreview && (
                <p className="text-center text-[11px] opacity-60 flex items-center justify-center gap-1.5">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  {t.invitation.previewRsvpNotice}
                </p>
              )}
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
