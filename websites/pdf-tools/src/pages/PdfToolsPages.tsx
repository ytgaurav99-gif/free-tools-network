import React, { useState } from 'react';
import { FileDropZone, ToolPageLayout } from '@ftn/common-components';
import { PDFDocument } from 'pdf-lib';
import { SITE_CONFIG } from '../config/site';
import { PDF_TOOLS } from '../data/tools';
import {
  compressPdfFile,
  extractPdfPages,
  formatBytes,
  imagesToPdf,
  inspectPdfInfo,
  mergePdfFiles,
  parsePageSelection,
  rotatePdfFile,
  triggerPdfDownload,
  type PdfMetadataReport
} from '../utils/pdfProcessor';

type NavProps = { onNavigate: (path: string) => void };

const related = (slugs: string[]) => PDF_TOOLS.filter((t) => slugs.includes(t.slug));

export const MergePdfPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const runMerge = async () => {
    setBusy(true);
    setError(null);
    try {
      const out = await mergePdfFiles(files);
      triggerPdfDownload(out, 'merged-document.pdf');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to merge PDFs.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `Merge PDF Online Free | ${SITE_CONFIG.siteName}`, description: 'Combine multiple PDF files into one document locally in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/merge-pdf', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Merge PDF"
      intro="Combine multiple PDF documents into a single ordered PDF directly in your browser."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Merge PDF', path: '/merge-pdf' }]}
      howToUse={['Add two or more PDF files.', 'Reorder or remove files if needed.', 'Click Merge & Download PDF.']}
      examples={[{ title: 'Invoice Packet', input: 'invoice-1.pdf + invoice-2.pdf', output: 'merged-document.pdf (combined pages)' }]}
      faqs={[{ question: 'Are my PDFs uploaded?', answer: 'No. Merging runs completely in your browser using pdf-lib.' }]}
      relatedTools={related(['split-pdf', 'extract-pdf-pages', 'reorder-pdf-pages'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="application/pdf,.pdf" multiple maxSizeMB={50} label="Drop 2 or more PDF files" onFilesSelected={(f) => setFiles((p) => [...p, ...f])} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((f, i) => (
              <div key={`${f.name}-${i}`} className="flex items-center justify-between rounded-lg border border-[var(--ftn-border)] px-3 py-2 text-sm">
                <span>{i + 1}. {f.name} ({formatBytes(f.size)})</span>
                <button type="button" onClick={() => setFiles((p) => p.filter((_, idx) => idx !== i))} className="text-xs text-red-600">Remove</button>
              </div>
            ))}
            <button type="button" disabled={busy || files.length < 2} onClick={() => void runMerge()} className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
              {busy ? 'Merging...' : 'Merge & Download PDF'}
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};

export const SplitPdfPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [range, setRange] = useState('1');
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const doc = await PDFDocument.load(await files[0].arrayBuffer());
      setFile(files[0]);
      setPageCount(doc.getPageCount());
      setRange(`1-${doc.getPageCount()}`);
    } catch {
      setError('Could not read PDF file.');
    }
  };

  const runSplit = async () => {
    if (!file) return;
    setError(null);
    try {
      const indices = parsePageSelection(range, pageCount);
      const out = await extractPdfPages(file, indices);
      triggerPdfDownload(out, `split-${file.name}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Split failed.');
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `Split PDF Online Free | ${SITE_CONFIG.siteName}`, description: 'Split a PDF by page range or extract a subset of pages in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/split-pdf', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Split PDF"
      intro="Split a multi-page PDF into a smaller document using custom page ranges."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Split PDF', path: '/split-pdf' }]}
      howToUse={['Upload a PDF file.', 'Enter a page range such as 1-3 or 1,4,6.', 'Click Split & Download PDF.']}
      examples={[{ title: 'Chapter Split', input: '20-page report, range 1-5', output: '5-page PDF document' }]}
      faqs={[{ question: 'Can I split non-consecutive pages?', answer: 'Yes, use commas like 1,3,5-7.' }]}
      relatedTools={related(['extract-pdf-pages', 'merge-pdf', 'reorder-pdf-pages'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="application/pdf,.pdf" maxSizeMB={50} label="Drop a PDF to split" onFilesSelected={(f) => void onSelect(f)} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {file && (
          <div className="space-y-3 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4">
            <p className="text-sm">Loaded <strong>{file.name}</strong> ({pageCount} pages)</p>
            <input type="text" value={range} onChange={(e) => setRange(e.target.value)} placeholder="e.g. 1-3, 5" className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
            <button type="button" onClick={() => void runSplit()} className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white">Split &amp; Download PDF</button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};

export const CompressPdfPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [outBytes, setOutBytes] = useState<Uint8Array | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const f = files[0];
      setFile(f);
      setOutBytes(await compressPdfFile(f));
    } catch {
      setError('Could not optimize PDF.');
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `Compress PDF Online Free | ${SITE_CONFIG.siteName}`, description: 'Optimize PDF structure and strip redundant metadata in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/compress-pdf', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Compress PDF"
      intro="Rebuild PDFs using compressed object streams and remove redundant document metadata."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Compress PDF', path: '/compress-pdf' }]}
      howToUse={['Drop a PDF file.', 'Compare original vs. optimized size.', 'Download the optimized PDF.']}
      examples={[{ title: 'Metadata & Stream Cleanup', input: 'report.pdf (1.4 MB)', output: 'Compact object-stream PDF' }]}
      faqs={[{ question: 'Does it alter text sharpness?', answer: 'No, vector text and fonts remain sharp.' }]}
      relatedTools={related(['merge-pdf', 'pdf-info', 'split-pdf'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="application/pdf,.pdf" maxSizeMB={50} label="Drop a PDF to compress" onFilesSelected={(f) => void onSelect(f)} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {file && outBytes && (
          <div className="space-y-3 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4 text-sm">
            <p>Original: <strong>{formatBytes(file.size)}</strong> → Optimized: <strong>{formatBytes(outBytes.length)}</strong></p>
            <button type="button" onClick={() => triggerPdfDownload(outBytes, `compressed-${file.name}`)} className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 font-semibold text-white">Download Optimized PDF</button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};

export const RotatePdfPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const [error, setError] = useState<string | null>(null);

  const runRotate = async () => {
    if (!file) return;
    try {
      const out = await rotatePdfFile(file, angle);
      triggerPdfDownload(out, `rotated-${angle}-${file.name}`);
    } catch {
      setError('Rotation failed.');
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `Rotate PDF Online Free | ${SITE_CONFIG.siteName}`, description: 'Rotate PDF pages 90, 180, or 270 degrees directly in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/rotate-pdf', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Rotate PDF"
      intro="Fix sideways or upside-down scanned PDFs by rotating pages 90°, 180°, or 270°."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Rotate PDF', path: '/rotate-pdf' }]}
      howToUse={['Upload your PDF.', 'Choose 90°, 180°, or 270° clockwise.', 'Click Rotate & Download.']}
      examples={[{ title: 'Sideways Scan', input: 'scan.pdf rotated -90°', output: 'Rotate 90° clockwise to upright' }]}
      faqs={[{ question: 'Is rotation permanent in the downloaded file?', answer: 'Yes, the saved PDF stores the updated page rotation.' }]}
      relatedTools={related(['reorder-pdf-pages', 'split-pdf', 'merge-pdf'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="application/pdf,.pdf" maxSizeMB={50} label="Drop a PDF to rotate" onFilesSelected={(f) => setFile(f[0])} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {file && (
          <div className="flex flex-wrap items-center gap-3">
            <select value={angle} onChange={(e) => setAngle(Number(e.target.value) as 90 | 180 | 270)} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm">
              <option value={90}>90° Clockwise</option>
              <option value={180}>180° Flip</option>
              <option value={270}>270° (90° Counter-Clockwise)</option>
            </select>
            <button type="button" onClick={() => void runRotate()} className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2 text-sm font-semibold text-white">Rotate &amp; Download</button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};

export const ImagesToPdfPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  const runConvert = async () => {
    setError(null);
    try {
      const out = await imagesToPdf(files);
      triggerPdfDownload(out, 'images-to-pdf.pdf');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Conversion failed.');
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `Images to PDF Converter | ${SITE_CONFIG.siteName}`, description: 'Convert JPG and PNG images into a multi-page PDF in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/images-to-pdf', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Images to PDF"
      intro="Turn JPG and PNG photos into a clean multi-page PDF without uploading files."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Images to PDF', path: '/images-to-pdf' }]}
      howToUse={['Select one or more JPG/PNG images.', 'Click Create PDF & Download.']}
      examples={[{ title: 'ID & Document Bundle', input: 'front.jpg + back.png', output: '2-page PDF file' }]}
      faqs={[{ question: 'Which image formats work?', answer: 'Standard JPG/JPEG and PNG images are supported.' }]}
      relatedTools={related(['merge-pdf', 'compress-pdf', 'pdf-info'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="image/jpeg,image/png,.jpg,.jpeg,.png" multiple maxSizeMB={25} label="Drop JPG or PNG images" onFilesSelected={(f) => setFiles((p) => [...p, ...f])} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {files.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm">{files.length} image(s) selected</p>
            <button type="button" onClick={() => void runConvert()} className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white">Create PDF &amp; Download</button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};

export const ExtractPdfPagesPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [selection, setSelection] = useState('1');
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const doc = await PDFDocument.load(await files[0].arrayBuffer());
      setFile(files[0]);
      setPageCount(doc.getPageCount());
    } catch {
      setError('Invalid PDF file.');
    }
  };

  const runExtract = async () => {
    if (!file) return;
    try {
      const indices = parsePageSelection(selection, pageCount);
      const out = await extractPdfPages(file, indices);
      triggerPdfDownload(out, `extracted-${file.name}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Extraction failed.');
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `PDF Page Extractor | ${SITE_CONFIG.siteName}`, description: 'Extract specific pages from any PDF file locally in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/extract-pdf-pages', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="PDF Page Extractor"
      intro="Pull out only the pages you need (for example 1, 3-5) into a clean new PDF."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'PDF Page Extractor', path: '/extract-pdf-pages' }]}
      howToUse={['Upload a PDF.', 'Type the page numbers or ranges to extract.', 'Download the extracted PDF.']}
      examples={[{ title: 'Signature Page Only', input: '12-page contract, pages: 1,12', output: '2-page PDF' }]}
      faqs={[{ question: 'Does extracting modify my original PDF?', answer: 'No, your original file stays untouched on your device.' }]}
      relatedTools={related(['split-pdf', 'reorder-pdf-pages', 'merge-pdf'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="application/pdf,.pdf" maxSizeMB={50} label="Drop a PDF to extract pages" onFilesSelected={(f) => void onSelect(f)} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {file && (
          <div className="space-y-3">
            <p className="text-sm">Pages in {file.name}: <strong>{pageCount}</strong></p>
            <input type="text" value={selection} onChange={(e) => setSelection(e.target.value)} placeholder="e.g. 1, 3-5" className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
            <button type="button" onClick={() => void runExtract()} className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white">Extract &amp; Download</button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};

export const ReorderPdfPagesPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const doc = await PDFDocument.load(await files[0].arrayBuffer());
      setFile(files[0]);
      setOrder(doc.getPageIndices().map((i) => i + 1));
    } catch {
      setError('Invalid PDF file.');
    }
  };

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...order];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setOrder(next);
  };

  const runReorder = async () => {
    if (!file) return;
    try {
      const out = await extractPdfPages(file, order.map((p) => p - 1));
      triggerPdfDownload(out, `reordered-${file.name}`);
    } catch {
      setError('Reorder failed.');
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `PDF Page Reordering | ${SITE_CONFIG.siteName}`, description: 'Rearrange PDF pages in any order and export a new PDF in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/reorder-pdf-pages', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="PDF Page Reordering"
      intro="Move PDF pages up or down to fix page order before sharing."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'PDF Page Reordering', path: '/reorder-pdf-pages' }]}
      howToUse={['Upload a multi-page PDF.', 'Use Up/Down buttons to set the new page sequence.', 'Download the reordered PDF.']}
      examples={[{ title: 'Cover Page Fix', input: 'Pages [2, 1, 3]', output: 'Reordered [1, 2, 3]' }]}
      faqs={[{ question: 'Can I reverse all pages?', answer: 'Yes, reorder pages into any sequence you need.' }]}
      relatedTools={related(['extract-pdf-pages', 'rotate-pdf', 'merge-pdf'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="application/pdf,.pdf" maxSizeMB={50} label="Drop a PDF to reorder pages" onFilesSelected={(f) => void onSelect(f)} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {file && order.length > 0 && (
          <div className="space-y-2">
            {order.map((pageNum, idx) => (
              <div key={`${pageNum}-${idx}`} className="flex items-center justify-between rounded-lg border border-[var(--ftn-border)] px-3 py-2 text-sm">
                <span>Position {idx + 1}: Original Page {pageNum}</span>
                <div className="flex gap-2">
                  <button type="button" onClick={() => move(idx, -1)} className="rounded border px-2 py-0.5 text-xs">↑</button>
                  <button type="button" onClick={() => move(idx, 1)} className="rounded border px-2 py-0.5 text-xs">↓</button>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => void runReorder()} className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white">Save Reordered PDF</button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};

export const PdfInfoPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [info, setInfo] = useState<PdfMetadataReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      setInfo(await inspectPdfInfo(files[0]));
    } catch {
      setError('Could not inspect PDF metadata.');
    }
  };

  return (
    <ToolPageLayout
      seo={{ title: `PDF Information Viewer | ${SITE_CONFIG.siteName}`, description: 'Inspect PDF page count, page dimensions, title, author, creator, and file size.', siteUrl: SITE_CONFIG.siteUrl, path: '/pdf-info', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="PDF Information Viewer"
      intro="Check page count, page size in points, and embedded PDF document metadata."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'PDF Info', path: '/pdf-info' }]}
      howToUse={['Drop any PDF document.', 'View page count, size, and metadata fields instantly.']}
      examples={[{ title: 'Print Size Check', input: 'brochure.pdf', output: '12 pages • 612 × 792 pt (US Letter)' }]}
      faqs={[{ question: 'What is a point (pt) in PDF dimensions?', answer: '72 points equal 1 inch; 612 × 792 pt is standard US Letter.' }]}
      relatedTools={related(['compress-pdf', 'split-pdf', 'merge-pdf'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <FileDropZone accept="application/pdf,.pdf" maxSizeMB={50} label="Drop a PDF to inspect" onFilesSelected={(f) => void onSelect(f)} onError={setError} />
        {error && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {info && (
          <dl className="grid gap-3 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4 text-sm sm:grid-cols-2">
            <div><dt className="text-xs text-[var(--ftn-muted)]">File</dt><dd className="font-semibold">{info.fileName}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Size</dt><dd className="font-semibold">{info.fileSize}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Pages</dt><dd className="font-semibold">{info.pageCount}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">First Page Size</dt><dd className="font-semibold">{info.firstPageSize}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Title</dt><dd className="font-semibold">{info.title}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Author</dt><dd className="font-semibold">{info.author}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Creator</dt><dd className="font-semibold">{info.creator}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Producer</dt><dd className="font-semibold">{info.producer}</dd></div>
          </dl>
        )}
      </div>
    </ToolPageLayout>
  );
};
