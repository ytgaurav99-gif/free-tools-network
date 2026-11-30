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

export const CompressImagePage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState<'image/jpeg' | 'image/webp'>('image/jpeg');
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const compress = async (f: File, q = quality, mime = format) => {
    setError(null);
    try {
      const img = await loadImageFromFile(f);
      const blob = await processImageToBlob(img, { mimeType: mime, quality: q / 100 });
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(URL.createObjectURL(blob));
      setCompressedBlob(blob);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not compress image.');
    }
  };

  const savedPct =
    file && compressedBlob
      ? Math.max(0, Math.round(((file.size - compressedBlob.size) / file.size) * 100))
      : 0;

  return (
    <ToolPageLayout
      seo={{
        title: `Free Image Compressor Online | ${SITE_CONFIG.siteName}`,
        description: 'Compress JPG, PNG, and WebP images right in your browser to reduce file size without uploading.',
        siteUrl: SITE_CONFIG.siteUrl,
        path: '/compress-image',
        siteName: SITE_CONFIG.siteName,
        gscVerification: SITE_CONFIG.gscVerification,
        toolCategory: 'MultimediaApplication'
      }}
      heading="Image Compressor"
      intro="Shrink image file sizes for faster websites, email attachments, and social uploads—processed 100% locally in your browser."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Image Compressor', path: '/compress-image' }
      ]}
      howToUse={[
        'Drop or select a JPG, PNG, or WebP image (up to 30 MB).',
        'Adjust the compression quality slider (70–80% is ideal for web).',
        'Choose JPG or WebP output format.',
        'Click Download Compressed Image to save immediately.'
      ]}
      examples={[
        {
          title: 'Blog Hero Photo',
          input: '2.4 MB DSLR JPEG (1920×1080)',
          output: '~380 KB at 75% quality (~84% smaller)'
        },
        {
          title: 'Product Thumbnail',
          input: '850 KB PNG screenshot',
          output: '~120 KB WebP at 80% quality'
        }
      ]}
      faqs={[
        {
          question: 'Are my photos uploaded to a server?',
          answer: 'No. All compression happens inside your browser using HTML5 Canvas.'
        },
        {
          question: 'Which quality setting should I pick?',
          answer: '70% to 80% usually provides the best balance between crisp visuals and small file size.'
        },
        {
          question: 'Why choose WebP over JPG?',
          answer: 'WebP typically produces 25–35% smaller files than JPG at equivalent visual quality.'
        }
      ]}
      relatedTools={IMAGE_TOOLS.filter((t) =>
        ['resize-image', 'webp-converter', 'jpg-to-png'].includes(t.slug)
      )}
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        <FileDropZone
          accept="image/jpeg,image/png,image/webp"
          maxSizeMB={30}
          label="Drop an image to compress or click to browse"
          helperText="Supports JPG, PNG, and WebP (Max 30 MB)"
          onFilesSelected={(files) => {
            setFile(files[0]);
            void compress(files[0]);
          }}
          onError={setError}
        />

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {file && (
          <div className="grid gap-5 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--ftn-muted)]">
                  Compression Quality: {quality}%
                </label>
                <input
                  type="range"
                  min={15}
                  max={95}
                  value={quality}
                  onChange={(e) => {
                    const q = Number(e.target.value);
                    setQuality(q);
                    void compress(file, q, format);
                  }}
                  className="mt-1 w-full accent-[var(--ftn-accent)]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--ftn-muted)]">
                  Output Format
                </label>
                <select
                  value={format}
                  onChange={(e) => {
                    const next = e.target.value as 'image/jpeg' | 'image/webp';
                    setFormat(next);
                    void compress(file, quality, next);
                  }}
                  className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm text-[var(--ftn-text)]"
                >
                  <option value="image/jpeg">JPG</option>
                  <option value="image/webp">WebP</option>
                </select>
              </div>

              {compressedBlob && (
                <div className="space-y-2 rounded-lg bg-[var(--ftn-surface)] p-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--ftn-muted)]">Original:</span>
                    <strong>{formatBytes(file.size)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ftn-muted)]">Compressed:</span>
                    <strong className="text-[var(--ftn-accent)]">
                      {formatBytes(compressedBlob.size)} ({savedPct}% saved)
                    </strong>
                  </div>
                </div>
              )}

              {compressedBlob && (
                <button
                  type="button"
                  onClick={() => {
                    const base = file.name.replace(/\.[^.]+$/, '');
                    const ext = format === 'image/webp' ? 'webp' : 'jpg';
                    triggerBlobDownload(compressedBlob, `${base}-compressed.${ext}`);
                  }}
                  className="w-full rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--ftn-accent-hover)]"
                >
                  Download Compressed Image
                </button>
              )}
            </div>

            {previewUrl && (
              <div className="flex items-center justify-center rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-2">
                <img src={previewUrl} alt="Compressed preview" className="max-h-60 rounded object-contain" />
              </div>
            )}
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
