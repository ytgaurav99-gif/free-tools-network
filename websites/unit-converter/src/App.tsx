import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { UNIT_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import {
  AreaConverterPage,
  DataStorageConverterPage,
  LengthConverterPage,
  SpeedConverterPage,
  TemperatureConverterPage,
  VolumeConverterPage,
  WeightConverterPage
} from './pages/UnitConverterPages';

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
      case '/length-converter': return <LengthConverterPage onNavigate={navigate} />;
      case '/weight-converter': return <WeightConverterPage onNavigate={navigate} />;
      case '/temperature-converter': return <TemperatureConverterPage onNavigate={navigate} />;
      case '/speed-converter': return <SpeedConverterPage onNavigate={navigate} />;
      case '/area-converter': return <AreaConverterPage onNavigate={navigate} />;
      case '/volume-converter': return <VolumeConverterPage onNavigate={navigate} />;
      case '/data-storage-converter': return <DataStorageConverterPage onNavigate={navigate} />;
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
            logo={<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ftn-accent)] text-sm font-bold text-white">M</span>}
            navItems={[
              { label: 'Length', path: '/length-converter' },
              { label: 'Weight', path: '/weight-converter' },
              { label: 'Temperature', path: '/temperature-converter' },
              { label: 'Data', path: '/data-storage-converter' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={UNIT_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
