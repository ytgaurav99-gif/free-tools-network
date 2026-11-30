export interface ColorToolDef {
  slug: string; path: string; title: string; shortTitle: string; description: string; badge: string; icon: string;
}

export const COLOR_TOOLS: ColorToolDef[] = [
  { slug: 'hex-to-rgb', path: '/hex-to-rgb', title: 'HEX to RGB Converter', shortTitle: 'HEX → RGB', description: 'Convert 3-digit or 6-digit HEX color codes into RGB values.', badge: 'Converter', icon: '🎨' },
  { slug: 'rgb-to-hex', path: '/rgb-to-hex', title: 'RGB to HEX Converter', shortTitle: 'RGB → HEX', description: 'Turn R, G, B channel values (0–255) into clean HEX codes.', badge: 'Converter', icon: '🔢' },
  { slug: 'hsl-converter', path: '/hsl-converter', title: 'HSL Color Converter', shortTitle: 'HSL', description: 'Convert between HEX/RGB and Hue, Saturation, Lightness (HSL).', badge: 'CSS', icon: '🌈' },
  { slug: 'color-picker', path: '/color-picker', title: 'Color Picker', shortTitle: 'Picker', description: 'Pick any color visually and copy HEX, RGB, and HSL codes.', badge: 'Popular', icon: '🖌️' },
  { slug: 'palette-generator', path: '/palette-generator', title: 'Color Palette Generator', shortTitle: 'Palettes', description: 'Generate harmonious 5-color palettes from a base hue.', badge: 'Design', icon: '🎭' },
  { slug: 'gradient-generator', path: '/gradient-generator', title: 'CSS Gradient Generator', shortTitle: 'Gradients', description: 'Build linear CSS gradients with angle control and live preview.', badge: 'CSS', icon: '✨' },
  { slug: 'contrast-checker', path: '/contrast-checker', title: 'WCAG Contrast Checker', shortTitle: 'Contrast', description: 'Check foreground/background contrast ratios for WCAG AA and AAA.', badge: 'A11y', icon: '👁️' }
];
