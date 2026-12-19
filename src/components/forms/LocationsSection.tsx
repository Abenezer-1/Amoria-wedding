import { useFieldArray, type UseFormReturn } from 'react-hook-form';
import { ArrowDown, ArrowUp, MapPin, Plus, Trash2 } from 'lucide-react';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  form: UseFormReturn<WeddingFormValues>;
}

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/15 transition-all';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function LocationsSection({ form }: Props) {
  const { t } = useLanguage();
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = form;

  const { fields, append, remove, swap } = useFieldArray({
    control,
    name: 'events',
  });

  const eventType = watch('event_type');
  const isBirthday = eventType === 'birthday';
  const weddingDate = watch('wedding_date');
  const weddingStartTime = watch('wedding_start_time');

  const addEvent = () => {
    append({
      event_name: isBirthday
        ? fields.length === 0
          ? 'Birthday Celebration'
          : 'Dinner & Cake Cutting'
        : fields.length === 0
          ? 'Wedding Ceremony'
          : 'Wedding Reception',
      venue_name: '',
      address: '',
      google_maps_url: '',
      latitude: null,
      longitude: null,
      event_date: weddingDate || '',
      event_time: weddingStartTime || '14:00',
      display_order: fields.length,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-stone-900">
            {isBirthday ? t.wizard.birthdayLocationsTitle : t.wizard.locationsSectionTitle}
          </h3>
          <p className="text-sm text-stone-500">
            {isBirthday ? t.wizard.birthdayLocationsDesc : t.wizard.locationsSectionDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={addEvent}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{t.wizard.addLocation}</span>
        </button>
      </div>

      {fields.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50/70 p-8 text-center">
          <MapPin className="mx-auto h-8 w-8 text-stone-400 mb-2" />
          <p className="text-sm font-medium text-stone-700">{t.wizard.noLocationsTitle}</p>
          <p className="text-xs text-stone-500 mt-1">{t.wizard.noLocationsDesc}</p>
          <button
            type="button"
            onClick={addEvent}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.wizard.addCeremonyLocation}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-2xl border border-stone-200 bg-stone-50/50 p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                  <MapPin className="h-3.5 w-3.5" />
                  {t.wizard.eventIndex(index + 1)}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => swap(index, index - 1)}
                    className="rounded-lg border border-stone-200 bg-white p-1.5 text-stone-600 hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={index === fields.length - 1}
                    onClick={() => swap(index, index + 1)}
                    className="rounded-lg border border-stone-200 bg-white p-1.5 text-stone-600 hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="rounded-lg border border-rose-200 bg-white p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>{t.wizard.eventName}</label>
                  <input
                    type="text"
                    {...register(`events.${index}.event_name`)}
                    className={inputCls}
                  />
                  {errors.events?.[index]?.event_name && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.events[index]?.event_name?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelCls}>{t.wizard.venueName}</label>
                  <input
                    type="text"
                    {...register(`events.${index}.venue_name`)}
                    className={inputCls}
                  />
                  {errors.events?.[index]?.venue_name && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.events[index]?.venue_name?.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className={labelCls}>{t.wizard.fullAddress}</label>
                <input
                  type="text"
                  {...register(`events.${index}.address`)}
                  className={inputCls}
                />
                {errors.events?.[index]?.address && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.events[index]?.address?.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>{t.wizard.eventDate}</label>
                  <input
                    type="date"
                    {...register(`events.${index}.event_date`)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>{t.wizard.startTime}</label>
                  <input
                    type="time"
                    {...register(`events.${index}.event_time`)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>{t.wizard.googleMapsUrl}</label>
                  <input
                    type="url"
                    placeholder="https://maps.google.com/..."
                    {...register(`events.${index}.google_maps_url`)}
                    className={inputCls}
                  />
                  {errors.events?.[index]?.google_maps_url && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.events[index]?.google_maps_url?.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>{t.wizard.latitude}</label>
                  <input
                    type="number"
                    step="any"
                    placeholder="9.0309"
                    {...register(`events.${index}.latitude`, { valueAsNumber: true })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>{t.wizard.longitude}</label>
                  <input
                    type="number"
                    step="any"
                    placeholder="38.7664"
                    {...register(`events.${index}.longitude`, { valueAsNumber: true })}
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
