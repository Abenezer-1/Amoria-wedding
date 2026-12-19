import type { Locale } from '@/i18n/translations';
import type { EventType, Wedding } from '@/types/wedding';

type CoupleNameFields = Pick<
  Wedding,
  'groom_name' | 'bride_name' | 'groom_name_am' | 'bride_name_am'
> & {
  event_type?: EventType;
};

export function getLocalizedName(
  englishName: string | null | undefined,
  amharicName: string | null | undefined,
  locale: Locale
): string {
  const en = englishName?.trim() || '';
  const am = amharicName?.trim() || '';
  return locale === 'am' ? am || en : en || am;
}

export function getLocalizedCoupleNames(
  wedding: CoupleNameFields,
  locale: Locale
): { groomName: string; brideName: string; pairLabel: string } {
  const groomName = getLocalizedName(wedding.groom_name, wedding.groom_name_am, locale);
  if (wedding.event_type === 'birthday') {
    return {
      groomName,
      brideName: '',
      pairLabel: groomName,
    };
  }

  const brideName = getLocalizedName(wedding.bride_name, wedding.bride_name_am, locale);
  const separator = locale === 'am' ? 'እና' : '&';
  return {
    groomName,
    brideName,
    pairLabel: brideName ? `${groomName} ${separator} ${brideName}` : groomName,
  };
}
