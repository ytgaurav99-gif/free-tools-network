export const ftnTailwindPreset = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ftn: {
          bg: 'var(--ftn-bg)',
          surface: 'var(--ftn-surface)',
          surfaceAlt: 'var(--ftn-surface-alt)',
          text: 'var(--ftn-text)',
          muted: 'var(--ftn-muted)',
          border: 'var(--ftn-border)',
          accent: 'var(--ftn-accent)',
          accentHover: 'var(--ftn-accent-hover)',
          accentSoft: 'var(--ftn-accent-soft)'
        }
      },
      borderRadius: {
        ftn: 'var(--ftn-radius)'
      },
      boxShadow: {
        ftn: 'var(--ftn-shadow)'
      }
    }
  }
};
