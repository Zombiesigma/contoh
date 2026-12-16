import { WEDDING_CONFIG } from '@/src/config/wedding';

function toUtcStamp(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
    d.getUTCHours()
  )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

export function downloadWeddingIcs(): void {
  const start = toUtcStamp(WEDDING_CONFIG.date.isoStart);
  const end = toUtcStamp(WEDDING_CONFIG.date.isoEnd);
  const now = toUtcStamp(new Date().toISOString());

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YugisYunita//WeddingInvitation//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:yugis-yunita-20270117@wedding`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    'SUMMARY:Pernikahan Yugis Permana & Yunita',
    `DESCRIPTION:Akad Nikah pukul ${WEDDING_CONFIG.events.akad.time} dan Resepsi pukul ${WEDDING_CONFIG.events.resepsi.time}. Lokasi: ${WEDDING_CONFIG.events.venue.address}.`,
    `LOCATION:${WEDDING_CONFIG.events.venue.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Pernikahan-Yugis-Yunita-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(): string {
  const start = toUtcStamp(WEDDING_CONFIG.date.isoStart);
  const end = toUtcStamp(WEDDING_CONFIG.date.isoEnd);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Pernikahan Yugis Permana & Yunita',
    dates: `${start}/${end}`,
    details: `Akad Nikah: ${WEDDING_CONFIG.events.akad.time}. Resepsi: ${WEDDING_CONFIG.events.resepsi.time}.`,
    location: WEDDING_CONFIG.events.venue.address,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
