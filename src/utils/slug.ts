import type { EventType } from '@/types/wedding';

export function generateWeddingSlug(
  groomName: string,
  brideName: string,
  eventType: EventType = 'wedding',
  celebrantAge?: number | null
): string {
  const normalize = (name: string) =>
    name
      .toLowerCase()
      .trim()
      .split(/\s+/)[0] // use first name by default for clean URLs
      ?.replace(/[^a-z0-9]/g, '') ?? '';

  const primary = normalize(groomName);

  if (eventType === 'birthday') {
    if (primary) {
      return celebrantAge && celebrantAge > 0
        ? `${primary}-${celebrantAge}-birthday`
        : `${primary}-birthday`;
    }
    const clean = groomName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return clean ? `${clean}-birthday` : 'birthday-celebration';
  }

  const groom = primary;
  const bride = normalize(brideName);

  if (groom && bride) {
    return `${groom}-and-${bride}`;
  }
  const combined = `${groomName} ${brideName}`
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return combined || 'wedding-celebration';
}

export function sanitizeSlugInput(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+/, '');
}
