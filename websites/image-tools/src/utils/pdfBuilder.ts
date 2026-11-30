/**
 * Lightweight, zero-dependency browser-side PDF 1.4 builder for JPEG image streams.
 */

export interface PdfImagePage {
  jpegBytes: Uint8Array;
  width: number;
  height: number;
}

export function buildPdfFromJpegs(pages: PdfImagePage[]): Blob {
  if (pages.length === 0) {
    throw new Error('At least one image is required to generate a PDF.');
  }

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // object 0
  let byteLength = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteLength += bytes.length;
  };

  const pushText = (text: string) => {
    pushBytes(encoder.encode(text));
  };

  pushText('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // Object 1: Catalog, Object 2: Pages
  const pageObjIds: number[] = [];
  let nextObjId = 3;
  for (let i = 0; i < pages.length; i++) {
    pageObjIds.push(nextObjId);
    nextObjId += 3; // page, content, image XObject
  }

  // Obj 1: Catalog
  offsets.push(byteLength);
  pushText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Obj 2: Pages
  offsets.push(byteLength);
  pushText(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`
  );

  // Page triples
  pages.forEach((page, index) => {
    const pageId = pageObjIds[index];
    const contentId = pageId + 1;
    const imageId = pageId + 2;

    const w = Math.max(1, Math.round(page.width));
    const h = Math.max(1, Math.round(page.height));

    // Page object
    offsets.push(byteLength);
    pushText(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );

    // Content stream
    const streamCmd = `q\n${w} 0 0 ${h} 0 0 cm\n/Im0 Do\nQ\n`;
    offsets.push(byteLength);
    pushText(
      `${contentId} 0 obj\n<< /Length ${streamCmd.length} >>\nstream\n${streamCmd}endstream\nendobj\n`
    );

    // Image XObject (DCTDecode)
    offsets.push(byteLength);
    pushText(
      `${imageId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpegBytes.length} >>\nstream\n`
    );
    pushBytes(page.jpegBytes);
    pushText('\nendstream\nendobj\n');
  });

  const xrefStart = byteLength;
  const totalObjects = offsets.length;
  pushText(`xref\n0 ${totalObjects}\n0000000000 65535 f \n`);
  for (let i = 1; i < totalObjects; i++) {
    pushText(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushText(`trailer\n<< /Size ${totalObjects} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);

  return new Blob(chunks as BlobPart[], { type: 'application/pdf' });
}
