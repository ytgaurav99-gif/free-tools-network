import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { COLOR_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import {
  ColorPickerPage,
  ContrastCheckerPage,
  GradientGeneratorPage,
  HexToRgbPage,
  HslConverterPage,
  PaletteGeneratorPage,
  RgbToHexPage
} from './pages/ColorToolsPages';

export const App: React.FC = () => {
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (next: string) => {
    if (next !== path) {
      window.history.pushState({}, '', next);
      setPath(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (path) {
      case '/hex-to-rgb': return <HexToRgbPage onNavigate={navigate} />;
      case '/rgb-to-hex': return <RgbToHexPage onNavigate={navigate} />;
      case '/hsl-converter': return <HslConverterPage onNavigate={navigate} />;
      case '/color-picker': return <ColorPickerPage onNavigate={navigate} />;
      case '/palette-generator': return <PaletteGeneratorPage onNavigate={navigate} />;
      case '/gradient-generator': return <GradientGeneratorPage onNavigate={navigate} />;
      case '/contrast-checker': return <ContrastCheckerPage onNavigate={navigate} />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <ThemeProvider>
      <SafeErrorBoundary>
        <div className="flex min-h-screen flex-col">
          <SiteHeader
            siteName={SITE_CONFIG.siteName}
            tagline={SITE_CONFIG.tagline}
            logo={<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ftn-accent)] text-sm font-bold text-white">C</span>}
            navItems={[
              { label: 'Picker', path: '/color-picker' },
              { label: 'HEX → RGB', path: '/hex-to-rgb' },
              { label: 'Palettes', path: '/palette-generator' },
              { label: 'Gradients', path: '/gradient-generator' },
              { label: 'Contrast', path: '/contrast-checker' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={COLOR_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
