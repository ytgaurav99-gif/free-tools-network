import { PDFDocument, degrees } from 'pdf-lib';

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, idx)).toFixed(idx === 0 ? 0 : 2)} ${units[idx]}`;
}

export function parsePageSelection(input: string, totalPages: number): number[] {
  if (!input.trim() || totalPages < 1) return [];
  const indices = new Set<number>();
  const parts = input.split(',').map((p) => p.trim()).filter(Boolean);

  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-', 2);
      const start = Number(startStr);
      const end = Number(endStr);
      if (Number.isInteger(start) && Number.isInteger(end) && start >= 1 && end >= start) {
        for (let p = start; p <= Math.min(end, totalPages); p++) {
          indices.add(p - 1);
        }
      }
    } else {
      const page = Number(part);
      if (Number.isInteger(page) && page >= 1 && page <= totalPages) {
        indices.add(page - 1);
      }
    }
  }
  return Array.from(indices).sort((a, b) => a - b);
}

export function triggerPdfDownload(bytes: Uint8Array, filename: string): void {
  const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function mergePdfFiles(files: File[]): Promise<Uint8Array> {
  if (files.length < 2) throw new Error('Select at least 2 PDF files to merge.');
  const merged = await PDFDocument.create();
  for (const file of files) {
    const src = await PDFDocument.load(await file.arrayBuffer());
    const copied = await merged.copyPages(src, src.getPageIndices());
    copied.forEach((p) => merged.addPage(p));
  }
  return merged.save({ useObjectStreams: true });
}

export async function extractPdfPages(file: File, pageIndices: number[]): Promise<Uint8Array> {
  if (pageIndices.length === 0) throw new Error('No valid pages selected.');
  const src = await PDFDocument.load(await file.arrayBuffer());
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, pageIndices);
  copied.forEach((p) => out.addPage(p));
  return out.save({ useObjectStreams: true });
}

export async function rotatePdfFile(file: File, angle: 90 | 180 | 270): Promise<Uint8Array> {
  const doc = await PDFDocument.load(await file.arrayBuffer());
  doc.getPages().forEach((page) => {
    const current = page.getRotation().angle;
    page.setRotation(degrees((current + angle) % 360));
  });
  return doc.save({ useObjectStreams: true });
}

export async function compressPdfFile(file: File): Promise<Uint8Array> {
  const src = await PDFDocument.load(await file.arrayBuffer());
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, src.getPageIndices());
  copied.forEach((p) => out.addPage(p));
  out.setTitle('');
  out.setAuthor('');
  out.setSubject('');
  out.setKeywords([]);
  return out.save({ useObjectStreams: true });
}

export async function imagesToPdf(files: File[]): Promise<Uint8Array> {
  if (files.length === 0) throw new Error('Select at least one JPG or PNG image.');
  const pdf = await PDFDocument.create();
  for (const file of files) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const isPng = file.type === 'image/png' || file.name.toLowerCase().endsWith('.png');
    const embedded = isPng ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
    const page = pdf.addPage([embedded.width, embedded.height]);
    page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
  }
  return pdf.save({ useObjectStreams: true });
}

export interface PdfMetadataReport {
  fileName: string;
  fileSize: string;
  pageCount: number;
  title: string;
  author: string;
  creator: string;
  producer: string;
  firstPageSize: string;
}

export async function inspectPdfInfo(file: File): Promise<PdfMetadataReport> {
  const doc = await PDFDocument.load(await file.arrayBuffer());
  const pages = doc.getPages();
  const first = pages[0]?.getSize();
  return {
    fileName: file.name,
    fileSize: formatBytes(file.size),
    pageCount: pages.length,
    title: doc.getTitle() || '—',
    author: doc.getAuthor() || '—',
    creator: doc.getCreator() || '—',
    producer: doc.getProducer() || '—',
    firstPageSize: first ? `${Math.round(first.width)} × ${Math.round(first.height)} pt` : 'N/A'
  };
}
