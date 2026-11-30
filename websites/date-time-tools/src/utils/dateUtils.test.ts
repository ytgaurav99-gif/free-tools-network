import { describe, expect, it } from 'vitest';
import { countWorkingDays, daysBetween, parseUnixTimestamp } from './dateUtils';

describe('dateUtils', () => {
  it('computes days between dates', () => {
    expect(daysBetween('2026-01-01', '2026-01-11')).toBe(10);
  });

  it('counts Mon-Fri working days', () => {
    // 2026-01-05 (Mon) to 2026-01-11 (Sun) = 5 workdays, 2 weekend days
    expect(countWorkingDays('2026-01-05', '2026-01-11')).toEqual({ workdays: 5, weekends: 2 });
  });

  it('parses Unix seconds and milliseconds', () => {
    const d = parseUnixTimestamp('1700000000');
    expect(d?.toISOString()).toBe('2023-11-14T22:13:20.000Z');
  });
});
