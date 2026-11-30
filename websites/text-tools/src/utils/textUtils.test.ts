import { describe, expect, it } from 'vitest';
import {
  analyzeText,
  diffLines,
  generateSlug,
  removeDuplicateLines,
  removeExtraSpaces,
  reverseText,
  sortLines,
  toTitleCase
} from './textUtils';

describe('textUtils', () => {
  it('analyzes word and character counts', () => {
    const stats = analyzeText('Hello world! How are you?');
    expect(stats.words).toBe(5);
    expect(stats.sentences).toBe(2);
    expect(stats.charactersNoSpaces).toBe(21);
  });

  it('converts case, dedupes, cleans spaces, sorts, reverses, and slugs', () => {
    expect(toTitleCase('hello WORLD')).toBe('Hello World');
    expect(removeDuplicateLines('a\nb\na')).toBe('a\nb');
    expect(removeExtraSpaces('  hello   world  ')).toBe('hello world');
    expect(sortLines('b\na', 'az')).toBe('a\nb');
    expect(reverseText('abc', 'chars')).toBe('cba');
    expect(generateSlug('Hello, Free Tools 2026!')).toBe('hello-free-tools-2026');
  });

  it('computes line diffs safely', () => {
    const diff = diffLines('a\nb', 'a\nc');
    expect(diff).toEqual([
      { type: 'same', text: 'a' },
      { type: 'removed', text: 'b' },
      { type: 'added', text: 'c' }
    ]);
  });
});
