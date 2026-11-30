import React from 'react';
import { SeoHead } from '@ftn/seo-utilities';
import type { BreadcrumbItem, FaqItem } from '@ftn/seo-utilities';
import { Breadcrumbs } from './Breadcrumbs';
import { ToolCard } from './ToolCard';

export interface ToolExample {
  title: string;
  input: string;
  output: string;
}

export interface RelatedToolLink {
  title: string;
  description: string;
  path: string;
}

export interface ToolPageLayoutProps {
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    path: string;
    siteName: string;
    gscVerification?: string;
    toolCategory?: string;
  };
  heading: string;
  intro: string;
  breadcrumbs: BreadcrumbItem[];
  howToUse: string[];
  examples: ToolExample[];
  faqs: FaqItem[];
  relatedTools: RelatedToolLink[];
  onNavigate?: (path: string) => void;
  children: React.ReactNode;
}

export const ToolPageLayout: React.FC<ToolPageLayoutProps> = ({
  seo,
  heading,
  intro,
  breadcrumbs,
  howToUse,
  examples,
  faqs,
  relatedTools,
  onNavigate,
  children
}) => {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <SeoHead
        {...seo}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        isToolPage={true}
      />

      <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

      <section className="mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ftn-text)] sm:text-3xl">
          {heading}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-[var(--ftn-muted)]">{intro}</p>
      </section>

      {/* Interactive Tool Workspace */}
      <section
        aria-label={`${heading} workspace`}
        className="mb-12 rounded-[var(--ftn-radius)] border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-5 shadow-[var(--ftn-shadow)] sm:p-6"
      >
        {children}
      </section>

      {/* How to Use */}
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-[var(--ftn-text)]">How to Use</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {howToUse.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm text-[var(--ftn-text)]"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ftn-accent)] text-xs font-bold text-white">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Practical Examples */}
      {examples.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-[var(--ftn-text)]">Examples</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {examples.map((ex, i) => (
              <div
                key={i}
                className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm"
              >
                <h3 className="font-semibold text-[var(--ftn-text)]">{ex.title}</h3>
                <p className="mt-2 text-[var(--ftn-muted)]">
                  <strong className="text-[var(--ftn-text)]">Input:</strong> {ex.input}
                </p>
                <p className="mt-1 text-[var(--ftn-muted)]">
                  <strong className="text-[var(--ftn-text)]">Result:</strong> {ex.output}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-[var(--ftn-text)]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4"
              >
                <summary className="cursor-pointer list-none font-semibold text-[var(--ftn-text)]">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm text-[var(--ftn-muted)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-[var(--ftn-text)]">Related Tools</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {relatedTools.map((tool) => (
              <ToolCard
                key={tool.path}
                title={tool.title}
                description={tool.description}
                path={tool.path}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
