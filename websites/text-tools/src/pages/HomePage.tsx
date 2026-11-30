import React from 'react';
import { ToolCard } from '@ftn/common-components';
import { SeoHead } from '@ftn/seo-utilities';
import { SITE_CONFIG } from '../config/site';
import { TEXT_TOOLS } from '../data/tools';

export const HomePage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => (
  <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <SeoHead
      title={`${SITE_CONFIG.siteName} — Free Online Text Tools`}
      description={SITE_CONFIG.description}
      siteUrl={SITE_CONFIG.siteUrl}
      path="/"
      siteName={SITE_CONFIG.siteName}
      gscVerification={SITE_CONFIG.gscVerification}
    />
    <section className="mb-12 rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-8 text-center shadow-[var(--ftn-shadow)] sm:p-12">
      <span className="inline-flex items-center rounded-full bg-[var(--ftn-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--ftn-accent)]">
        Instant Browser Processing • Zero Data Stored
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ftn-text)] sm:text-5xl">
        Clean, Count &amp; Transform Text in Seconds
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--ftn-muted)]">
        9 essential writing, SEO, and developer text tools—all running locally in your browser.
      </p>
    </section>

    <section aria-label="All Text Tools">
      <h2 className="mb-6 text-xl font-bold text-[var(--ftn-text)]">All 9 Text Tools</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TEXT_TOOLS.map((tool) => (
          <ToolCard key={tool.slug} title={tool.title} description={tool.description} path={tool.path} badge={tool.badge} icon={tool.icon} onNavigate={onNavigate} />
        ))}
      </div>
    </section>
  </main>
);
