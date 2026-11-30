export type UnitTable = Record<string, { label: string; toBase: number }>;

export const LENGTH_UNITS: UnitTable = {
  m: { label: 'Meters (m)', toBase: 1 },
  km: { label: 'Kilometers (km)', toBase: 1000 },
  cm: { label: 'Centimeters (cm)', toBase: 0.01 },
  mm: { label: 'Millimeters (mm)', toBase: 0.001 },
  mi: { label: 'Miles (mi)', toBase: 1609.344 },
  ft: { label: 'Feet (ft)', toBase: 0.3048 },
  in: { label: 'Inches (in)', toBase: 0.0254 }
};

export const WEIGHT_UNITS: UnitTable = {
  kg: { label: 'Kilograms (kg)', toBase: 1 },
  g: { label: 'Grams (g)', toBase: 0.001 },
  mg: { label: 'Milligrams (mg)', toBase: 0.000001 },
  lb: { label: 'Pounds (lb)', toBase: 0.45359237 },
  oz: { label: 'Ounces (oz)', toBase: 0.028349523125 },
  t: { label: 'Metric Tons (t)', toBase: 1000 }
};

export const SPEED_UNITS: UnitTable = {
  mps: { label: 'Meters/sec (m/s)', toBase: 1 },
  kmh: { label: 'Kilometers/hr (km/h)', toBase: 1 / 3.6 },
  mph: { label: 'Miles/hr (mph)', toBase: 0.44704 },
  kn: { label: 'Knots (kn)', toBase: 0.514444 }
};

export const AREA_UNITS: UnitTable = {
  sqm: { label: 'Square Meters (m²)', toBase: 1 },
  sqkm: { label: 'Square Kilometers (km²)', toBase: 1_000_000 },
  sqft: { label: 'Square Feet (ft²)', toBase: 0.09290304 },
  acre: { label: 'Acres', toBase: 4046.8564224 },
  ha: { label: 'Hectares (ha)', toBase: 10_000 }
};

export const VOLUME_UNITS: UnitTable = {
  l: { label: 'Liters (L)', toBase: 1 },
  ml: { label: 'Milliliters (mL)', toBase: 0.001 },
  m3: { label: 'Cubic Meters (m³)', toBase: 1000 },
  gal: { label: 'US Gallons (gal)', toBase: 3.785411784 },
  cup: { label: 'US Cups', toBase: 0.2365882365 }
};

export const DATA_UNITS: UnitTable = {
  b: { label: 'Bytes (B)', toBase: 1 },
  kb: { label: 'Kilobytes (KB)', toBase: 1024 },
  mb: { label: 'Megabytes (MB)', toBase: 1024 ** 2 },
  gb: { label: 'Gigabytes (GB)', toBase: 1024 ** 3 },
  tb: { label: 'Terabytes (TB)', toBase: 1024 ** 4 },
  pb: { label: 'Petabytes (PB)', toBase: 1024 ** 5 }
};

export function convertLinearUnit(value: number, from: string, to: string, table: UnitTable): number {
  const src = table[from];
  const dst = table[to];
  if (!src || !dst || !Number.isFinite(value)) return 0;
  return (value * src.toBase) / dst.toBase;
}

export type TempUnit = 'C' | 'F' | 'K';

export function convertTemperature(value: number, from: TempUnit, to: TempUnit): number {
  if (!Number.isFinite(value)) return 0;
  let c = value;
  if (from === 'F') c = ((value - 32) * 5) / 9;
  else if (from === 'K') c = value - 273.15;

  if (to === 'C') return c;
  if (to === 'F') return (c * 9) / 5 + 32;
  return c + 273.15;
}
