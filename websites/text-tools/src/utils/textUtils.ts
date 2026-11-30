export interface TextStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingMinutes: number;
}

export function analyzeText(input: string): TextStats {
  const trimmed = input.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = input.length;
  const charactersNoSpaces = input.replace(/\s+/g, '').length;
  const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;
  const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;
  return { words, characters, charactersNoSpaces, sentences, paragraphs, readingMinutes };
}

export function toTitleCase(input: string): string {
  return input.toLowerCase().replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function toSentenceCase(input: string): string {
  return input.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (ch) => ch.toUpperCase());
}

export function removeDuplicateLines(input: string, caseSensitive = true): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const line of input.split(/\r?\n/)) {
    const key = caseSensitive ? line : line.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(line);
    }
  }
  return out.join('\n');
}

export function removeExtraSpaces(input: string): string {
  return input
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n')
    .trim();
}

export function sortLines(input: string, mode: 'az' | 'za' | 'length'): string {
  const lines = input.split(/\r?\n/);
  if (mode === 'az') return [...lines].sort((a, b) => a.localeCompare(b)).join('\n');
  if (mode === 'za') return [...lines].sort((a, b) => b.localeCompare(a)).join('\n');
  return [...lines].sort((a, b) => a.length - b.length).join('\n');
}

export function reverseText(input: string, mode: 'chars' | 'words' | 'lines'): string {
  if (mode === 'chars') return Array.from(input).reverse().join('');
  if (mode === 'words') return input.split(/(\s+)/).reverse().join('');
  return input.split(/\r?\n/).reverse().join('\n');
}

export function generateSlug(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface DiffLine {
  type: 'same' | 'added' | 'removed';
  text: string;
}

export function diffLines(leftText: string, rightText: string): DiffLine[] {
  const a = leftText.split(/\r?\n/);
  const b = rightText.split(/\r?\n/);
  const max = Math.max(a.length, b.length);
  const result: DiffLine[] = [];
  for (let i = 0; i < max; i++) {
    const left = a[i];
    const right = b[i];
    if (left === right && left !== undefined) {
      result.push({ type: 'same', text: left });
    } else {
      if (left !== undefined) result.push({ type: 'removed', text: left });
      if (right !== undefined) result.push({ type: 'added', text: right });
    }
  }
  return result;
}
