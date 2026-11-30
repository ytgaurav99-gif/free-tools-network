export interface UnitToolDef {
  slug: string; path: string; title: string; shortTitle: string; description: string; badge: string; icon: string;
}

export const UNIT_TOOLS: UnitToolDef[] = [
  { slug: 'length-converter', path: '/length-converter', title: 'Length Converter', shortTitle: 'Length', description: 'Convert meters, kilometers, miles, feet, inches, and centimeters.', badge: 'Popular', icon: '📏' },
  { slug: 'weight-converter', path: '/weight-converter', title: 'Weight Converter', shortTitle: 'Weight', description: 'Convert kilograms, grams, pounds, ounces, and metric tons.', badge: 'Everyday', icon: '⚖️' },
  { slug: 'temperature-converter', path: '/temperature-converter', title: 'Temperature Converter', shortTitle: 'Temperature', description: 'Convert Celsius, Fahrenheit, and Kelvin instantaneously.', badge: 'Science', icon: '🌡️' },
  { slug: 'speed-converter', path: '/speed-converter', title: 'Speed Converter', shortTitle: 'Speed', description: 'Convert km/h, mph, m/s, and knots.', badge: 'Physics', icon: '💨' },
  { slug: 'area-converter', path: '/area-converter', title: 'Area Converter', shortTitle: 'Area', description: 'Convert sq meters, sq feet, acres, hectares, and sq kilometers.', badge: 'Real Estate', icon: '🗺️' },
  { slug: 'volume-converter', path: '/volume-converter', title: 'Volume Converter', shortTitle: 'Volume', description: 'Convert liters, milliliters, gallons, cups, and cubic meters.', badge: 'Kitchen', icon: '🧪' },
  { slug: 'data-storage-converter', path: '/data-storage-converter', title: 'Data Storage Converter', shortTitle: 'Data', description: 'Convert Bytes, KB, MB, GB, TB, and PB (binary 1024 base).', badge: 'Tech', icon: '💾' }
];
