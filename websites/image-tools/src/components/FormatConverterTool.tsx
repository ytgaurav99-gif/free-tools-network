import React, { useState } from 'react';
import { FileDropZone } from '@ftn/common-components';
import {
  formatBytes,
  loadImageFromFile,
  processImageToBlob,
  triggerBlobDownload
} from '../utils/imageProcessor';

interface FormatConverterToolProps {
  accept: string;
  targetMime: 'image/png' | 'image/jpeg' | 'image/webp';
  targetExt: 'png' | 'jpg' | 'webp';
  allowQuality?: boolean;
  allowBgColor?: boolean;
  allowTargetSwitch?: boolean;
}

export const FormatConverterTool: React.FC<FormatConverterToolProps> = ({
  accept,
  targetMime,
  targetExt,
  allowQuality = false,
  allowBgColor = false,
  allowTargetSwitch = false
}) => {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [selectedMime, setSelectedMime] = useState<'image/png' | 'image/jpeg' | 'image/webp'>(targetMime);
  const [quality, setQuality] = useState(88);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const extMap: Record<'image/png' | 'image/jpeg' | 'image/webp', string> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp'
  };

  const handleConvert = async (
    file: File,
    mime = selectedMime,
    q = quality,
    bg = bgColor
  ) => {
    setBusy(true);
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      const blob = await processImageToBlob(img, {
        mimeType: mime,
        quality: q / 100,
        backgroundColor: mime === 'image/jpeg' ? bg : undefined
      });
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(URL.createObjectURL(blob));
      setResultBlob(blob);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed.');
    } finally {
      setBusy(false);
    }
  };

  const onFilesSelected = (files: File[]) => {
    const f = files[0];
    setSourceFile(f);
    void handleConvert(f);
  };

  const activeExt = allowTargetSwitch ? extMap[selectedMime] : targetExt;

  return (
    <div className="space-y-5">
      <FileDropZone
        accept={accept}
        maxSizeMB={30}
        label="Drop an image here or click to select"
        helperText="Processed locally in your browser (Max 30 MB)"
        onFilesSelected={onFilesSelected}
        onError={setError}
      />

      {error && (
        <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {sourceFile && (
        <div className="grid gap-4 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-2">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[var(--ftn-text)]">
              Source: {sourceFile.name} ({formatBytes(sourceFile.size)})
            </p>

            {allowTargetSwitch && (
              <div>
                <label className="block text-xs font-semibold text-[var(--ftn-muted)]">
                  Output Format
                </label>
                <select
                  value={selectedMime}
                  onChange={(e) => {
                    const next = e.target.value as 'image/png' | 'image/jpeg' | 'image/webp';
                    setSelectedMime(next);
                    void handleConvert(sourceFile, next);
                  }}
                  className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm text-[var(--ftn-text)]"
                >
                  <option value="image/webp">WebP (Smallest size)</option>
                  <option value="image/png">PNG (Lossless)</option>
                  <option value="image/jpeg">JPG (Universal)</option>
                </select>
              </div>
            )}

            {(allowQuality || selectedMime !== 'image/png') && (
              <div>
                <label className="block text-xs font-semibold text-[var(--ftn-muted)]">
                  Quality: {quality}%
                </label>
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={quality}
                  onChange={(e) => {
                    const q = Number(e.target.value);
                    setQuality(q);
                    void handleConvert(sourceFile, selectedMime, q);
                  }}
                  className="mt-1 w-full accent-[var(--ftn-accent)]"
                />
              </div>
            )}

            {allowBgColor && (
              <div className="flex items-center gap-3">
                <label className="text-xs font-semibold text-[var(--ftn-muted)]">
                  Transparency Fill:
                </label>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => {
                    setBgColor(e.target.value);
                    void handleConvert(sourceFile, selectedMime, quality, e.target.value);
                  }}
                  className="h-8 w-12 cursor-pointer rounded border border-[var(--ftn-border)]"
                />
              </div>
            )}

            {resultBlob && (
              <div className="pt-2">
                <p className="mb-2 text-xs font-medium text-[var(--ftn-muted)]">
                  Output size: <strong className="text-[var(--ftn-text)]">{formatBytes(resultBlob.size)}</strong>
                </p>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    const base = sourceFile.name.replace(/\.[^.]+$/, '');
                    triggerBlobDownload(resultBlob, `${base}.${activeExt}`);
                  }}
                  className="rounded-lg bg-[var(--ftn-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--ftn-accent-hover)] disabled:opacity-50"
                >
                  {busy ? 'Converting...' : `Download .${activeExt.toUpperCase()}`}
                </button>
              </div>
            )}
          </div>

          {previewUrl && (
            <div className="flex items-center justify-center rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-2">
              <img
                src={previewUrl}
                alt="Converted output preview"
                className="max-h-56 rounded object-contain"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
