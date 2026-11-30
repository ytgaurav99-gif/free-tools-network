import React, { useState } from 'react';
import { FileDropZone, ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';
import { inspectImageMetadata, type ImageMetadataInfo } from '../utils/imageProcessor';

export const ImageMetadataPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate
}) => {
  const [meta, setMeta] = useState<ImageMetadataInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const info = await inspectImageMetadata(files[0]);
      setMeta(info);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read metadata.');
    }
  };

  return (
    <ToolPageLayout
      seo={{
        title: `Image Metadata Viewer Online | ${SITE_CONFIG.siteName}`,
        description: 'View image file size, MIME type, dimensions, megapixels, aspect ratio, and EXIF header presence.',
        siteUrl: SITE_CONFIG.siteUrl,
        path: '/image-metadata',
        siteName: SITE_CONFIG.siteName,
        gscVerification: SITE_CONFIG.gscVerification,
        toolCategory: 'UtilitiesApplication'
      }}
      heading="Image Metadata Viewer"
      intro="Inspect technical properties and check whether an image contains embedded EXIF camera metadata—locally in your browser."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Image Metadata Viewer', path: '/image-metadata' }
      ]}
      howToUse={[
        'Drop or select any image file.',
        'Review dimensions, megapixels, MIME type, and EXIF marker status immediately.'
      ]}
      examples={[
        { title: 'Camera Photo Check', input: 'IMG_2041.jpg', output: '4032×3024 (12.19 MP), 4:3, EXIF Present: Yes' }
      ]}
      faqs={[
        {
          question: 'How do I strip EXIF metadata for privacy?',
          answer: 'Re-saving the image through our Image Compressor or JPG to PNG tool creates a clean Canvas export without EXIF headers.'
        }
      ]}
      relatedTools={IMAGE_TOOLS.filter((t) =>
        ['image-dimension-checker', 'compress-image', 'resize-image'].includes(t.slug)
      )}
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        <FileDropZone
          accept="image/*"
          maxSizeMB={40}
          label="Drop an image to inspect metadata"
          helperText="Private client-side inspection (Max 40 MB)"
          onFilesSelected={(files) => void onSelect(files)}
          onError={setError}
        />

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {meta && (
          <dl className="grid gap-3 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4 text-sm sm:grid-cols-2">
            <div><dt className="text-xs text-[var(--ftn-muted)]">File Name</dt><dd className="font-semibold">{meta.fileName}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">MIME Type</dt><dd className="font-semibold">{meta.mimeType}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">File Size</dt><dd className="font-semibold">{meta.fileSizeFormatted} ({meta.fileSizeBytes.toLocaleString()} bytes)</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Dimensions</dt><dd className="font-semibold">{meta.width} × {meta.height} px</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Megapixels</dt><dd className="font-semibold">{meta.megapixels} MP</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Aspect Ratio &amp; Orientation</dt><dd className="font-semibold">{meta.aspectRatio} ({meta.orientation})</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">EXIF Header Present</dt><dd className="font-semibold">{meta.hasExifMarker ? 'Yes (APP1 EXIF detected)' : 'No EXIF marker found'}</dd></div>
            <div><dt className="text-xs text-[var(--ftn-muted)]">Last Modified</dt><dd className="font-semibold">{meta.lastModified}</dd></div>
          </dl>
        )}
      </div>
    </ToolPageLayout>
  );
};
