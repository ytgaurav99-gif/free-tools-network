import type { Config } from 'tailwindcss';
import { ftnTailwindPreset } from '../../shared/design-system/src/tailwind-preset';

export default {
  presets: [ftnTailwindPreset as Config],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    '../../shared/common-components/src/**/*.{ts,tsx}'
  ]
} satisfies Config;
