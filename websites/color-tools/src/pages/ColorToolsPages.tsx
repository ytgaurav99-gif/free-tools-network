import React, { useState } from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { COLOR_TOOLS } from '../data/tools';
import {
  contrastRatio,
  generateAnalogousPalette,
  hexToRgb,
  rgbToHex,
  rgbToHsl
} from '../utils/colorUtils';

type NavProps = { onNavigate: (path: string) => void };
const related = (slugs: string[]) => COLOR_TOOLS.filter((t) => slugs.includes(t.slug));

export const HexToRgbPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [hex, setHex] = useState('#DB2777');
  const rgb = hexToRgb(hex);
  return (
    <ToolPageLayout
      seo={{ title: `HEX to RGB Converter | ${SITE_CONFIG.siteName}`, description: 'Convert HEX color codes to RGB values instantly.', siteUrl: SITE_CONFIG.siteUrl, path: '/hex-to-rgb', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="HEX to RGB Converter"
      intro="Convert any 3-digit or 6-digit hexadecimal color into CSS rgb() values."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'HEX to RGB', path: '/hex-to-rgb' }]}
      howToUse={['Enter a HEX color code (e.g. #DB2777).', 'Copy the RGB output immediately.']}
      examples={[{ title: 'Brand Pink', input: '#DB2777', output: 'rgb(219, 39, 119)' }]}
      faqs={[{ question: 'Are 3-digit HEX codes supported?', answer: 'Yes, shorthand like #F0A expands automatically to #FF00AA.' }]}
      relatedTools={related(['rgb-to-hex', 'hsl-converter', 'color-picker'])}
      onNavigate={onNavigate}
    >
      <div className="flex flex-wrap items-center gap-4">
        <input type="text" value={hex} onChange={(e) => setHex(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 font-mono text-sm" />
        {rgb && <div className="h-10 w-10 rounded-lg border" style={{ backgroundColor: `rgb(${rgb.r},${rgb.g},${rgb.b})` }} />}
      </div>
      <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4 font-mono text-sm">
        {rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : 'Enter a valid 3 or 6 digit HEX code.'}
      </div>
    </ToolPageLayout>
  );
};

export const RgbToHexPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [r, setR] = useState(219);
  const [g, setG] = useState(39);
  const [b, setB] = useState(119);
  const hex = rgbToHex(r, g, b);
  return (
    <ToolPageLayout
      seo={{ title: `RGB to HEX Converter | ${SITE_CONFIG.siteName}`, description: 'Convert RGB (0-255) color values to HEX codes.', siteUrl: SITE_CONFIG.siteUrl, path: '/rgb-to-hex', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="RGB to HEX Converter"
      intro="Turn Red, Green, and Blue channel values (0–255) into a clean HEX code."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'RGB to HEX', path: '/rgb-to-hex' }]}
      howToUse={['Enter R, G, and B values between 0 and 255.', 'Copy the generated HEX color.']}
      examples={[{ title: 'Pure Blue', input: 'R: 0, G: 0, B: 255', output: '#0000FF' }]}
      faqs={[{ question: 'What happens if I enter values above 255?', answer: 'Values are safely clamped between 0 and 255.' }]}
      relatedTools={related(['hex-to-rgb', 'hsl-converter', 'contrast-checker'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Red (0–255)</label><input type="number" min={0} max={255} value={r} onChange={(e) => setR(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Green (0–255)</label><input type="number" min={0} max={255} value={g} onChange={(e) => setG(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Blue (0–255)</label><input type="number" min={0} max={255} value={b} onChange={(e) => setB(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      <div className="mt-4 flex items-center gap-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4">
        <div className="h-10 w-10 rounded-lg border" style={{ backgroundColor: hex }} />
        <span className="font-mono text-lg font-bold text-[var(--ftn-accent)]">{hex}</span>
      </div>
    </ToolPageLayout>
  );
};

export const HslConverterPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [hex, setHex] = useState('#2563EB');
  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;
  return (
    <ToolPageLayout
      seo={{ title: `HSL Color Converter | ${SITE_CONFIG.siteName}`, description: 'Convert HEX colors to CSS HSL (Hue, Saturation, Lightness).', siteUrl: SITE_CONFIG.siteUrl, path: '/hsl-converter', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="HSL Color Converter"
      intro="Convert HEX colors into intuitive Hue, Saturation, and Lightness (HSL) CSS values."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'HSL Converter', path: '/hsl-converter' }]}
      howToUse={['Enter a HEX color.', 'Copy the hsl() CSS value.']}
      examples={[{ title: 'Royal Blue', input: '#2563EB', output: 'hsl(221, 83%, 53%)' }]}
      faqs={[{ question: 'Why use HSL in CSS?', answer: 'HSL makes it easy to adjust lightness or saturation while keeping the same hue.' }]}
      relatedTools={related(['hex-to-rgb', 'palette-generator', 'color-picker'])}
      onNavigate={onNavigate}
    >
      <input type="text" value={hex} onChange={(e) => setHex(e.target.value)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 font-mono text-sm" />
      <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4 font-mono text-sm">
        {hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : 'Invalid HEX color'}
      </div>
    </ToolPageLayout>
  );
};

export const ColorPickerPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [hex, setHex] = useState('#DB2777');
  const rgb = hexToRgb(hex) || { r: 219, g: 39, b: 119 };
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  return (
    <ToolPageLayout
      seo={{ title: `Online Color Picker (HEX, RGB, HSL) | ${SITE_CONFIG.siteName}`, description: 'Pick any color visually and copy HEX, RGB, and HSL CSS values.', siteUrl: SITE_CONFIG.siteUrl, path: '/color-picker', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Color Picker"
      intro="Choose a color visually and inspect its HEX, RGB, and HSL codes side-by-side."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Color Picker', path: '/color-picker' }]}
      howToUse={['Click the color swatch to pick any color.', 'Copy HEX, RGB, or HSL codes.']}
      examples={[{ title: 'UI Accent', input: 'Visual picker', output: '#DB2777 / rgb(219, 39, 119) / hsl(333, 71%, 51%)' }]}
      faqs={[{ question: 'Does it work on mobile?', answer: 'Yes, it uses the native browser color input.' }]}
      relatedTools={related(['palette-generator', 'gradient-generator', 'contrast-checker'])}
      onNavigate={onNavigate}
    >
      <div className="flex flex-wrap items-center gap-5">
        <input type="color" value={hex} onChange={(e) => setHex(e.target.value.toUpperCase())} className="h-20 w-24 cursor-pointer rounded-xl border border-[var(--ftn-border)]" />
        <div className="space-y-1 font-mono text-sm">
          <div><strong>HEX:</strong> {hex}</div>
          <div><strong>RGB:</strong> rgb({rgb.r}, {rgb.g}, {rgb.b})</div>
          <div><strong>HSL:</strong> hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</div>
        </div>
      </div>
    </ToolPageLayout>
  );
};

export const PaletteGeneratorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [base, setBase] = useState('#DB2777');
  const swatches = generateAnalogousPalette(base);
  return (
    <ToolPageLayout
      seo={{ title: `Color Palette Generator | ${SITE_CONFIG.siteName}`, description: 'Generate harmonious 5-color palettes from any base color.', siteUrl: SITE_CONFIG.siteUrl, path: '/palette-generator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Color Palette Generator"
      intro="Generate an analogous 5-swatch color palette from any base brand color."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Palette Generator', path: '/palette-generator' }]}
      howToUse={['Pick a base color.', 'View 5 harmonious swatches with copyable HSL values.']}
      examples={[{ title: 'Brand Harmony', input: '#DB2777', output: '5-step analogous HSL palette' }]}
      faqs={[{ question: 'What is an analogous palette?', answer: 'Colors adjacent on the 360° color wheel (±15° and ±30°), creating natural visual harmony.' }]}
      relatedTools={related(['gradient-generator', 'color-picker', 'contrast-checker'])}
      onNavigate={onNavigate}
    >
      <div className="flex items-center gap-3">
        <label className="text-sm font-semibold">Base Color:</label>
        <input type="color" value={base} onChange={(e) => setBase(e.target.value)} className="h-10 w-16 cursor-pointer rounded border" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {swatches.map((color, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-[var(--ftn-border)]">
            <div className="h-20" style={{ backgroundColor: color }} />
            <div className="bg-[var(--ftn-surface-alt)] p-2 text-center font-mono text-[11px]">{color}</div>
          </div>
        ))}
      </div>
    </ToolPageLayout>
  );
};

export const GradientGeneratorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [c1, setC1] = useState('#DB2777');
  const [c2, setC2] = useState('#4F46E5');
  const [angle, setAngle] = useState(135);
  const css = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
  return (
    <ToolPageLayout
      seo={{ title: `CSS Gradient Generator | ${SITE_CONFIG.siteName}`, description: 'Create linear CSS gradients with live preview and copyable CSS code.', siteUrl: SITE_CONFIG.siteUrl, path: '/gradient-generator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="CSS Gradient Generator"
      intro="Design smooth linear gradients with custom colors and angle, ready to paste into CSS."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Gradient Generator', path: '/gradient-generator' }]}
      howToUse={['Pick start and end colors.', 'Adjust the gradient angle.', 'Copy the generated CSS background rule.']}
      examples={[{ title: 'Hero Gradient', input: '135deg, #DB2777 → #4F46E5', output: 'linear-gradient(135deg, #DB2777, #4F46E5)' }]}
      faqs={[{ question: 'Is linear-gradient supported everywhere?', answer: 'Yes, all modern browsers support standard CSS linear-gradient syntax.' }]}
      relatedTools={related(['palette-generator', 'color-picker', 'contrast-checker'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="flex items-center gap-2 text-sm">Start <input type="color" value={c1} onChange={(e) => setC1(e.target.value)} className="h-9 w-12 rounded" /></label>
        <label className="flex items-center gap-2 text-sm">End <input type="color" value={c2} onChange={(e) => setC2(e.target.value)} className="h-9 w-12 rounded" /></label>
        <div><label className="block text-xs text-[var(--ftn-muted)]">Angle: {angle}°</label><input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-[var(--ftn-accent)]" /></div>
      </div>
      <div className="mt-4 h-36 rounded-xl border border-[var(--ftn-border)]" style={{ background: css }} />
      <pre className="mt-3 overflow-x-auto rounded-lg bg-[var(--ftn-surface-alt)] p-3 font-mono text-xs">background: {css};</pre>
    </ToolPageLayout>
  );
};

export const ContrastCheckerPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [fg, setFg] = useState('#0F172A');
  const [bg, setBg] = useState('#FFFFFF');
  const ratio = contrastRatio(fg, bg);
  return (
    <ToolPageLayout
      seo={{ title: `WCAG Contrast Checker | ${SITE_CONFIG.siteName}`, description: 'Verify foreground and background color contrast ratios for WCAG AA and AAA.', siteUrl: SITE_CONFIG.siteUrl, path: '/contrast-checker', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="WCAG Contrast Checker"
      intro="Test text and background color contrast ratios against WCAG 2.1 AA and AAA accessibility standards."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Contrast Checker', path: '/contrast-checker' }]}
      howToUse={['Choose Foreground (text) and Background colors.', 'Check WCAG AA (4.5:1) and AAA (7.0:1) pass/fail status.']}
      examples={[{ title: 'High Contrast Text', input: '#0F172A on #FFFFFF', output: '17.85:1 (AA Pass, AAA Pass)' }]}
      faqs={[{ question: 'What ratio does WCAG AA require?', answer: 'At least 4.5:1 for normal text and 3.0:1 for large text.' }]}
      relatedTools={related(['color-picker', 'palette-generator', 'hex-to-rgb'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex items-center gap-3 text-sm font-semibold">Text Color <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-9 w-12 rounded" /></label>
        <label className="flex items-center gap-3 text-sm font-semibold">Background <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-9 w-12 rounded" /></label>
      </div>
      <div className="mt-4 rounded-xl border p-6 text-center" style={{ color: fg, backgroundColor: bg }}>
        <p className="text-lg font-bold">Sample Readable Text Preview</p>
        <p className="text-sm">Accessibility ensures everyone can read your interface clearly.</p>
      </div>
      {ratio !== null && (
        <div className="mt-4 grid gap-3 rounded-xl bg-[var(--ftn-surface-alt)] p-4 text-sm sm:grid-cols-3">
          <div><span className="text-xs text-[var(--ftn-muted)]">Contrast Ratio</span><div className="text-xl font-bold text-[var(--ftn-accent)]">{ratio.toFixed(2)}:1</div></div>
          <div><span className="text-xs text-[var(--ftn-muted)]">WCAG AA (≥ 4.5:1)</span><div className="font-bold">{ratio >= 4.5 ? 'PASS ✓' : 'FAIL ✕'}</div></div>
          <div><span className="text-xs text-[var(--ftn-muted)]">WCAG AAA (≥ 7.0:1)</span><div className="font-bold">{ratio >= 7.0 ? 'PASS ✓' : 'FAIL ✕'}</div></div>
        </div>
      )}
    </ToolPageLayout>
  );
};
