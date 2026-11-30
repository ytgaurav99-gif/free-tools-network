import React, { useState } from 'react';
import { FileDropZone, ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';
import {
  formatBytes,
  loadImageFromFile,
  processImageToBlob,
  triggerBlobDownload
} from '../utils/imageProcessor';
import { buildPdfFromJpegs } from '../utils/pdfBuilder';

export const ImageToPdfPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleGeneratePdf = async () => {
    if (files.length === 0) {
      setError('Please add at least one image first.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const pages = [];
      for (const file of files) {
        const img = await loadImageFromFile(file);
        const jpegBlob = await processImageToBlob(img, {
          mimeType: 'image/jpeg',
          quality: 0.9,
          backgroundColor: '#ffffff'
        });
        const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
        pages.push({ jpegBytes, width: img.naturalWidth, height: img.naturalHeight });
      }
      const pdfBlob = buildPdfFromJpegs(pages);
      triggerBlobDownload(pdfBlob, 'images-combined.pdf');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PDF generation failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolPageLayout
      seo={{
        title: `Image to PDF Converter Online Free | ${SITE_CONFIG.siteName}`,
        description: 'Convert one or multiple JPG, PNG, and WebP images into a single PDF file privately in your browser.',
        siteUrl: SITE_CONFIG.siteUrl,
        path: '/image-to-pdf',
        siteName: SITE_CONFIG.siteName,
        gscVerification: SITE_CONFIG.gscVerification,
        toolCategory: 'UtilitiesApplication'
      }}
      heading="Image to PDF"
      intro="Combine receipts, scanned pages, or photos into a clean multi-page PDF document without uploading anything."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Image to PDF', path: '/image-to-pdf' }
      ]}
      howToUse={[
        'Select or drop one or multiple JPG, PNG, or WebP images.',
        'Review the list and remove any unwanted files.',
        'Click Create & Download PDF to generate your multi-page document.'
      ]}
      examples={[
        { title: 'Scanned Receipts', input: '3 mobile photos (JPG/PNG)', output: '1 combined 3-page PDF file' }
      ]}
      faqs={[
        {
          question: 'Is there a limit on how many images I can add?',
          answer: 'Processing runs in your browser memory, so 1–25 standard photos work smoothly on most devices.'
        }
      ]}
      relatedTools={IMAGE_TOOLS.filter((t) =>
        ['compress-image', 'resize-image', 'png-to-jpg'].includes(t.slug)
      )}
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        <FileDropZone
          accept="image/jpeg,image/png,image/webp"
          multiple={true}
          maxSizeMB={25}
          label="Drop one or more images here"
          helperText="Supports JPG, PNG, WebP (Max 25 MB per file)"
          onFilesSelected={(selected) => setFiles((prev) => [...prev, ...selected])}
          onError={setError}
        />

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {files.length > 0 && (
          <div className="space-y-3 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[var(--ftn-text)]">
                {files.length} image{files.length > 1 ? 's' : ''} queued
              </span>
              <button
                type="button"
                onClick={() => setFiles([])}
                className="text-xs font-semibold text-[var(--ftn-muted)] hover:text-red-600"
              >
                Clear All
              </button>
            </div>
            <ul className="space-y-2 text-sm">
              {files.map((f, idx) => (
                <li
                  key={`${f.name}-${idx}`}
                  className="flex items-center justify-between rounded-lg bg-[var(--ftn-surface)] px-3 py-2"
                >
                  <span className="truncate">
                    {idx + 1}. {f.name} ({formatBytes(f.size)})
                  </span>
                  <button
                    type="button"
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    className="ml-3 text-xs text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleGeneratePdf()}
              className="w-full rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--ftn-accent-hover)] disabled:opacity-50"
            >
              {busy ? 'Building PDF...' : 'Create & Download PDF'}
            </button>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
