import type { Locale } from '@/i18n/translations';
import type { EventType } from '@/types/wedding';

export function getPublicInvitationUrl(slug: string): string {
  const configuredBase = import.meta.env.VITE_APP_URL as string | undefined;
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : configuredBase || 'https://yourdomain.com';

  return `${origin.replace(/\/$/, '')}/w/${slug}`;
}

export function getHostDashboardUrl(token: string): string {
  const configuredBase = import.meta.env.VITE_APP_URL as string | undefined;
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : configuredBase || 'https://yourdomain.com';

  return `${origin.replace(/\/$/, '')}/host/${token}`;
}

export function buildHostDashboardShareMessage(
  groomName: string,
  brideName: string,
  invitationUrl: string,
  dashboardUrl: string,
  locale: Locale = 'en',
  eventType: EventType = 'wedding'
): string {
  if (eventType === 'birthday') {
    if (locale === 'am') {
      return (
        `ለ${groomName} የልደት በዓል ጥሪ የተዘጋጁት ሁለት ሊንኮች እነሆ፡\n\n` +
        `1. ለእንግዶች የሚላክ የልደት ጥሪ ካርድ ሊንክ:\n${invitationUrl}\n\n` +
        `2. የእንግዶችን መልስ (RSVP) እና የተገኚዎችን ብዛት የሚከታተሉበት የግል ዳሽቦርድ ሊንክ (ከእርስዎ ጋር ብቻ ያቆዩት):\n${dashboardUrl}`
      );
    }

    return (
      `Here are the two links for ${groomName}'s birthday invitation:\n\n` +
      `1. Public Guest Invitation Link (share with your guests):\n${invitationUrl}\n\n` +
      `2. Private Host Hospitality Dashboard (keep this for yourself to track RSVPs & guest headcount):\n${dashboardUrl}`
    );
  }

  if (locale === 'am') {
    return (
      `ለ${groomName} እና ${brideName} የሰርግ ጥሪ የተዘጋጁት ሁለት ሊንኮች እነሆ፡\n\n` +
      `1. ለእንግዶች የሚላክ የጥሪ ካርድ ሊንክ:\n${invitationUrl}\n\n` +
      `2. የእንግዶችን መልስ (RSVP) እና የተገኚዎችን ብዛት የሚከታተሉበት የግል ዳሽቦርድ ሊንክ (ከእርስዎ ጋር ብቻ ያቆዩት):\n${dashboardUrl}`
    );
  }

  return (
    `Here are the two links for ${groomName} & ${brideName}'s wedding invitation:\n\n` +
    `1. Public Guest Invitation Link (share with your guests):\n${invitationUrl}\n\n` +
    `2. Private Host Hospitality Dashboard (keep this for yourself to track RSVPs & guest headcount):\n${dashboardUrl}`
  );
}

export function getHostDashboardWhatsAppUrl(
  groomName: string,
  brideName: string,
  invitationUrl: string,
  dashboardUrl: string,
  locale: Locale = 'en',
  eventType: EventType = 'wedding'
): string {
  const text = buildHostDashboardShareMessage(
    groomName,
    brideName,
    invitationUrl,
    dashboardUrl,
    locale,
    eventType
  );
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppShareMessage(
  groomName: string,
  brideName: string,
  invitationUrl: string,
  locale: Locale = 'am',
  eventType: EventType = 'wedding'
): string {
  if (eventType === 'birthday') {
    if (locale === 'am') {
      return (
        `የ${groomName}ን የልደት በዓል አብረውን እንዲያከብሩ በደስታ ተጋብዘዋል!\n\n` +
        `በዚህ ልዩ የደስታ ቀን ከእኛ ጋር እንዲሆኑልን ከልብ እንፈልጋለን።\n\n` +
        `የጥሪ ካርድዎን እዚህ ይመልከቱ:\n${invitationUrl}`
      );
    }
    return (
      `You're warmly invited to celebrate ${groomName}'s birthday!\n\n` +
      `We would love to have you with us for this special celebration.\n\n` +
      `View your invitation here:\n${invitationUrl}`
    );
  }

  if (locale === 'am') {
    return (
      `የ${groomName} እና የ${brideName}ን የሰርግ በዓል አብረውን እንዲያከብሩ በደስታ ተጋብዘዋል!\n\n` +
      `በዚህ ልዩ ቀናችን ከእኛ ጋር እንዲሆኑልን ከልብ እንፈልጋለን።\n\n` +
      `የጥሪ ካርድዎን እዚህ ይመልከቱ:\n${invitationUrl}`
    );
  }
  return (
    `You're warmly invited to celebrate the wedding of ${groomName} and ${brideName}!\n\n` +
    `We would love to have you with us on our special day.\n\n` +
    `View your invitation here:\n${invitationUrl}`
  );
}

export function getWhatsAppShareUrl(
  groomName: string,
  brideName: string,
  invitationUrl: string,
  locale: Locale = 'am',
  eventType: EventType = 'wedding'
): string {
  const text = buildWhatsAppShareMessage(
    groomName,
    brideName,
    invitationUrl,
    locale,
    eventType
  );
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function shareInvitationNativeOrCopy(params: {
  title: string;
  groomName: string;
  brideName: string;
  url: string;
  locale?: Locale;
  eventType?: EventType;
}): Promise<'shared' | 'copied' | 'failed'> {
  const text = buildWhatsAppShareMessage(
    params.groomName,
    params.brideName,
    params.url,
    params.locale ?? 'am',
    params.eventType ?? 'wedding'
  );
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: params.title,
        text,
        url: params.url,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'shared';
      }
    }
  }
  const copied = await copyToClipboard(params.url);
  return copied ? 'copied' : 'failed';
}
