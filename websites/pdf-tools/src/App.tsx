import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { PDF_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import {
  CompressPdfPage,
  ExtractPdfPagesPage,
  ImagesToPdfPage,
  MergePdfPage,
  PdfInfoPage,
  ReorderPdfPagesPage,
  RotatePdfPage,
  SplitPdfPage
} from './pages/PdfToolsPages';

export const App: React.FC = () => {
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath: string) => {
    if (nextPath !== path) {
      window.history.pushState({}, '', nextPath);
      setPath(nextPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (path) {
      case '/merge-pdf': return <MergePdfPage onNavigate={navigate} />;
      case '/split-pdf': return <SplitPdfPage onNavigate={navigate} />;
      case '/compress-pdf': return <CompressPdfPage onNavigate={navigate} />;
      case '/rotate-pdf': return <RotatePdfPage onNavigate={navigate} />;
      case '/images-to-pdf': return <ImagesToPdfPage onNavigate={navigate} />;
      case '/extract-pdf-pages': return <ExtractPdfPagesPage onNavigate={navigate} />;
      case '/reorder-pdf-pages': return <ReorderPdfPagesPage onNavigate={navigate} />;
      case '/pdf-info': return <PdfInfoPage onNavigate={navigate} />;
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
            logo={<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ftn-accent)] text-sm font-bold text-white">D</span>}
            navItems={[
              { label: 'Merge', path: '/merge-pdf' },
              { label: 'Split', path: '/split-pdf' },
              { label: 'Compress', path: '/compress-pdf' },
              { label: 'Rotate', path: '/rotate-pdf' },
              { label: 'Images to PDF', path: '/images-to-pdf' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={PDF_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
