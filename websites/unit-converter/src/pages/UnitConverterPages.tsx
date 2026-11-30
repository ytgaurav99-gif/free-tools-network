import React, { useState } from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { UNIT_TOOLS } from '../data/tools';
import {
  AREA_UNITS,
  convertLinearUnit,
  convertTemperature,
  DATA_UNITS,
  LENGTH_UNITS,
  SPEED_UNITS,
  VOLUME_UNITS,
  WEIGHT_UNITS,
  type TempUnit,
  type UnitTable
} from '../utils/unitUtils';

type NavProps = { onNavigate: (path: string) => void };
const related = (slugs: string[]) => UNIT_TOOLS.filter((t) => slugs.includes(t.slug));

const LinearConverterWidget: React.FC<{ table: UnitTable; defaultFrom: string; defaultTo: string }> = ({
  table,
  defaultFrom,
  defaultTo
}) => {
  const keys = Object.keys(table);
  const [val, setVal] = useState(1);
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const result = convertLinearUnit(val, from, to, table);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Value</label>
          <input type="number" value={val} onChange={(e) => setVal(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--ftn-muted)]">From</label>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm">
            {keys.map((k) => <option key={k} value={k}>{table[k].label}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--ftn-muted)]">To</label>
          <select value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm">
            {keys.map((k) => <option key={k} value={k}>{table[k].label}</option>)}
          </select>
        </div>
      </div>
      <div className="rounded-xl bg-[var(--ftn-surface-alt)] p-4">
        <span className="text-xs text-[var(--ftn-muted)]">Converted Result:</span>
        <div className="text-2xl font-bold text-[var(--ftn-accent)]">
          {Number(result.toPrecision(8)).toLocaleString(undefined, { maximumFractionDigits: 6 })} {to}
        </div>
      </div>
    </div>
  );
};

function makeLinearPage(cfg: {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  example: { title: string; input: string; output: string };
  table: UnitTable;
  defaultFrom: string;
  defaultTo: string;
  rel: string[];
}): React.FC<NavProps> {
  return ({ onNavigate }) => (
    <ToolPageLayout
      seo={{ title: `${cfg.title} | ${SITE_CONFIG.siteName}`, description: cfg.description, siteUrl: SITE_CONFIG.siteUrl, path: cfg.path, siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading={cfg.heading}
      intro={cfg.intro}
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: cfg.heading, path: cfg.path }]}
      howToUse={['Enter a numeric value.', 'Select source and target units.', 'Read the exact converted value instantly.']}
      examples={[cfg.example]}
      faqs={[{ question: 'Are conversions exact?', answer: 'Yes, standard international conversion factors are used.' }]}
      relatedTools={related(cfg.rel)}
      onNavigate={onNavigate}
    >
      <LinearConverterWidget table={cfg.table} defaultFrom={cfg.defaultFrom} defaultTo={cfg.defaultTo} />
    </ToolPageLayout>
  );
}

export const LengthConverterPage = makeLinearPage({
  path: '/length-converter', title: 'Length Converter Online', description: 'Convert meters, kilometers, miles, feet, inches, and centimeters.',
  heading: 'Length Converter', intro: 'Convert metric and imperial distance measurements instantaneously.',
  example: { title: 'Kilometers to Miles', input: '5 km', output: '3.106856 mi' },
  table: LENGTH_UNITS, defaultFrom: 'km', defaultTo: 'mi', rel: ['weight-converter', 'speed-converter', 'area-converter']
});

export const WeightConverterPage = makeLinearPage({
  path: '/weight-converter', title: 'Weight Converter Online', description: 'Convert kilograms, grams, pounds, ounces, and metric tons.',
  heading: 'Weight Converter', intro: 'Switch smoothly between kilograms, grams, pounds, and ounces.',
  example: { title: 'Kilograms to Pounds', input: '10 kg', output: '22.046226 lb' },
  table: WEIGHT_UNITS, defaultFrom: 'kg', defaultTo: 'lb', rel: ['length-converter', 'volume-converter', 'temperature-converter']
});

export const SpeedConverterPage = makeLinearPage({
  path: '/speed-converter', title: 'Speed Converter Online', description: 'Convert km/h, mph, m/s, and knots.',
  heading: 'Speed Converter', intro: 'Convert vehicle, wind, and physics speeds across km/h, mph, m/s, and knots.',
  example: { title: 'Highway Speed', input: '100 km/h', output: '62.137119 mph' },
  table: SPEED_UNITS, defaultFrom: 'kmh', defaultTo: 'mph', rel: ['length-converter', 'temperature-converter', 'data-storage-converter']
});

export const AreaConverterPage = makeLinearPage({
  path: '/area-converter', title: 'Area Converter Online', description: 'Convert square meters, square feet, acres, and hectares.',
  heading: 'Area Converter', intro: 'Convert land and floor area units including sq ft, sq m, acres, and hectares.',
  example: { title: 'Acres to Sq Feet', input: '1 acre', output: '43,560 sqft' },
  table: AREA_UNITS, defaultFrom: 'acre', defaultTo: 'sqft', rel: ['length-converter', 'volume-converter', 'weight-converter']
});

export const VolumeConverterPage = makeLinearPage({
  path: '/volume-converter', title: 'Volume Converter Online', description: 'Convert liters, milliliters, gallons, cups, and cubic meters.',
  heading: 'Volume Converter', intro: 'Convert liquid and dry volume measurements for cooking, lab work, and shipping.',
  example: { title: 'Gallons to Liters', input: '5 gal', output: '18.927059 L' },
  table: VOLUME_UNITS, defaultFrom: 'gal', defaultTo: 'l', rel: ['weight-converter', 'area-converter', 'temperature-converter']
});

export const DataStorageConverterPage = makeLinearPage({
  path: '/data-storage-converter', title: 'Data Storage Converter Online', description: 'Convert Bytes, KB, MB, GB, TB, and PB.',
  heading: 'Data Storage Converter', intro: 'Convert digital storage sizes across Bytes, KB, MB, GB, TB, and PB (binary 1024 base).',
  example: { title: 'Gigabytes to Megabytes', input: '4 GB', output: '4,096 MB' },
  table: DATA_UNITS, defaultFrom: 'gb', defaultTo: 'mb', rel: ['speed-converter', 'length-converter', 'weight-converter']
});

export const TemperatureConverterPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [val, setVal] = useState(25);
  const [from, setFrom] = useState<TempUnit>('C');
  const [to, setTo] = useState<TempUnit>('F');
  const result = convertTemperature(val, from, to);

  return (
    <ToolPageLayout
      seo={{ title: `Temperature Converter (°C, °F, K) | ${SITE_CONFIG.siteName}`, description: 'Convert Celsius, Fahrenheit, and Kelvin temperatures instantaneously.', siteUrl: SITE_CONFIG.siteUrl, path: '/temperature-converter', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Temperature Converter"
      intro="Convert temperatures accurately between Celsius (°C), Fahrenheit (°F), and Kelvin (K)."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Temperature Converter', path: '/temperature-converter' }]}
      howToUse={['Enter temperature value.', 'Pick source and target scales (°C, °F, K).']}
      examples={[{ title: 'Boiling Point', input: '100 °C', output: '212 °F (373.15 K)' }]}
      faqs={[{ question: 'What is absolute zero?', answer: '0 K equals -273.15 °C or -459.67 °F.' }]}
      relatedTools={related(['speed-converter', 'weight-converter', 'volume-converter'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <input type="number" value={val} onChange={(e) => setVal(Number(e.target.value))} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <select value={from} onChange={(e) => setFrom(e.target.value as TempUnit)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm">
          <option value="C">Celsius (°C)</option>
          <option value="F">Fahrenheit (°F)</option>
          <option value="K">Kelvin (K)</option>
        </select>
        <select value={to} onChange={(e) => setTo(e.target.value as TempUnit)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm">
          <option value="C">Celsius (°C)</option>
          <option value="F">Fahrenheit (°F)</option>
          <option value="K">Kelvin (K)</option>
        </select>
      </div>
      <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4">
        <div className="text-2xl font-bold text-[var(--ftn-accent)]">{result.toFixed(2)} °{to === 'K' ? '' : ''}{to}</div>
      </div>
    </ToolPageLayout>
  );
};
