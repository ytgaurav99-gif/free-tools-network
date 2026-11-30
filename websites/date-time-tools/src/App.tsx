import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { DATE_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import {
  CountdownPage,
  DateDifferencePage,
  DaysBetweenDatesPage,
  TimezoneConverterPage,
  UnixTimestampPage,
  WorkingDaysPage
} from './pages/DateToolsPages';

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
      case '/date-difference': return <DateDifferencePage onNavigate={navigate} />;
      case '/days-between-dates': return <DaysBetweenDatesPage onNavigate={navigate} />;
      case '/working-days': return <WorkingDaysPage onNavigate={navigate} />;
      case '/timezone-converter': return <TimezoneConverterPage onNavigate={navigate} />;
      case '/unix-timestamp': return <UnixTimestampPage onNavigate={navigate} />;
      case '/countdown': return <CountdownPage onNavigate={navigate} />;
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
              { label: 'Date Diff', path: '/date-difference' },
              { label: 'Workdays', path: '/working-days' },
              { label: 'Time Zones', path: '/timezone-converter' },
              { label: 'Unix Epoch', path: '/unix-timestamp' },
              { label: 'Countdown', path: '/countdown' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={DATE_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
