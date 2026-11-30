export interface QrToolDef {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  icon: string;
}

export const QR_TOOLS: QrToolDef[] = [
  { slug: 'qr-code-generator', path: '/qr-code-generator', title: 'QR Code Generator', shortTitle: 'QR Generator', description: 'Create customizable PNG and SVG QR codes for any link or text.', badge: 'Popular', icon: '📱' },
  { slug: 'url-qr', path: '/url-qr', title: 'URL QR Code', shortTitle: 'URL QR', description: 'Turn website links into scannable high-contrast QR codes.', badge: 'Web', icon: '🔗' },
  { slug: 'wifi-qr', path: '/wifi-qr', title: 'Wi-Fi QR Code', shortTitle: 'Wi-Fi QR', description: 'Share Wi-Fi network name and password with one scan.', badge: 'Useful', icon: '📶' },
  { slug: 'text-qr', path: '/text-qr', title: 'Text QR Code', shortTitle: 'Text QR', description: 'Encode plain text notes, codes, or instructions into a QR.', badge: 'Utility', icon: '📝' },
  { slug: 'email-qr', path: '/email-qr', title: 'Email QR Code', shortTitle: 'Email QR', description: 'Pre-fill recipient, subject, and body in a mailto QR code.', badge: 'Contact', icon: '✉️' },
  { slug: 'contact-qr', path: '/contact-qr', title: 'Contact (vCard) QR', shortTitle: 'Contact QR', description: 'Create digital business card QR codes with name, phone, and email.', badge: 'Business', icon: '👤' },
  { slug: 'qr-scanner', path: '/qr-scanner', title: 'QR Code Scanner', shortTitle: 'QR Scanner', description: 'Decode QR codes from uploaded PNG/JPG images in your browser.', badge: 'Decoder', icon: '📷' },
  { slug: 'barcode-generator', path: '/barcode-generator', title: 'Barcode Generator', shortTitle: 'Barcode', description: 'Generate crisp Code 128 SVG barcodes for inventory and labels.', badge: 'Labels', icon: '🏷️' }
];
