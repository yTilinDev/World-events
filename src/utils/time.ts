import { CountdownBreakdown, WorldEvent } from '../types/events';

export function getCountdown(targetIso: string, nowMs: number): CountdownBreakdown {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      totalMs: 0,
      isPast: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    isPast: false,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatEventDate(
  dateIso: string,
  useUtc: boolean,
  includeTime = true
): string {
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) return 'Fecha inválida';

  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: useUtc ? 'UTC' : undefined,
  };

  if (includeTime) {
    options.hour = '2-digit';
    options.minute = '2-digit';
    options.hour12 = false;
  }

  const formatted = new Intl.DateTimeFormat('es-ES', options).format(date);
  return includeTime ? `${formatted} ${useUtc ? 'UTC' : 'local'}` : formatted;
}

export function formatCompactCountdown(c: CountdownBreakdown): string {
  if (c.isPast) return 'Suceso completado';
  if (c.days >= 365) {
    const years = Math.floor(c.days / 365);
    const remDays = c.days % 365;
    return `${years}a ${remDays}d ${pad2(c.hours)}h`;
  }
  return `${c.days}d ${pad2(c.hours)}h ${pad2(c.minutes)}m ${pad2(c.seconds)}s`;
}

function toIcsUtcString(date: Date): string {
  const y = date.getUTCFullYear();
  const m = pad2(date.getUTCMonth() + 1);
  const d = pad2(date.getUTCDate());
  const hh = pad2(date.getUTCHours());
  const mm = pad2(date.getUTCMinutes());
  const ss = pad2(date.getUTCSeconds());
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

export function downloadEventIcs(event: WorldEvent): void {
  const start = new Date(event.dateUtc);
  const end = new Date(start.getTime() + 60 * 60 * 1000);

  const escapeIcs = (str: string) =>
    str.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Observatorio Cronos//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@observatorio-cronos`,
    `DTSTAMP:${toIcsUtcString(new Date())}`,
    `DTSTART:${toIcsUtcString(start)}`,
    `DTEND:${toIcsUtcString(end)}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `DESCRIPTION:${escapeIcs(`${event.subtitle} — ${event.description} Consejo: ${event.observationTip}`)}`,
    `LOCATION:${escapeIcs(event.region)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
