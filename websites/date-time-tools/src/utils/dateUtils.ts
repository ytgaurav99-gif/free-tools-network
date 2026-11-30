export function daysBetween(startStr: string, endStr: string): number | null {
  const s = new Date(startStr);
  const e = new Date(endStr);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return null;
  return Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
}

export function countWorkingDays(startStr: string, endStr: string): { workdays: number; weekends: number } | null {
  const s = new Date(startStr);
  const e = new Date(endStr);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || s > e) return null;
  let workdays = 0;
  let weekends = 0;
  const cur = new Date(s.getTime());
  while (cur <= e) {
    const day = cur.getUTCDay();
    if (day === 0 || day === 6) weekends += 1;
    else workdays += 1;
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return { workdays, weekends };
}

export function formatInTimeZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);
}

export function parseUnixTimestamp(raw: string): Date | null {
  const num = Number(raw.trim());
  if (!Number.isFinite(num)) return null;
  const ms = Math.abs(num) > 1e12 ? num : num * 1000;
  const d = new Date(ms);
  return Number.isNaN(d.getTime()) ? null : d;
}
