import { describe, expect, it } from 'vitest';
import { contrastRatio, hexToRgb, rgbToHex, rgbToHsl } from './colorUtils';

describe('colorUtils', () => {
  it('converts HEX <-> RGB <-> HSL', () => {
    expect(hexToRgb('#FF0000')).toEqual({ r: 255, g: 0, b: 0 });
    expect(rgbToHex(255, 0, 0)).toBe('#FF0000');
    expect(rgbToHsl(255, 0, 0)).toEqual({ h: 0, s: 100, l: 50 });
  });

  it('computes WCAG contrast ratio', () => {
    const ratio = contrastRatio('#000000', '#FFFFFF');
    expect(ratio).toBeCloseTo(21, 1);
  });
});
