export interface PdfToolDef {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  icon: string;
}

export const PDF_TOOLS: PdfToolDef[] = [
  { slug: 'merge-pdf', path: '/merge-pdf', title: 'Merge PDF', shortTitle: 'Merge', description: 'Combine multiple PDF files into one document in your preferred order.', badge: 'Popular', icon: '📑' },
  { slug: 'split-pdf', path: '/split-pdf', title: 'Split PDF', shortTitle: 'Split', description: 'Split a PDF into individual pages or custom page range files.', badge: 'Essential', icon: '✂️' },
  { slug: 'compress-pdf', path: '/compress-pdf', title: 'Compress PDF', shortTitle: 'Compress', description: 'Optimize PDF structure with object streams and strip redundant metadata.', badge: 'Optimize', icon: '⚡' },
  { slug: 'rotate-pdf', path: '/rotate-pdf', title: 'Rotate PDF', shortTitle: 'Rotate', description: 'Rotate all or selected PDF pages by 90°, 180°, or 270°.', badge: 'Editor', icon: '🔄' },
  { slug: 'images-to-pdf', path: '/images-to-pdf', title: 'Images to PDF', shortTitle: 'Images → PDF', description: 'Convert JPG and PNG images into a clean multi-page PDF.', badge: 'Converter', icon: '🖼️' },
  { slug: 'extract-pdf-pages', path: '/extract-pdf-pages', title: 'PDF Page Extractor', shortTitle: 'Extract', description: 'Extract specific pages or ranges (e.g. 1, 3-5) into a new PDF.', badge: 'Utility', icon: '📤' },
  { slug: 'reorder-pdf-pages', path: '/reorder-pdf-pages', title: 'PDF Page Reordering', shortTitle: 'Reorder', description: 'Rearrange PDF page sequence before exporting a clean PDF.', badge: 'Editor', icon: '↕️' },
  { slug: 'pdf-info', path: '/pdf-info', title: 'PDF Information Viewer', shortTitle: 'PDF Info', description: 'Inspect page count, dimensions, title, author, creator, and size.', badge: 'Inspector', icon: '🔍' }
];
