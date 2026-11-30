import React, { useState } from 'react';
import { FileDropZone, ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';
import {
  computeAspectRatio,
  formatBytes,
  getOrientation,
  loadImageFromFile
} from '../utils/imageProcessor';

interface DimensionRow {
  name: string;
  width: number;
  height: number;
  ratio: string;
  orientation: string;
  size: string;
}

export const ImageDimensionPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate
}) => {
  const [rows, setRows] = useState<DimensionRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (files: File[]) => {
    setError(null);
    try {
      const results: DimensionRow[] = [];
      for (const file of files) {
        const img = await loadImageFromFile(file);
        results.push({
          name: file.name,
          width: img.naturalWidth,
          height: img.naturalHeight,
          ratio: computeAspectRatio(img.naturalWidth, img.naturalHeight),
          orientation: getOrientation(img.naturalWidth, img.naturalHeight),
          size: formatBytes(file.size)
        });
      }
      setRows(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read image dimensions.');
    }
  };

  return (
    <ToolPageLayout
      seo={{
        title: `Image Dimension Checker Online | ${SITE_CONFIG.siteName}`,
        description: 'Check exact width, height, aspect ratio, and orientation of one or multiple images.',
        siteUrl: SITE_CONFIG.siteUrl,
        path: '/image-dimension-checker',
        siteName: SITE_CONFIG.siteName,
        gscVerification: SITE_CONFIG.gscVerification,
        toolCategory: 'UtilitiesApplication'
      }}
      heading="Image Dimension Checker"
      intro="Verify exact pixel dimensions, simplified aspect ratios, and orientation for single or batch images."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Image Dimension Checker', path: '/image-dimension-checker' }
      ]}
      howToUse={[
        'Drop one or more image files into the checker.',
        'View width, height, aspect ratio, and file size in a clean table.'
      ]}
      examples={[
        { title: '16:9 Banner Verification', input: 'hero.png', output: '1920 × 1080 px • 16:9 • Landscape' }
      ]}
      faqs={[
        {
          question: 'Can I check multiple images at once?',
          answer: 'Yes, select multiple images together and all dimensions appear in one table.'
        }
      ]}
      relatedTools={IMAGE_TOOLS.filter((t) =>
        ['resize-image', 'crop-image', 'image-metadata'].includes(t.slug)
      )}
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        <FileDropZone
          accept="image/*"
          multiple={true}
          maxSizeMB={40}
          label="Drop one or more images to check dimensions"
          helperText="Instant browser-side measurement"
          onFilesSelected={(files) => void onSelect(files)}
          onError={setError}
        />

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {rows.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-[var(--ftn-border)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--ftn-surface-alt)] text-xs uppercase text-[var(--ftn-muted)]">
                <tr>
                  <th className="px-4 py-3">File</th>
                  <th className="px-4 py-3">Width × Height</th>
                  <th className="px-4 py-3">Aspect Ratio</th>
                  <th className="px-4 py-3">Orientation</th>
                  <th className="px-4 py-3">Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ftn-border)] bg-[var(--ftn-surface)]">
                {rows.map((r, i) => (
                  <tr key={`${r.name}-${i}`}>
                    <td className="px-4 py-3 font-medium">{r.name}</td>
                    <td className="px-4 py-3">{r.width} × {r.height} px</td>
                    <td className="px-4 py-3">{r.ratio}</td>
                    <td className="px-4 py-3">{r.orientation}</td>
                    <td className="px-4 py-3">{r.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
