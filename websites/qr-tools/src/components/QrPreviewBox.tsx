import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrPreviewBoxProps {
  value: string;
  filename?: string;
}

export const QrPreviewBox: React.FC<QrPreviewBoxProps> = ({ value, filename = 'qrcode' }) => {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [svgStr, setSvgStr] = useState<string>('');
  const [fgColor, setFgColor] = useState('#0f172a');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(260);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (!value.trim()) {
      setDataUrl('');
      setSvgStr('');
      return;
    }
    setError(null);
    void Promise.all([
      QRCode.toDataURL(value, { width: size, margin: 2, color: { dark: fgColor, light: bgColor } }),
      QRCode.toString(value, { type: 'svg', margin: 2, color: { dark: fgColor, light: bgColor } })
    ])
      .then(([url, svg]) => {
        if (active) {
          setDataUrl(url);
          setSvgStr(svg);
        }
      })
      .catch(() => {
        if (active) setError('Content is too long for a standard QR code.');
      });
    return () => {
      active = false;
    };
  }, [value, size, fgColor, bgColor]);

  const downloadPng = () => {
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${filename}.png`;
    a.click();
  };

  const downloadSvg = () => {
    if (!svgStr) return;
    const blob = new Blob([svgStr], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="mt-5 grid gap-5 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-2">
      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs font-semibold text-[var(--ftn-muted)]">
            Foreground <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="h-7 w-10 rounded" />
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-[var(--ftn-muted)]">
            Background <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-7 w-10 rounded" />
          </label>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--ftn-muted)]">Size: {size}px</label>
          <input type="range" min={160} max={512} value={size} onChange={(e) => setSize(Number(e.target.value))} className="mt-1 w-full accent-[var(--ftn-accent)]" />
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <button type="button" disabled={!dataUrl} onClick={downloadPng} className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50">Download PNG</button>
          <button type="button" disabled={!svgStr} onClick={downloadSvg} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-4 py-2 text-xs font-semibold text-[var(--ftn-text)] disabled:opacity-50">Download SVG</button>
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
      <div className="flex items-center justify-center rounded-lg border border-[var(--ftn-border)] bg-white p-4">
        {dataUrl ? <img src={dataUrl} alt="Generated QR code" className="max-h-56" /> : <span className="text-xs text-slate-400">Enter details to preview QR</span>}
      </div>
    </div>
  );
};
