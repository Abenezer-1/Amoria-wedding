import { format } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';
import type { Locale } from '@/i18n/translations';

export const COMMON_TIMEZONES = [
  { value: 'Africa/Addis_Ababa', label: 'East Africa Time — Addis Ababa (UTC+3)' },
  { value: 'Africa/Nairobi', label: 'East Africa Time — Nairobi (UTC+3)' },
  { value: 'Africa/Cairo', label: 'Eastern European Time — Cairo (UTC+2)' },
  { value: 'Africa/Johannesburg', label: 'South Africa Standard Time (UTC+2)' },
  { value: 'Europe/London', label: 'London (GMT/BST)' },
  { value: 'Europe/Paris', label: 'Central European Time — Paris / Rome' },
  { value: 'Asia/Dubai', label: 'Gulf Standard Time — Dubai (UTC+4)' },
  { value: 'America/New_York', label: 'Eastern Time — New York' },
  { value: 'America/Chicago', label: 'Central Time — Chicago' },
  { value: 'America/Los_Angeles', label: 'Pacific Time — Los Angeles' },
  { value: 'America/Toronto', label: 'Eastern Time — Toronto' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time — Sydney' },
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
];

export const DATE_FORMAT_OPTIONS = [
  { value: 'MMMM d, yyyy', label: 'December 20, 2026' },
  { value: 'EEEE, MMMM d, yyyy', label: 'Sunday, December 20, 2026' },
  { value: 'dd MMMM yyyy', label: '20 December 2026' },
  { value: 'MMM d, yyyy', label: 'Dec 20, 2026' },
  { value: 'yyyy-MM-dd', label: '2026-12-20' },
];

const ETHIOPIC_MONTHS = [
  'መስከረም',
  'ጥቅምት',
  'ኅዳር',
  'ታኅሣሥ',
  'ጥር',
  'የካቲት',
  'መጋቢት',
  'ሚያዝያ',
  'ግንቦት',
  'ሰኔ',
  'ሐምሌ',
  'ነሐሴ',
  'ጳጉሜን',
] as const;

const ETHIOPIC_WEEKDAYS = [
  'እሑድ',
  'ሰኞ',
  'ማክሰኞ',
  'ረቡዕ',
  'ሐሙስ',
  'ዓርብ',
  'ቅዳሜ',
] as const;

const ETHIOPIC_EPOCH_JDN = 1723856;

export interface EthiopicDate {
  year: number;
  month: number; // 1-13
  day: number; // 1-30 (or 1-6 for Pagume)
  weekday: number; // 0=Sunday .. 6=Saturday
}

function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/**
 * Converts a Gregorian calendar date (year, 1-based month, day) to the
 * Ethiopian calendar using the standard JDN epoch (Amete Mihret).
 */
export function gregorianToEthiopic(
  year: number,
  month: number,
  day: number
): EthiopicDate {
  const jdn = gregorianToJdn(year, month, day);
  const offset = jdn - ETHIOPIC_EPOCH_JDN;
  const r = ((offset % 1461) + 1461) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const ethYear =
    4 * Math.floor(offset / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
  const ethMonth = Math.floor(n / 30) + 1;
  const ethDay = (n % 30) + 1;
  const weekday = (((jdn + 1) % 7) + 7) % 7;

  return {
    year: ethYear,
    month: ethMonth,
    day: ethDay,
    weekday,
  };
}

function formatEthiopicDate(
  eth: EthiopicDate,
  dateFormat: string,
  includeEra = true
): string {
  const monthName = ETHIOPIC_MONTHS[eth.month - 1] ?? '';
  const weekdayName = ETHIOPIC_WEEKDAYS[eth.weekday] ?? '';
  const eraSuffix = includeEra ? ' ዓ.ም' : '';

  switch (dateFormat) {
    case 'EEEE, MMMM d, yyyy':
      return `${weekdayName}፣ ${monthName} ${eth.day}, ${eth.year}${eraSuffix}`;
    case 'dd MMMM yyyy':
      return `${String(eth.day).padStart(2, '0')} ${monthName} ${eth.year}${eraSuffix}`;
    case 'MMM d, yyyy':
      return `${monthName} ${eth.day}, ${eth.year}`;
    case 'yyyy-MM-dd':
      return `${eth.year}-${String(eth.month).padStart(2, '0')}-${String(eth.day).padStart(2, '0')}`;
    case 'MMMM d, yyyy':
    default:
      return `${monthName} ${eth.day}, ${eth.year}${eraSuffix}`;
  }
}

export function getDateFormatOptions(locale: Locale = 'en') {
  if (locale === 'am') {
    return DATE_FORMAT_OPTIONS.map((opt) => ({
      value: opt.value,
      label: formatWeddingDate('2026-12-20', opt.value, 'Africa/Addis_Ababa', 'am'),
    }));
  }
  return DATE_FORMAT_OPTIONS;
}

export function formatWeddingDate(
  dateStr: string,
  dateFormat = 'MMMM d, yyyy',
  timezone = 'Africa/Addis_Ababa',
  locale: Locale = 'am'
): string {
  if (!dateStr) return '';
  try {
    const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
    if (locale === 'am' && isoMatch) {
      const gy = Number(isoMatch[1]);
      const gm = Number(isoMatch[2]);
      const gd = Number(isoMatch[3]);
      return formatEthiopicDate(gregorianToEthiopic(gy, gm, gd), dateFormat);
    }

    const safeDate = new Date(`${dateStr}T12:00:00Z`);
    if (Number.isNaN(safeDate.getTime())) return dateStr;

    if (locale === 'am') {
      const eth = gregorianToEthiopic(
        safeDate.getUTCFullYear(),
        safeDate.getUTCMonth() + 1,
        safeDate.getUTCDate()
      );
      return formatEthiopicDate(eth, dateFormat);
    }

    return formatInTimeZone(safeDate, timezone || 'UTC', dateFormat || 'MMMM d, yyyy');
  } catch {
    try {
      return format(new Date(`${dateStr}T12:00:00`), 'MMMM d, yyyy');
    } catch {
      return dateStr;
    }
  }
}

export function formatTimeDisplay(
  timeStr: string | null | undefined,
  locale: Locale = 'am'
): string {
  if (!timeStr) return '';
  const [hoursStr, minutesStr] = timeStr.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr ?? 0);
  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return timeStr;
  }

  const normalizedMinutes = String(minutes).padStart(2, '0');

  if (locale === 'am') {
    // Convert standard 24h Gregorian clock to Ethiopian 12-hour clock
    // (06:00 -> 12:00 ጠዋት, 12:00 -> 06:00 ከሰዓት, 18:00 -> 12:00 ምሽት, 00:00 -> 06:00 ሌሊት)
    const ethHour24 = (hours + 18) % 24;
    const ethDisplayHour = ethHour24 % 12 || 12;
    const period =
      hours >= 18
        ? 'ምሽት'
        : hours >= 12
          ? 'ከሰዓት'
          : hours >= 6
            ? 'ጠዋት'
            : 'ሌሊት';

    return `${String(ethDisplayHour).padStart(2, '0')}:${normalizedMinutes} ${period}`;
  }

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 || 12;
  return `${displayHour}:${normalizedMinutes} ${period}`;
}

export function formatShortDate(isoDate: string, locale: Locale = 'am'): string {
  try {
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) return isoDate;
    if (locale === 'am') {
      const eth = gregorianToEthiopic(d.getFullYear(), d.getMonth() + 1, d.getDate());
      return formatEthiopicDate(eth, 'MMM d, yyyy', false);
    }
    return format(d, 'MMM d, yyyy');
  } catch {
    return isoDate;
  }
}
