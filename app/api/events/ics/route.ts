import { events } from "@/content/site-data";

const monthNumbers: Record<string, number> = {
  JAN: 1,
  FEB: 2,
  MAR: 3,
  APR: 4,
  MAY: 5,
  JUN: 6,
  JUL: 7,
  AUG: 8,
  SEP: 9,
  OCT: 10,
  NOV: 11,
  DEC: 12,
};

function escapeCalendarText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function formatDate(date: Date) {
  return `${date.getUTCFullYear()}${String(date.getUTCMonth() + 1).padStart(2, "0")}${String(date.getUTCDate()).padStart(2, "0")}`;
}

export function GET() {
  const now = new Date();
  const year = now.getFullYear();
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const eventLines = events.flatMap((event) => {
    const month = monthNumbers[event.date.month.toUpperCase()];
    const day = Number(event.date.day);
    if (!month || !Number.isInteger(day)) return [];

    const start = new Date(Date.UTC(year, month - 1, day));
    if (start.getUTCMonth() !== month - 1 || start.getUTCDate() !== day) return [];
    const end = new Date(Date.UTC(year, month - 1, day + 1));
    const uid = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${formatDate(start)}@rmesociety.com`;

    return [
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${formatDate(start)}`,
      `DTEND;VALUE=DATE:${formatDate(end)}`,
      `SUMMARY:${escapeCalendarText(event.title)}`,
      `LOCATION:${escapeCalendarText(event.place)}`,
      `DESCRIPTION:${escapeCalendarText("Community event from RME Society.")}`,
      "END:VEVENT",
    ];
  });

  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RME Society//Events Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:RME Society Events",
    ...eventLines,
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return new Response(calendar, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="rme-society-events.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
