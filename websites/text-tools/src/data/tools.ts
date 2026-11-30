export interface TextToolDef {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  icon: string;
}

export const TEXT_TOOLS: TextToolDef[] = [
  { slug: 'word-counter', path: '/word-counter', title: 'Word Counter', shortTitle: 'Word Count', description: 'Count words, sentences, paragraphs, and estimated reading time.', badge: 'Popular', icon: '📊' },
  { slug: 'character-counter', path: '/character-counter', title: 'Character Counter', shortTitle: 'Char Count', description: 'Measure characters with and without spaces for social and SEO limits.', badge: 'Writing', icon: '🔤' },
  { slug: 'case-converter', path: '/case-converter', title: 'Case Converter', shortTitle: 'Case', description: 'Convert text to UPPERCASE, lowercase, Title Case, or Sentence case.', badge: 'Format', icon: 'Aa' },
  { slug: 'remove-duplicate-lines', path: '/remove-duplicate-lines', title: 'Remove Duplicate Lines', shortTitle: 'Dedupe', description: 'Eliminate repeated lines from lists, logs, and CSVs cleanly.', badge: 'Cleanup', icon: '🧹' },
  { slug: 'remove-extra-spaces', path: '/remove-extra-spaces', title: 'Remove Extra Spaces', shortTitle: 'Clean Spaces', description: 'Collapse multiple spaces, tabs, and blank lines into clean text.', badge: 'Cleanup', icon: '✨' },
  { slug: 'text-sorter', path: '/text-sorter', title: 'Text Sorter', shortTitle: 'Sort Lines', description: 'Sort lines alphabetically (A–Z / Z–A) or by line length.', badge: 'List', icon: '↕️' },
  { slug: 'text-reverser', path: '/text-reverser', title: 'Text Reverser', shortTitle: 'Reverse', description: 'Reverse characters, word order, or line order instantly.', badge: 'Utility', icon: '🔁' },
  { slug: 'slug-generator', path: '/slug-generator', title: 'Slug Generator', shortTitle: 'Slug', description: 'Create clean, lowercase, hyphenated SEO URLs from any title.', badge: 'SEO', icon: '🔗' },
  { slug: 'text-diff', path: '/text-diff', title: 'Text Diff Checker', shortTitle: 'Diff', description: 'Compare two text blocks line-by-line to spot additions and removals.', badge: 'Compare', icon: '⚖️' }
];
