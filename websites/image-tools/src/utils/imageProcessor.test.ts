import { describe, expect, it } from 'vitest';
import { computeAspectRatio, formatBytes, getOrientation } from './imageProcessor';
import { buildPdfFromJpegs } from './pdfBuilder';

describe('imageProcessor utilities', () => {
  it('formats byte sizes cleanly', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(1024)).toBe('1.00 KB');
    expect(formatBytes(1048576)).toBe('1.00 MB');
  });

  it('computes simplified aspect ratio and orientation', () => {
    expect(computeAspectRatio(1920, 1080)).toBe('16:9');
    expect(computeAspectRatio(1080, 1080)).toBe('1:1');
    expect(getOrientation(1920, 1080)).toBe('Landscape');
    expect(getOrientation(1080, 1920)).toBe('Portrait');
    expect(getOrientation(500, 500)).toBe('Square');
  });

  it('builds a valid PDF header from JPEG bytes', async () => {
    const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    const pdf = buildPdfFromJpegs([{ jpegBytes: fakeJpeg, width: 100, height: 100 }]);
    expect(pdf.type).toBe('application/pdf');
    const text = await pdf.text();
    expect(text.startsWith('%PDF-1.4')).toBe(true);
    expect(text.includes('%%EOF')).toBe(true);
  });
});
