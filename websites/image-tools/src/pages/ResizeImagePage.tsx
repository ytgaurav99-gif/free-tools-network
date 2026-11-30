import React, { useState } from 'react';
import { FileDropZone, ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';
import { loadImageFromFile, processImageToBlob, triggerBlobDownload } from '../utils/imageProcessor';

export const ResizeImagePage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const img = await loadImageFromFile(files[0]);
      setFile(files[0]);
      setOrigW(img.naturalWidth);
      setOrigH(img.naturalHeight);
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleWidthChange = (nextW: number) => {
    setWidth(nextW);
    if (lockRatio && origW > 0 && nextW > 0) {
      setHeight(Math.max(1, Math.round((nextW / origW) * origH)));
    }
  };

  const handleHeightChange = (nextH: number) => {
    setHeight(nextH);
    if (lockRatio && origH > 0 && nextH > 0) {
      setWidth(Math.max(1, Math.round((nextH / origH) * origW)));
    }
  };

  const handleDownload = async () => {
    if (!file || width <= 0 || height <= 0) {
      setError('Please enter valid positive width and height values.');
      return;
    }
    try {
      const img = await loadImageFromFile(file);
      const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const blob = await processImageToBlob(img, { mimeType: mime, width, height, quality: 0.92 });
      const base = file.name.replace(/\.[^.]+$/, '');
      const ext = mime === 'image/png' ? 'png' : 'jpg';
      triggerBlobDownload(blob, `${base}-${width}x${height}.${ext}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Resize failed.');
    }
  };

  return (
    <ToolPageLayout
      seo={{
        title: `Free Image Resizer Online | ${SITE_CONFIG.siteName}`,
        description: 'Resize JPG, PNG, and WebP images to exact pixel dimensions with optional aspect-ratio locking.',
        siteUrl: SITE_CONFIG.siteUrl,
        path: '/resize-image',
        siteName: SITE_CONFIG.siteName,
        gscVerification: SITE_CONFIG.gscVerification,
        toolCategory: 'MultimediaApplication'
      }}
      heading="Image Resizer"
      intro="Resize photos and graphics to exact pixel widths and heights in your browser while preserving aspect ratio."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Image Resizer', path: '/resize-image' }
      ]}
      howToUse={[
        'Upload any JPG, PNG, or WebP image.',
        'Enter your desired Width or Height in pixels.',
        'Keep "Lock Aspect Ratio" checked to avoid stretching.',
        'Click Resize & Download to save the new image.'
      ]}
      examples={[
        { title: 'YouTube Thumbnail', input: '3840×2160 4K photo', output: '1280×720 HD thumbnail' },
        { title: 'Square Profile Avatar', input: '1200×1200 photo', output: '400×400 avatar' }
      ]}
      faqs={[
        {
          question: 'Does resizing reduce image quality?',
          answer: 'Downscaling preserves sharp detail. Enlarging far beyond original dimensions may soften edges.'
        },
        {
          question: 'What does Lock Aspect Ratio do?',
          answer: 'It automatically calculates the matching height or width so your image never looks squished.'
        }
      ]}
      relatedTools={IMAGE_TOOLS.filter((t) =>
        ['compress-image', 'crop-image', 'image-dimension-checker'].includes(t.slug)
      )}
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        <FileDropZone
          accept="image/*"
          maxSizeMB={30}
          label="Drop an image to resize"
          helperText="JPG, PNG, WebP supported (Max 30 MB)"
          onFilesSelected={(files) => void onSelect(files)}
          onError={setError}
        />

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {file && (
          <div className="space-y-4 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4">
            <p className="text-sm text-[var(--ftn-muted)]">
              Original dimensions: <strong className="text-[var(--ftn-text)]">{origW} × {origH} px</strong>
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Width (px)</label>
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={width}
                  onChange={(e) => handleWidthChange(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm text-[var(--ftn-text)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Height (px)</label>
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={height}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm text-[var(--ftn-text)]"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-[var(--ftn-text)]">
              <input
                type="checkbox"
                checked={lockRatio}
                onChange={(e) => setLockRatio(e.target.checked)}
                className="accent-[var(--ftn-accent)]"
              />
              Lock Aspect Ratio
            </label>

            <div>
              <button
                type="button"
                onClick={() => void handleDownload()}
                className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--ftn-accent-hover)]"
              >
                Resize &amp; Download
              </button>
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
