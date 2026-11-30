export interface ImageToolDef {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  icon: string;
}

export const IMAGE_TOOLS: ImageToolDef[] = [
  {
    slug: 'compress-image',
    path: '/compress-image',
    title: 'Image Compressor',
    shortTitle: 'Compress',
    description: 'Reduce JPG and WebP file sizes in your browser while preserving visual clarity.',
    badge: 'Popular',
    icon: '⚡'
  },
  {
    slug: 'resize-image',
    path: '/resize-image',
    title: 'Image Resizer',
    shortTitle: 'Resize',
    description: 'Change pixel dimensions with optional aspect-ratio locking and social presets.',
    badge: 'Essential',
    icon: '📐'
  },
  {
    slug: 'jpg-to-png',
    path: '/jpg-to-png',
    title: 'JPG to PNG Converter',
    shortTitle: 'JPG → PNG',
    description: 'Convert JPEG photos into lossless PNG images instantly on your device.',
    badge: 'Converter',
    icon: '🔄'
  },
  {
    slug: 'png-to-jpg',
    path: '/png-to-jpg',
    title: 'PNG to JPG Converter',
    shortTitle: 'PNG → JPG',
    description: 'Convert PNG files to lightweight JPG with custom background fill and quality.',
    badge: 'Converter',
    icon: '🖼️'
  },
  {
    slug: 'webp-converter',
    path: '/webp-converter',
    title: 'WebP Converter',
    shortTitle: 'WebP',
    description: 'Convert JPG or PNG to modern WebP, or export WebP back to PNG and JPG.',
    badge: 'Web Perf',
    icon: '🌐'
  },
  {
    slug: 'crop-image',
    path: '/crop-image',
    title: 'Image Cropper',
    shortTitle: 'Crop',
    description: 'Trim images to exact pixel coordinates with live visual crop preview.',
    badge: 'Editor',
    icon: '✂️'
  },
  {
    slug: 'image-to-pdf',
    path: '/image-to-pdf',
    title: 'Image to PDF',
    shortTitle: 'Img → PDF',
    description: 'Combine one or multiple images into a single downloadable PDF document.',
    badge: 'Document',
    icon: '📄'
  },
  {
    slug: 'image-metadata',
    path: '/image-metadata',
    title: 'Image Metadata Viewer',
    shortTitle: 'Metadata',
    description: 'Inspect dimensions, file size, MIME type, megapixels, and JPEG EXIF headers.',
    badge: 'Inspector',
    icon: '🔍'
  },
  {
    slug: 'image-dimension-checker',
    path: '/image-dimension-checker',
    title: 'Image Dimension Checker',
    shortTitle: 'Dimensions',
    description: 'Check exact width, height, aspect ratio, and orientation for multiple images.',
    badge: 'Inspector',
    icon: '📏'
  }
];
