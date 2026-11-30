import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { IMAGE_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import { CompressImagePage } from './pages/CompressImagePage';
import { ResizeImagePage } from './pages/ResizeImagePage';
import { JpgToPngPage } from './pages/JpgToPngPage';
import { PngToJpgPage } from './pages/PngToJpgPage';
import { WebpConverterPage } from './pages/WebpConverterPage';
import { CropImagePage } from './pages/CropImagePage';
import { ImageToPdfPage } from './pages/ImageToPdfPage';
import { ImageMetadataPage } from './pages/ImageMetadataPage';
import { ImageDimensionPage } from './pages/ImageDimensionPage';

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
      case '/compress-image':
        return <CompressImagePage onNavigate={navigate} />;
      case '/resize-image':
        return <ResizeImagePage onNavigate={navigate} />;
      case '/jpg-to-png':
        return <JpgToPngPage onNavigate={navigate} />;
      case '/png-to-jpg':
        return <PngToJpgPage onNavigate={navigate} />;
      case '/webp-converter':
        return <WebpConverterPage onNavigate={navigate} />;
      case '/crop-image':
        return <CropImagePage onNavigate={navigate} />;
      case '/image-to-pdf':
        return <ImageToPdfPage onNavigate={navigate} />;
      case '/image-metadata':
        return <ImageMetadataPage onNavigate={navigate} />;
      case '/image-dimension-checker':
        return <ImageDimensionPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <ThemeProvider>
      <SafeErrorBoundary>
        <div className="flex min-h-screen flex-col">
          <SiteHeader
            siteName={SITE_CONFIG.siteName}
            tagline={SITE_CONFIG.tagline}
            logo={
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ftn-accent)] text-sm font-bold text-white">
                P
              </span>
            }
            navItems={[
              { label: 'Compress', path: '/compress-image' },
              { label: 'Resize', path: '/resize-image' },
              { label: 'WebP', path: '/webp-converter' },
              { label: 'Crop', path: '/crop-image' },
              { label: 'Image to PDF', path: '/image-to-pdf' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={IMAGE_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
