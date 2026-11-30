import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { TEXT_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import {
  CaseConverterPage,
  CharacterCounterPage,
  RemoveDuplicateLinesPage,
  RemoveExtraSpacesPage,
  SlugGeneratorPage,
  TextDiffPage,
  TextReverserPage,
  TextSorterPage,
  WordCounterPage
} from './pages/TextToolsPages';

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
      case '/word-counter': return <WordCounterPage onNavigate={navigate} />;
      case '/character-counter': return <CharacterCounterPage onNavigate={navigate} />;
      case '/case-converter': return <CaseConverterPage onNavigate={navigate} />;
      case '/remove-duplicate-lines': return <RemoveDuplicateLinesPage onNavigate={navigate} />;
      case '/remove-extra-spaces': return <RemoveExtraSpacesPage onNavigate={navigate} />;
      case '/text-sorter': return <TextSorterPage onNavigate={navigate} />;
      case '/text-reverser': return <TextReverserPage onNavigate={navigate} />;
      case '/slug-generator': return <SlugGeneratorPage onNavigate={navigate} />;
      case '/text-diff': return <TextDiffPage onNavigate={navigate} />;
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
            logo={<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ftn-accent)] text-sm font-bold text-white">L</span>}
            navItems={[
              { label: 'Word Count', path: '/word-counter' },
              { label: 'Case', path: '/case-converter' },
              { label: 'Slug', path: '/slug-generator' },
              { label: 'Diff', path: '/text-diff' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={TEXT_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
