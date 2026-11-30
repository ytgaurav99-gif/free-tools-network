import { describe, expect, it } from 'vitest';
import { formatBytes, parsePageSelection } from './pdfProcessor';

describe('pdfProcessor utilities', () => {
  it('parses single pages and ranges safely', () => {
    expect(parsePageSelection('1, 3-5, 2', 6)).toEqual([0, 1, 2, 3, 4]);
    expect(parsePageSelection('10-12', 5)).toEqual([]);
    expect(parsePageSelection('', 5)).toEqual([]);
  });

  it('formats byte sizes', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(2048)).toBe('2.00 KB');
  });
});
