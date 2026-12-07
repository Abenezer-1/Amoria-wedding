export function generateWeddingSlug(groomName: string, brideName: string): string {
  const normalize = (name: string) =>
    name
      .toLowerCase()
      .trim()
      .split(/\s+/)[0] // use first name by default for clean URLs
      ?.replace(/[^a-z0-9]/g, '') ?? '';

  const groom = normalize(groomName);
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
