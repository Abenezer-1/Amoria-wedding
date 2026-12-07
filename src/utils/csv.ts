import type { WeddingRsvp } from '@/types/wedding';

function escapeCsvCell(value: string | number | null | undefined): string {
  const raw = value === null || value === undefined ? '' : String(value);
  // Prevent CSV formula injection in Excel/Sheets
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function exportRsvpsToCsv(rsvps: WeddingRsvp[], slug: string): void {
  const headers = [
    'Guest Name',
    'Attendance Status',
    'Attendee Count',
    'Message',
    'Submitted At',
  ];

  const rows = rsvps.map((r) => [
    escapeCsvCell(r.guest_name),
    escapeCsvCell(r.attendance_status === 'attending' ? 'Attending' : 'Not Attending'),
    escapeCsvCell(r.attendance_status === 'attending' ? r.attendee_count : 0),
    escapeCsvCell(r.message ?? ''),
    escapeCsvCell(new Date(r.created_at).toISOString()),
  ]);

  const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${slug}-rsvps.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
