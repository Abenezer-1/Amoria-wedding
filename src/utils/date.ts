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

export function formatWeddingDate(
  dateStr: string,
  dateFormat = 'MMMM d, yyyy',
  timezone = 'Africa/Addis_Ababa',
  locale: Locale = 'am'
): string {
  if (!dateStr) return '';
  try {
    const safeDate = new Date(`${dateStr}T12:00:00Z`);

    if (locale === 'am' && dateFormat !== 'yyyy-MM-dd') {
      const includeWeekday = dateFormat.includes('EEEE');
      const shortMonth = dateFormat.startsWith('MMM ');
      return new Intl.DateTimeFormat('am-ET', {
        timeZone: timezone || 'Africa/Addis_Ababa',
        year: 'numeric',
        month: shortMonth ? 'short' : 'long',
        day: 'numeric',
        ...(includeWeekday ? { weekday: 'long' } : {}),
      }).format(safeDate);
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
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return timeStr;

  const period =
    locale === 'am'
      ? hours >= 18
        ? 'ምሽት'
        : hours >= 12
          ? 'ከሰዓት'
          : 'ጠዋት'
      : hours >= 12
        ? 'PM'
        : 'AM';
  const displayHour = hours % 12 || 12;
  return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function formatShortDate(isoDate: string, locale: Locale = 'am'): string {
  try {
    const d = new Date(isoDate);
    if (locale === 'am') {
      return new Intl.DateTimeFormat('am-ET', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(d);
    }
    return format(d, 'MMM d, yyyy');
  } catch {
    return isoDate;
  }
}
