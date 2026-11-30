import { describe, expect, it } from 'vitest';
import {
  convertLinearUnit,
  convertTemperature,
  DATA_UNITS,
  LENGTH_UNITS,
  WEIGHT_UNITS
} from './unitUtils';

describe('unitUtils', () => {
  it('converts length, weight, and data storage', () => {
    expect(convertLinearUnit(1, 'km', 'm', LENGTH_UNITS)).toBe(1000);
    expect(convertLinearUnit(1, 'kg', 'g', WEIGHT_UNITS)).toBe(1000);
    expect(convertLinearUnit(1, 'gb', 'mb', DATA_UNITS)).toBe(1024);
  });

  it('converts temperature accurately', () => {
    expect(convertTemperature(100, 'C', 'F')).toBe(212);
    expect(convertTemperature(32, 'F', 'C')).toBe(0);
    expect(convertTemperature(0, 'C', 'K')).toBe(273.15);
  });
});
