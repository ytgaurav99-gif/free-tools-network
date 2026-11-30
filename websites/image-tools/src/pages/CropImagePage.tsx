import React, { useState } from 'react';
import { FileDropZone, ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';
import { loadImageFromFile, processImageToBlob, triggerBlobDownload } from '../utils/imageProcessor';

export const CropImagePage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [cropW, setCropW] = useState(0);
  const [cropH, setCropH] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const f = files[0];
      const img = await loadImageFromFile(f);
      setFile(f);
      setOrigW(img.naturalWidth);
      setOrigH(img.naturalHeight);
      setX(0);
      setY(0);
      setCropW(Math.round(img.naturalWidth * 0.8));
      setCropH(Math.round(img.naturalHeight * 0.8));
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(URL.createObjectURL(f));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleCropDownload = async () => {
    if (!file || cropW <= 0 || cropH <= 0) {
      setError('Crop width and height must be positive numbers.');
      return;
    }
    try {
      const img = await loadImageFromFile(file);
      const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const blob = await processImageToBlob(img, {
        mimeType: mime,
        crop: { x, y, width: cropW, height: cropH },
        quality: 0.92
      });
      const base = file.name.replace(/\.[^.]+$/, '');
      const ext = mime === 'image/png' ? 'png' : 'jpg';
      triggerBlobDownload(blob, `${base}-cropped.${ext}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Crop failed.');
    }
  };

  return (
    <ToolPageLayout
      seo={{
        title: `Free Image Cropper Online | ${SITE_CONFIG.siteName}`,
        description: 'Crop JPG, PNG, and WebP images to exact pixel coordinates in your browser.',
        siteUrl: SITE_CONFIG.siteUrl,
        path: '/crop-image',
        siteName: SITE_CONFIG.siteName,
        gscVerification: SITE_CONFIG.gscVerification,
        toolCategory: 'MultimediaApplication'
      }}
      heading="Image Cropper"
      intro="Trim unwanted edges or isolate a subject using exact X/Y offsets and pixel crop dimensions."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Image Cropper', path: '/crop-image' }
      ]}
      howToUse={[
        'Upload an image from your computer or phone.',
        'Set the starting X and Y coordinates and desired crop Width and Height.',
        'Click Crop & Download to export the trimmed image.'
      ]}
      examples={[
        { title: 'Center Banner Trim', input: '1200×800 photo, X=0, Y=100, 1200×600', output: '1200×600 widescreen banner' }
      ]}
      faqs={[
        {
          question: 'What happens if my crop box exceeds image bounds?',
          answer: 'The cropper automatically clamps the region to the available image boundaries.'
        }
      ]}
      relatedTools={IMAGE_TOOLS.filter((t) =>
        ['resize-image', 'compress-image', 'image-dimension-checker'].includes(t.slug)
      )}
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        <FileDropZone
          accept="image/*"
          maxSizeMB={30}
          label="Drop an image to crop"
          helperText="Supports JPG, PNG, WebP (Max 30 MB)"
          onFilesSelected={(files) => void onSelect(files)}
          onError={setError}
        />

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {file && (
          <div className="grid gap-5 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-sm text-[var(--ftn-muted)]">
                Original: <strong className="text-[var(--ftn-text)]">{origW} × {origH} px</strong>
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Start X (px)</label>
                  <input
                    type="number"
                    min={0}
                    max={Math.max(0, origW - 1)}
                    value={x}
                    onChange={(e) => setX(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Start Y (px)</label>
                  <input
                    type="number"
                    min={0}
                    max={Math.max(0, origH - 1)}
                    value={y}
                    onChange={(e) => setY(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Crop Width (px)</label>
                  <input
                    type="number"
                    min={1}
                    max={origW}
                    value={cropW}
                    onChange={(e) => setCropW(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Crop Height (px)</label>
                  <input
                    type="number"
                    min={1}
                    max={origH}
                    value={cropH}
                    onChange={(e) => setCropH(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleCropDownload()}
                className="w-full rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--ftn-accent-hover)]"
              >
                Crop &amp; Download
              </button>
            </div>

            {previewUrl && (
              <div className="flex items-center justify-center rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-2">
                <img src={previewUrl} alt="Source image preview" className="max-h-60 rounded object-contain" />
              </div>
            )}
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
