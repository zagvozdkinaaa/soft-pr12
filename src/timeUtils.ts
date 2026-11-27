/** Time conversion and formatting helpers (minutes-from-midnight). */

export const MINUTES_PER_DAY = 1440;
export const MAX_BOOKING_MINUTES = 120;

export function minutesToLabel(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}

export function labelToMinutes(label: string): number | null {
  const match = label.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (!match) return null;
  const h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  return h * 60 + m;
}

/** Returns duration in minutes when valid (start < end), otherwise null. */
export function durationMinutes(start: number, end: number): number | null {
  return end > start ? end - start : null;
}

/** Formats an interval as "HH:MM–HH:MM". */
export function formatInterval(start: number, end: number): string {
  return `${minutesToLabel(start)}–${minutesToLabel(end)}`;
}

// ── Timeline positioning helpers ──────────────────────────────────

/** Converts a minute value to a CSS percentage within a [dayStart, dayEnd] window. */
export function minutesToPercent(min: number, dayStart: number, dayEnd: number): number {
  const span = dayEnd - dayStart;
  const clamped = Math.max(dayStart, Math.min(dayEnd, min));
  return ((clamped - dayStart) / span) * 100;
}

/** Returns the width percentage for an interval, clamped to the visible window. */
export function intervalPercentWidth(
  start: number,
  end: number,
  dayStart: number,
  dayEnd: number
): number {
  const left = minutesToPercent(start, dayStart, dayEnd);
  const right = minutesToPercent(end, dayStart, dayEnd);
  return Math.max(right - left, 1);
}
