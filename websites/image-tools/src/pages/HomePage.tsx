import React from 'react';
import { ToolCard } from '@ftn/common-components';
import { SeoHead } from '@ftn/seo-utilities';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';

export const HomePage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SeoHead
        title={`${SITE_CONFIG.siteName} — Free Browser-Based Image Tools`}
        description={SITE_CONFIG.description}
        siteUrl={SITE_CONFIG.siteUrl}
        path="/"
        siteName={SITE_CONFIG.siteName}
        gscVerification={SITE_CONFIG.gscVerification}
      />

      <section className="mb-12 rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-8 text-center shadow-[var(--ftn-shadow)] sm:p-12">
        <span className="inline-flex items-center rounded-full bg-[var(--ftn-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--ftn-accent)]">
          100% Free • Runs Locally in Your Browser
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ftn-text)] sm:text-5xl">
          Fast, Private Image Tools for Everyday Work
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--ftn-muted)]">
          Compress, resize, crop, convert formats, inspect metadata, and build PDFs directly on
          your device—no account required and no files uploaded to external servers.
        </p>
      </section>

      <section aria-label="All Image Tools">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[var(--ftn-text)]">All 9 Image Utilities</h2>
          <span className="text-xs font-medium text-[var(--ftn-muted)]">Zero registration</span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {IMAGE_TOOLS.map((tool) => (
            <ToolCard
              key={tool.slug}
              title={tool.title}
              description={tool.description}
              path={tool.path}
              badge={tool.badge}
              icon={tool.icon}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
    </main>
  );
};
