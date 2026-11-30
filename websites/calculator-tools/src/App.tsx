import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import { SafeErrorBoundary, SiteFooter, SiteHeader } from '@ftn/common-components';
import { SITE_CONFIG } from './config/site';
import { CALC_TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import {
  AgeCalculatorPage,
  BmiCalculatorPage,
  DiscountCalculatorPage,
  EmiCalculatorPage,
  GstCalculatorPage,
  LoanCalculatorPage,
  PercentageCalculatorPage,
  ProfitLossCalculatorPage,
  SalaryCalculatorPage
} from './pages/CalcToolsPages';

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
      case '/age-calculator': return <AgeCalculatorPage onNavigate={navigate} />;
      case '/percentage-calculator': return <PercentageCalculatorPage onNavigate={navigate} />;
      case '/gst-calculator': return <GstCalculatorPage onNavigate={navigate} />;
      case '/discount-calculator': return <DiscountCalculatorPage onNavigate={navigate} />;
      case '/emi-calculator': return <EmiCalculatorPage onNavigate={navigate} />;
      case '/loan-calculator': return <LoanCalculatorPage onNavigate={navigate} />;
      case '/bmi-calculator': return <BmiCalculatorPage onNavigate={navigate} />;
      case '/profit-loss-calculator': return <ProfitLossCalculatorPage onNavigate={navigate} />;
      case '/salary-calculator': return <SalaryCalculatorPage onNavigate={navigate} />;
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
            logo={<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ftn-accent)] text-sm font-bold text-white">F</span>}
            navItems={[
              { label: 'GST', path: '/gst-calculator' },
              { label: 'EMI', path: '/emi-calculator' },
              { label: 'BMI', path: '/bmi-calculator' },
              { label: 'Percentage', path: '/percentage-calculator' },
              { label: 'Salary', path: '/salary-calculator' }
            ]}
            onNavigate={navigate}
          />
          <div className="flex-1">{renderPage()}</div>
          <SiteFooter
            siteName={SITE_CONFIG.siteName}
            description={SITE_CONFIG.description}
            toolLinks={CALC_TOOLS.map((t) => ({ label: t.shortTitle, path: t.path }))}
            onNavigate={navigate}
          />
        </div>
      </SafeErrorBoundary>
    </ThemeProvider>
  );
};
