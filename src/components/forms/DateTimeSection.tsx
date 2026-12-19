import type { UseFormReturn } from 'react-hook-form';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import {
  COMMON_TIMEZONES,
  formatTimeDisplay,
  formatWeddingDate,
  getDateFormatOptions,
} from '@/utils/date';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  form: UseFormReturn<WeddingFormValues>;
}

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/15 transition-all';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function DateTimeSection({ form }: Props) {
  const { locale, t } = useLanguage();
  const {
    register,
    watch,
    formState: { errors },
  } = form;

  const eventType = watch('event_type');
  const isBirthday = eventType === 'birthday';
  const weddingDate = watch('wedding_date');
  const weddingStartTime = watch('wedding_start_time');
  const receptionTime = watch('reception_time');
  const timezone = watch('timezone');
  const dateFormat = watch('date_format');
  const countdownEnabled = watch('countdown_enabled');

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-stone-900">
          {isBirthday ? t.wizard.birthdayDateTimeTitle : t.wizard.dateTimeSectionTitle}
        </h3>
        <p className="text-sm text-stone-500">
          {isBirthday ? t.wizard.birthdayDateTimeDesc : t.wizard.dateTimeSectionDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>
            {isBirthday ? t.wizard.birthdayDate : t.wizard.weddingDate}
          </label>
          <input type="date" {...register('wedding_date')} className={inputCls} />
          {errors.wedding_date && (
            <p className="mt-1 text-xs text-rose-600">{errors.wedding_date.message}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>
            {isBirthday ? t.wizard.partyStartTime : t.wizard.ceremonyStartTime}
          </label>
          <input type="time" {...register('wedding_start_time')} className={inputCls} />
          {weddingStartTime && (
            <p className="mt-1 text-xs text-amber-800 font-medium">
              {formatTimeDisplay(weddingStartTime, 'en')} •{' '}
              {formatTimeDisplay(weddingStartTime, 'am')}
            </p>
          )}
          {errors.wedding_start_time && (
            <p className="mt-1 text-xs text-rose-600">
              {errors.wedding_start_time.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelCls}>
            {isBirthday ? t.wizard.partyReceptionTime : t.wizard.receptionTime}
          </label>
          <input type="time" {...register('reception_time')} className={inputCls} />
          {receptionTime && (
            <p className="mt-1 text-xs text-amber-800 font-medium">
              {formatTimeDisplay(receptionTime, 'en')} •{' '}
              {formatTimeDisplay(receptionTime, 'am')}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>{t.wizard.weddingTimezone}</label>
          <select {...register('timezone')} className={inputCls}>
            {COMMON_TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-stone-500">{t.wizard.timezoneHint}</p>
        </div>

        <div>
          <label className={labelCls}>{t.wizard.dateDisplayFormat}</label>
          <select {...register('date_format')} className={inputCls}>
            {getDateFormatOptions(locale).map((fmt) => (
              <option key={fmt.value} value={fmt.value}>
                {fmt.label}
              </option>
            ))}
          </select>
          {weddingDate && (
            <p className="mt-1 text-xs text-amber-800 font-medium">
              {t.wizard.datePreviewPrefix} {formatWeddingDate(weddingDate, dateFormat, timezone, locale)}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-stone-900">
            {isBirthday ? t.wizard.enableBirthdayCountdown : t.wizard.enableCountdown}
          </p>
          <p className="text-xs text-stone-500">
            {isBirthday ? t.wizard.enableBirthdayCountdownDesc : t.wizard.enableCountdownDesc}
          </p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            {...register('countdown_enabled')}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-stone-300 rounded-full peer peer-checked:bg-amber-700 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
          <span className="ml-2 text-xs font-medium text-stone-600">
            {countdownEnabled ? t.common.on : t.common.off}
          </span>
        </label>
      </div>
    </div>
  );
}
