export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, idx);
  return `${value.toFixed(idx === 0 ? 0 : 2)} ${units[idx]}`;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function computeAspectRatio(width: number, height: number): string {
  if (width <= 0 || height <= 0) return 'N/A';
  const divisor = gcd(width, height);
  return `${Math.round(width / divisor)}:${Math.round(height / divisor)}`;
}

export function getOrientation(width: number, height: number): 'Landscape' | 'Portrait' | 'Square' {
  if (width > height) return 'Landscape';
  if (height > width) return 'Portrait';
  return 'Square';
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Unable to decode "${file.name}" as an image.`));
    };
    img.src = url;
  });
}

export interface ProcessImageOptions {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  quality?: number;
  width?: number;
  height?: number;
  backgroundColor?: string;
  crop?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export function processImageToBlob(
  img: HTMLImageElement,
  options: ProcessImageOptions
): Promise<Blob> {
  const sx = options.crop ? Math.max(0, options.crop.x) : 0;
  const sy = options.crop ? Math.max(0, options.crop.y) : 0;
  const sw = options.crop ? Math.max(1, Math.min(options.crop.width, img.naturalWidth - sx)) : img.naturalWidth;
  const sh = options.crop ? Math.max(1, Math.min(options.crop.height, img.naturalHeight - sy)) : img.naturalHeight;

  const targetW = Math.max(1, Math.round(options.width ?? sw));
  const targetH = Math.max(1, Math.round(options.height ?? sh));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return Promise.reject(new Error('Canvas 2D context is unavailable in this browser.'));
  }

  if (options.backgroundColor || options.mimeType === 'image/jpeg') {
    ctx.fillStyle = options.backgroundColor || '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to encode image output.'));
          return;
        }
        resolve(blob);
      },
      options.mimeType,
      options.quality ?? 0.85
    );
  });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface ImageMetadataInfo {
  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  fileSizeFormatted: string;
  lastModified: string;
  width: number;
  height: number;
  megapixels: string;
  aspectRatio: string;
  orientation: 'Landscape' | 'Portrait' | 'Square';
  hasExifMarker: boolean;
}

export async function inspectImageMetadata(file: File): Promise<ImageMetadataInfo> {
  const img = await loadImageFromFile(file);
  const headerSlice = await file.slice(0, 65536).arrayBuffer();
  const bytes = new Uint8Array(headerSlice);

  let hasExifMarker = false;
  for (let i = 0; i < bytes.length - 5; i++) {
    if (
      bytes[i] === 0x45 &&
      bytes[i + 1] === 0x78 &&
      bytes[i + 2] === 0x69 &&
      bytes[i + 3] === 0x66 &&
      bytes[i + 4] === 0x00
    ) {
      hasExifMarker = true;
      break;
    }
  }

  return {
    fileName: file.name,
    mimeType: file.type || 'unknown',
    fileSizeBytes: file.size,
    fileSizeFormatted: formatBytes(file.size),
    lastModified: new Date(file.lastModified).toLocaleString(),
    width: img.naturalWidth,
    height: img.naturalHeight,
    megapixels: ((img.naturalWidth * img.naturalHeight) / 1_000_000).toFixed(2),
    aspectRatio: computeAspectRatio(img.naturalWidth, img.naturalHeight),
    orientation: getOrientation(img.naturalWidth, img.naturalHeight),
    hasExifMarker
  };
}
