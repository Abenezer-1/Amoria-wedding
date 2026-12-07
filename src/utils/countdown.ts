import { fromZonedTime } from 'date-fns-tz';

export interface CountdownValues {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
  totalRemainingMs: number;
}

interface WallClockParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number;
  second: number;
}

function getDaysInMonth(year: number, month1To12: number): number {
  return new Date(Date.UTC(year, month1To12, 0)).getUTCDate();
}

function getWallClockInTimezone(date: Date, timeZone: string): WallClockParts {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const parts = formatter.formatToParts(date);
    const lookup: Record<string, number> = {};
    for (const part of parts) {
      if (part.type !== 'literal') {
        lookup[part.type] = Number(part.value);
      }
    }
    return {
      year: lookup.year,
      month: lookup.month,
      day: lookup.day,
      hour: lookup.hour === 24 ? 0 : lookup.hour,
      minute: lookup.minute,
      second: lookup.second,
    };
  } catch {
    return {
      year: date.getUTCFullYear(),
      month: date.getUTCMonth() + 1,
      day: date.getUTCDate(),
      hour: date.getUTCHours(),
      minute: date.getUTCMinutes(),
      second: date.getUTCSeconds(),
    };
  }
}

function addCalendarMonths(parts: WallClockParts, monthsToAdd: number): WallClockParts {
  const zeroBasedMonth = parts.month - 1 + monthsToAdd;
  const year = parts.year + Math.floor(zeroBasedMonth / 12);
  const month = (zeroBasedMonth % 12) + 1;
  const maxDay = getDaysInMonth(year, month);
  return {
    year,
    month,
    day: Math.min(parts.day, maxDay),
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
  };
}

function wallClockToIsoString(parts: WallClockParts): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${parts.year}-${pad(parts.month)}-${pad(parts.day)}T${pad(parts.hour)}:${pad(parts.minute)}:${pad(parts.second)}`;
}

export function getWeddingTargetInstant(
  weddingDate: string,
  weddingStartTime: string,
  timezone: string
): Date {
  const cleanTime = (weddingStartTime || '10:00:00').slice(0, 8);
  const normalizedTime = cleanTime.length === 5 ? `${cleanTime}:00` : cleanTime;
  const localDateTimeStr = `${weddingDate}T${normalizedTime}`;
  try {
    return fromZonedTime(localDateTimeStr, timezone || 'Africa/Addis_Ababa');
  } catch {
    return new Date(`${localDateTimeStr}Z`);
  }
}

/**
 * Calculates accurate calendar-aware countdown (months, days, hours, minutes, seconds)
 * respecting the wedding's timezone, varying month lengths (28/29/30/31), and leap years.
 */
export function calculateCountdown(
  weddingDate: string,
  weddingStartTime: string,
  timezone: string,
  now: Date = new Date()
): CountdownValues {
  const tz = timezone || 'Africa/Addis_Ababa';
  const targetInstant = getWeddingTargetInstant(weddingDate, weddingStartTime, tz);
  const totalRemainingMs = targetInstant.getTime() - now.getTime();

  if (Number.isNaN(totalRemainingMs) || totalRemainingMs <= 0) {
    return {
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isCompleted: true,
      totalRemainingMs: 0,
    };
  }

  const nowParts = getWallClockInTimezone(now, tz);
  const targetParts = getWallClockInTimezone(targetInstant, tz);

  // Estimate initial full months between nowParts and targetParts
  let months =
    (targetParts.year - nowParts.year) * 12 + (targetParts.month - nowParts.month);
  if (months < 0) months = 0;

  let candidateParts = addCalendarMonths(nowParts, months);
  let candidateInstant: Date;
  try {
    candidateInstant = fromZonedTime(wallClockToIsoString(candidateParts), tz);
  } catch {
    candidateInstant = targetInstant;
  }

  while (months > 0 && candidateInstant.getTime() > targetInstant.getTime()) {
    months -= 1;
    candidateParts = addCalendarMonths(nowParts, months);
    candidateInstant = fromZonedTime(wallClockToIsoString(candidateParts), tz);
  }

  const remainingMsAfterMonths = Math.max(
    0,
    targetInstant.getTime() - candidateInstant.getTime()
  );

  const MS_PER_SECOND = 1000;
  const MS_PER_MINUTE = 60 * MS_PER_SECOND;
  const MS_PER_HOUR = 60 * MS_PER_MINUTE;
  const MS_PER_DAY = 24 * MS_PER_HOUR;

  const days = Math.floor(remainingMsAfterMonths / MS_PER_DAY);
  const hours = Math.floor((remainingMsAfterMonths % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remainingMsAfterMonths % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remainingMsAfterMonths % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    months,
    days,
    hours,
    minutes,
    seconds,
    isCompleted: false,
    totalRemainingMs,
  };
}
