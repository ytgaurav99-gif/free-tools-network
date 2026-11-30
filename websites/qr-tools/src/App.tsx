import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { QR_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import {
  BarcodeGeneratorPage,
  ContactQrPage,
  EmailQrPage,
  QrGeneratorPage,
  QrScannerPage,
  TextQrPage,
  UrlQrPage,
  WifiQrPage
} from './pages/QrToolsPages';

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
      case '/qr-code-generator': return <QrGeneratorPage onNavigate={navigate} />;
      case '/url-qr': return <UrlQrPage onNavigate={navigate} />;
      case '/wifi-qr': return <WifiQrPage onNavigate={navigate} />;
      case '/text-qr': return <TextQrPage onNavigate={navigate} />;
      case '/email-qr': return <EmailQrPage onNavigate={navigate} />;
      case '/contact-qr': return <ContactQrPage onNavigate={navigate} />;
      case '/qr-scanner': return <QrScannerPage onNavigate={navigate} />;
      case '/barcode-generator': return <BarcodeGeneratorPage onNavigate={navigate} />;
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
            logo={<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ftn-accent)] text-sm font-bold text-white">Q</span>}
            navItems={[
              { label: 'QR Generator', path: '/qr-code-generator' },
              { label: 'Wi-Fi QR', path: '/wifi-qr' },
              { label: 'Contact QR', path: '/contact-qr' },
              { label: 'Scanner', path: '/qr-scanner' },
              { label: 'Barcode', path: '/barcode-generator' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={QR_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
