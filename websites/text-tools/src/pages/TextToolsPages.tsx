import React, { useState } from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { TEXT_TOOLS } from '../data/tools';
import {
  analyzeText,
  diffLines,
  generateSlug,
  removeDuplicateLines,
  removeExtraSpaces,
  reverseText,
  sortLines,
  toSentenceCase,
  toTitleCase
} from '../utils/textUtils';

type NavProps = { onNavigate: (path: string) => void };
const related = (slugs: string[]) => TEXT_TOOLS.filter((t) => slugs.includes(t.slug));

export const WordCounterPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  const s = analyzeText(text);
  return (
    <ToolPageLayout
      seo={{ title: `Word Counter Online Free | ${SITE_CONFIG.siteName}`, description: 'Count words, characters, sentences, paragraphs, and reading time instantly.', siteUrl: SITE_CONFIG.siteUrl, path: '/word-counter', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Word Counter"
      intro="Measure exact word count, sentences, paragraphs, and estimated reading time in real time."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Word Counter', path: '/word-counter' }]}
      howToUse={['Paste or type your text in the editor below.', 'View live word, sentence, paragraph, and reading time metrics.']}
      examples={[{ title: 'Blog Post Check', input: '400-word article', output: '400 words • ~2 min read' }]}
      faqs={[{ question: 'How is reading time estimated?', answer: 'Based on an average reading speed of 200 words per minute.' }]}
      relatedTools={related(['character-counter', 'case-converter', 'remove-extra-spaces'])}
      onNavigate={onNavigate}
    >
      <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your text here..." className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm" />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold text-[var(--ftn-accent)]">{s.words}</div><div className="text-xs text-[var(--ftn-muted)]">Words</div></div>
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold">{s.characters}</div><div className="text-xs text-[var(--ftn-muted)]">Characters</div></div>
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold">{s.sentences}</div><div className="text-xs text-[var(--ftn-muted)]">Sentences</div></div>
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold">{s.paragraphs}</div><div className="text-xs text-[var(--ftn-muted)]">Paragraphs</div></div>
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold">{s.readingMinutes}m</div><div className="text-xs text-[var(--ftn-muted)]">Read Time</div></div>
      </div>
    </ToolPageLayout>
  );
};

export const CharacterCounterPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  const s = analyzeText(text);
  return (
    <ToolPageLayout
      seo={{ title: `Character Counter Online Free | ${SITE_CONFIG.siteName}`, description: 'Count characters with and without spaces for SEO meta tags and social posts.', siteUrl: SITE_CONFIG.siteUrl, path: '/character-counter', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Character Counter"
      intro="Check exact character lengths with and without spaces for meta descriptions, titles, and social posts."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Character Counter', path: '/character-counter' }]}
      howToUse={['Paste your headline or meta description.', 'Check characters with and without spaces.']}
      examples={[{ title: 'SEO Meta Description', input: '152-char summary', output: 'Fits comfortably under 160 chars' }]}
      faqs={[{ question: 'What is the ideal SEO title length?', answer: '50 to 60 characters including spaces.' }]}
      relatedTools={related(['word-counter', 'slug-generator', 'case-converter'])}
      onNavigate={onNavigate}
    >
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text..." className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm" />
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold text-[var(--ftn-accent)]">{s.characters}</div><div className="text-xs text-[var(--ftn-muted)]">With Spaces</div></div>
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold">{s.charactersNoSpaces}</div><div className="text-xs text-[var(--ftn-muted)]">Without Spaces</div></div>
        <div className="rounded-lg bg-[var(--ftn-surface-alt)] p-3 text-center"><div className="text-xl font-bold">{s.words}</div><div className="text-xs text-[var(--ftn-muted)]">Words</div></div>
      </div>
    </ToolPageLayout>
  );
};

export const CaseConverterPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  return (
    <ToolPageLayout
      seo={{ title: `Case Converter Online Free | ${SITE_CONFIG.siteName}`, description: 'Convert text to UPPERCASE, lowercase, Title Case, or Sentence case.', siteUrl: SITE_CONFIG.siteUrl, path: '/case-converter', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Case Converter"
      intro="Switch text between UPPERCASE, lowercase, Title Case, and Sentence case in one click."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Case Converter', path: '/case-converter' }]}
      howToUse={['Paste your text.', 'Click any case button to transform it immediately.']}
      examples={[{ title: 'Headline Formatting', input: 'free online tools', output: 'Free Online Tools' }]}
      faqs={[{ question: 'Can I copy the converted text?', answer: 'Yes, select or copy directly from the text box.' }]}
      relatedTools={related(['slug-generator', 'word-counter', 'remove-extra-spaces'])}
      onNavigate={onNavigate}
    >
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm" />
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setText(text.toUpperCase())} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">UPPERCASE</button>
        <button type="button" onClick={() => setText(text.toLowerCase())} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">lowercase</button>
        <button type="button" onClick={() => setText(toTitleCase(text))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Title Case</button>
        <button type="button" onClick={() => setText(toSentenceCase(text))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Sentence case</button>
      </div>
    </ToolPageLayout>
  );
};

export const RemoveDuplicateLinesPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(true);
  return (
    <ToolPageLayout
      seo={{ title: `Remove Duplicate Lines Online | ${SITE_CONFIG.siteName}`, description: 'Deduplicate lists, emails, and log lines instantly in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/remove-duplicate-lines', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Remove Duplicate Lines"
      intro="Strip repeated lines from lists while preserving the original order of first appearance."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Remove Duplicate Lines', path: '/remove-duplicate-lines' }]}
      howToUse={['Paste multi-line text.', 'Click Remove Duplicates.']}
      examples={[{ title: 'Email List Cleanup', input: 'a@x.com, b@x.com, a@x.com', output: 'a@x.com, b@x.com' }]}
      faqs={[{ question: 'Does it preserve line order?', answer: 'Yes, the first occurrence of each line is kept in place.' }]}
      relatedTools={related(['text-sorter', 'remove-extra-spaces', 'text-diff'])}
      onNavigate={onNavigate}
    >
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste one item per line..." className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm" />
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} /> Case sensitive</label>
        <button type="button" onClick={() => setText(removeDuplicateLines(text, caseSensitive))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Remove Duplicates</button>
      </div>
    </ToolPageLayout>
  );
};

export const RemoveExtraSpacesPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  return (
    <ToolPageLayout
      seo={{ title: `Remove Extra Spaces Online | ${SITE_CONFIG.siteName}`, description: 'Clean up multiple spaces, tabs, and extra blank lines instantly.', siteUrl: SITE_CONFIG.siteUrl, path: '/remove-extra-spaces', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Remove Extra Spaces"
      intro="Collapse repeated spaces and tabs into single spaces and tidy messy line breaks."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Remove Extra Spaces', path: '/remove-extra-spaces' }]}
      howToUse={['Paste messy copied text.', 'Click Clean Extra Spaces.']}
      examples={[{ title: 'PDF Copy-Paste Fix', input: 'Hello    world   !', output: 'Hello world !' }]}
      faqs={[{ question: 'Does it remove single line breaks?', answer: 'No, it preserves single line breaks while collapsing repeated blank lines.' }]}
      relatedTools={related(['remove-duplicate-lines', 'word-counter', 'case-converter'])}
      onNavigate={onNavigate}
    >
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste text with extra spaces..." className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm" />
      <button type="button" onClick={() => setText(removeExtraSpaces(text))} className="mt-4 rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Clean Extra Spaces</button>
    </ToolPageLayout>
  );
};

export const TextSorterPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  return (
    <ToolPageLayout
      seo={{ title: `Text Sorter Online Free | ${SITE_CONFIG.siteName}`, description: 'Sort lines alphabetically A–Z, Z–A, or by line length.', siteUrl: SITE_CONFIG.siteUrl, path: '/text-sorter', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Text Sorter"
      intro="Sort any list of words, names, or URLs alphabetically or by character length."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Text Sorter', path: '/text-sorter' }]}
      howToUse={['Enter one item per line.', 'Click A–Z, Z–A, or Shortest First.']}
      examples={[{ title: 'Alphabetize Names', input: 'Zoya, Aarav, Kabir', output: 'Aarav, Kabir, Zoya' }]}
      faqs={[{ question: 'Can I sort by length?', answer: 'Yes, click Shortest First to order lines from shortest to longest.' }]}
      relatedTools={related(['remove-duplicate-lines', 'text-reverser', 'word-counter'])}
      onNavigate={onNavigate}
    >
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="One line per item..." className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm" />
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setText(sortLines(text, 'az'))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Sort A–Z</button>
        <button type="button" onClick={() => setText(sortLines(text, 'za'))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Sort Z–A</button>
        <button type="button" onClick={() => setText(sortLines(text, 'length'))} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] px-4 py-2 text-xs font-semibold">Shortest First</button>
      </div>
    </ToolPageLayout>
  );
};

export const TextReverserPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  return (
    <ToolPageLayout
      seo={{ title: `Text Reverser Online Free | ${SITE_CONFIG.siteName}`, description: 'Reverse characters, words, or lines of text in one click.', siteUrl: SITE_CONFIG.siteUrl, path: '/text-reverser', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Text Reverser"
      intro="Flip text backwards by character, word order, or line order."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Text Reverser', path: '/text-reverser' }]}
      howToUse={['Enter your text.', 'Choose Reverse Characters, Reverse Words, or Reverse Lines.']}
      examples={[{ title: 'Reverse Words', input: 'hello world', output: 'world hello' }]}
      faqs={[{ question: 'Does it support Unicode emojis?', answer: 'Yes, character reversal uses Array.from() for Unicode safety.' }]}
      relatedTools={related(['text-sorter', 'case-converter', 'slug-generator'])}
      onNavigate={onNavigate}
    >
      <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4 text-sm" />
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setText(reverseText(text, 'chars'))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Reverse Characters</button>
        <button type="button" onClick={() => setText(reverseText(text, 'words'))} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Reverse Words</button>
        <button type="button" onClick={() => setText(reverseText(text, 'lines'))} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] px-4 py-2 text-xs font-semibold">Reverse Lines</button>
      </div>
    </ToolPageLayout>
  );
};

export const SlugGeneratorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [title, setTitle] = useState('');
  const slug = generateSlug(title);
  return (
    <ToolPageLayout
      seo={{ title: `SEO Slug Generator Online | ${SITE_CONFIG.siteName}`, description: 'Convert titles into clean, lowercase, hyphenated URL slugs.', siteUrl: SITE_CONFIG.siteUrl, path: '/slug-generator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Slug Generator"
      intro="Turn article titles and product names into clean, Google-friendly URL slugs."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Slug Generator', path: '/slug-generator' }]}
      howToUse={['Type or paste a page title.', 'Copy the generated lowercase hyphenated slug.']}
      examples={[{ title: 'Blog Post URL', input: '10 Best Free PDF Tools (2026)!', output: '10-best-free-pdf-tools-2026' }]}
      faqs={[{ question: 'Does it strip accents and punctuation?', answer: 'Yes, accented characters are normalized and punctuation is replaced with single hyphens.' }]}
      relatedTools={related(['case-converter', 'character-counter', 'word-counter'])}
      onNavigate={onNavigate}
    >
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter title (e.g. How to Compress Images Fast)" className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      <div className="mt-4 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4">
        <span className="text-xs font-semibold text-[var(--ftn-muted)]">Generated Slug:</span>
        <p className="mt-1 font-mono text-sm font-bold text-[var(--ftn-accent)]">{slug || '—'}</p>
      </div>
    </ToolPageLayout>
  );
};

export const TextDiffPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [left, setLeft] = useState('');
  const [right, setRight] = useState('');
  const diff = diffLines(left, right);
  return (
    <ToolPageLayout
      seo={{ title: `Text Diff Checker Online | ${SITE_CONFIG.siteName}`, description: 'Compare two text blocks line-by-line to find additions and removals.', siteUrl: SITE_CONFIG.siteUrl, path: '/text-diff', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Text Diff Checker"
      intro="Compare original and updated text side-by-side to spot exact line changes."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Text Diff Checker', path: '/text-diff' }]}
      howToUse={['Paste original text on the left and modified text on the right.', 'Review highlighted additions (+) and removals (-) below.']}
      examples={[{ title: 'Config Comparison', input: 'Port 3000 vs Port 8080', output: 'Shows -3000 and +8080' }]}
      faqs={[{ question: 'Is my compared text private?', answer: 'Yes, comparison runs in your browser memory.' }]}
      relatedTools={related(['remove-duplicate-lines', 'word-counter', 'text-sorter'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <textarea rows={6} value={left} onChange={(e) => setLeft(e.target.value)} placeholder="Original text..." className="rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-3 font-mono text-xs" />
        <textarea rows={6} value={right} onChange={(e) => setRight(e.target.value)} placeholder="Modified text..." className="rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-3 font-mono text-xs" />
      </div>
      {(left || right) && (
        <div className="mt-4 max-h-72 overflow-y-auto rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-3 font-mono text-xs">
          {diff.map((d, i) => (
            <div
              key={i}
              className={
                d.type === 'added'
                  ? 'bg-emerald-500/15 px-2 py-0.5 text-emerald-700 dark:text-emerald-300'
                  : d.type === 'removed'
                    ? 'bg-rose-500/15 px-2 py-0.5 text-rose-700 dark:text-rose-300'
                    : 'px-2 py-0.5 text-[var(--ftn-muted)]'
              }
            >
              {d.type === 'added' ? '+ ' : d.type === 'removed' ? '- ' : '  '}
              {d.text}
            </div>
          ))}
        </div>
      )}
    </ToolPageLayout>
  );
};
