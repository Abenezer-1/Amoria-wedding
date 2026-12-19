import type { UseFormReturn } from 'react-hook-form';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  form: UseFormReturn<WeddingFormValues>;
}

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/15 transition-all';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function CoupleInfoSection({ form }: Props) {
  const { t } = useLanguage();
  const {
    register,
    watch,
    formState: { errors },
  } = form;

  const eventType = watch('event_type');
  const isBirthday = eventType === 'birthday';

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-stone-900">
          {isBirthday ? t.wizard.birthdaySectionTitle : t.wizard.coupleSectionTitle}
        </h3>
        <p className="text-sm text-stone-500">
          {isBirthday ? t.wizard.birthdaySectionDesc : t.wizard.coupleSectionDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>
            {isBirthday ? t.wizard.celebrantNameEn : t.wizard.groomNameEn}
          </label>
          <input
            type="text"
            placeholder={isBirthday ? 'Dawit Bekele' : 'Abebe Kebede'}
            {...register('groom_name')}
            className={inputCls}
          />
          {errors.groom_name && (
            <p className="mt-1 text-xs text-rose-600">{errors.groom_name.message}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>
            {isBirthday ? t.wizard.celebrantNameAm : t.wizard.groomNameAm}
          </label>
          <input
            type="text"
            placeholder={isBirthday ? 'ዳዊት በቀለ' : 'አበበ ከበደ'}
            {...register('groom_name_am')}
            className={inputCls}
          />
          {errors.groom_name_am && (
            <p className="mt-1 text-xs text-rose-600">{errors.groom_name_am.message}</p>
          )}
        </div>
      </div>

      {!isBirthday && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>{t.wizard.brideNameEn}</label>
            <input
              type="text"
              placeholder="Almaz Tadesse"
              {...register('bride_name')}
              className={inputCls}
            />
            {errors.bride_name && (
              <p className="mt-1 text-xs text-rose-600">{errors.bride_name.message}</p>
            )}
          </div>

          <div>
            <label className={labelCls}>{t.wizard.brideNameAm}</label>
            <input
              type="text"
              placeholder="አልማዝ ታደሰ"
              {...register('bride_name_am')}
              className={inputCls}
            />
            {errors.bride_name_am && (
              <p className="mt-1 text-xs text-rose-600">{errors.bride_name_am.message}</p>
            )}
          </div>
        </div>
      )}

      {isBirthday ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>{t.wizard.celebrantAge}</label>
            <input
              type="number"
              min={1}
              max={150}
              placeholder={t.wizard.celebrantAgePlaceholder}
              {...register('celebrant_age', { valueAsNumber: true })}
              className={inputCls}
            />
            {errors.celebrant_age && (
              <p className="mt-1 text-xs text-rose-600">{errors.celebrant_age.message}</p>
            )}
          </div>
          <div className="md:col-span-2">
            <label className={labelCls}>{t.wizard.celebrantDesc}</label>
            <textarea rows={2} {...register('groom_description')} className={inputCls} />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>{t.wizard.groomDesc}</label>
            <textarea rows={2} {...register('groom_description')} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>{t.wizard.brideDesc}</label>
            <textarea rows={2} {...register('bride_description')} className={inputCls} />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>
            {isBirthday ? t.wizard.birthdayTitle : t.wizard.weddingTitle}
          </label>
          <input type="text" {...register('wedding_title')} className={inputCls} />
          {errors.wedding_title && (
            <p className="mt-1 text-xs text-rose-600">{errors.wedding_title.message}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>
            {isBirthday ? t.wizard.hostNames : t.wizard.familyNames}
          </label>
          <input type="text" {...register('family_names')} className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls}>{t.wizard.introMessage}</label>
        <input type="text" {...register('intro_message')} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>{t.wizard.invitationMessage}</label>
        <textarea rows={4} {...register('invitation_message')} className={inputCls} />
        {errors.invitation_message && (
          <p className="mt-1 text-xs text-rose-600">
            {errors.invitation_message.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelCls}>
          {isBirthday ? t.wizard.birthdayStory : t.wizard.loveStory}
        </label>
        <textarea rows={4} {...register('love_story')} className={inputCls} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className={labelCls}>{t.wizard.quoteText}</label>
          <input type="text" {...register('quote_text')} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>{t.wizard.quoteAuthor}</label>
          <input type="text" {...register('quote_author')} className={inputCls} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>{t.wizard.closingMessage}</label>
          <textarea rows={2} {...register('closing_message')} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>{t.wizard.thankYouSignature}</label>
          <textarea rows={2} {...register('thank_you_message')} className={inputCls} />
        </div>
      </div>
    </div>
  );
}
