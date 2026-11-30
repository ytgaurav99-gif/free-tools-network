import React, { useState } from 'react';
import { FileDropZone, ToolPageLayout } from '@ftn/common-components';
import jsQR from 'jsqr';
import { QrPreviewBox } from '../components/QrPreviewBox';
import { SITE_CONFIG } from '../config/site';
import { QR_TOOLS } from '../data/tools';
import { encodeCode128B } from '../utils/code128';
import { buildEmailPayload, buildVCardPayload, buildWifiPayload } from '../utils/qrPayload';

type NavProps = { onNavigate: (path: string) => void };
const related = (slugs: string[]) => QR_TOOLS.filter((t) => slugs.includes(t.slug));

export const QrGeneratorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('https://example.com');
  return (
    <ToolPageLayout
      seo={{ title: `Free QR Code Generator | ${SITE_CONFIG.siteName}`, description: 'Create custom PNG and SVG QR codes in your browser with zero tracking redirects.', siteUrl: SITE_CONFIG.siteUrl, path: '/qr-code-generator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="QR Code Generator"
      intro="Generate crisp, static PNG or SVG QR codes for any link, message, or identifier."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'QR Generator', path: '/qr-code-generator' }]}
      howToUse={['Type or paste any URL or text.', 'Customize colors and pixel size.', 'Download as PNG or scalable SVG.']}
      examples={[{ title: 'Website Link', input: 'https://example.com', output: 'High-contrast PNG/SVG QR' }]}
      faqs={[{ question: 'Do these QR codes expire?', answer: 'No. They encode your data directly with no intermediary redirect server.' }]}
      relatedTools={related(['url-qr', 'wifi-qr', 'barcode-generator'])}
      onNavigate={onNavigate}
    >
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter URL or text..." className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      <QrPreviewBox value={text} filename="qr-code" />
    </ToolPageLayout>
  );
};

export const UrlQrPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [url, setUrl] = useState('https://');
  return (
    <ToolPageLayout
      seo={{ title: `URL QR Code Generator | ${SITE_CONFIG.siteName}`, description: 'Turn any website URL into a scannable QR code in PNG or SVG format.', siteUrl: SITE_CONFIG.siteUrl, path: '/url-qr', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="URL QR Code Generator"
      intro="Create direct website link QR codes for menus, posters, and packaging."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'URL QR', path: '/url-qr' }]}
      howToUse={['Enter your full https:// URL.', 'Preview and download PNG or SVG.']}
      examples={[{ title: 'Menu Link', input: 'https://cafe.example.com/menu', output: 'Scannable table QR' }]}
      faqs={[{ question: 'Should I include https://?', answer: 'Yes, including https:// ensures mobile cameras open the link immediately.' }]}
      relatedTools={related(['qr-code-generator', 'wifi-qr', 'contact-qr'])}
      onNavigate={onNavigate}
    >
      <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://your-site.com" className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      <QrPreviewBox value={url} filename="url-qr" />
    </ToolPageLayout>
  );
};

export const WifiQrPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [enc, setEnc] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const payload = ssid.trim() ? buildWifiPayload(ssid, password, enc) : '';
  return (
    <ToolPageLayout
      seo={{ title: `Wi-Fi QR Code Generator | ${SITE_CONFIG.siteName}`, description: 'Generate a Wi-Fi QR code so guests can connect without typing passwords.', siteUrl: SITE_CONFIG.siteUrl, path: '/wifi-qr', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Wi-Fi QR Code Generator"
      intro="Let guests join your Wi-Fi network in one scan—your password never leaves your browser."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Wi-Fi QR', path: '/wifi-qr' }]}
      howToUse={['Enter your Wi-Fi network name (SSID).', 'Enter the password and security type (WPA/WPA2).', 'Print or save the generated QR code.']}
      examples={[{ title: 'Guest Wi-Fi', input: 'SSID: GuestNet, WPA', output: 'WIFI:T:WPA;S:GuestNet;...' }]}
      faqs={[{ question: 'Is my Wi-Fi password sent to any server?', answer: 'No, the QR code is generated locally in your browser.' }]}
      relatedTools={related(['qr-code-generator', 'text-qr', 'qr-scanner'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <input type="text" value={ssid} onChange={(e) => setSsid(e.target.value)} placeholder="Network Name (SSID)" className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" disabled={enc === 'nopass'} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm disabled:opacity-50" />
        <select value={enc} onChange={(e) => setEnc(e.target.value as 'WPA' | 'WEP' | 'nopass')} className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm">
          <option value="WPA">WPA / WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">No Password</option>
        </select>
      </div>
      <QrPreviewBox value={payload} filename="wifi-qr" />
    </ToolPageLayout>
  );
};

export const TextQrPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [text, setText] = useState('');
  return (
    <ToolPageLayout
      seo={{ title: `Text QR Code Generator | ${SITE_CONFIG.siteName}`, description: 'Encode plain text notes, serial numbers, or instructions into a QR code.', siteUrl: SITE_CONFIG.siteUrl, path: '/text-qr', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Text QR Code Generator"
      intro="Convert any plain text message, coupon code, or note into a scannable QR code."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Text QR', path: '/text-qr' }]}
      howToUse={['Type or paste your text message.', 'Download the PNG or SVG QR code.']}
      examples={[{ title: 'Event Check-in Note', input: 'GATE-B-PASS-402', output: 'Plain text QR code' }]}
      faqs={[{ question: 'How much text fits in a QR code?', answer: 'Up to ~1,000 characters reliably, though shorter text scans fastest.' }]}
      relatedTools={related(['qr-code-generator', 'email-qr', 'barcode-generator'])}
      onNavigate={onNavigate}
    >
      <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter plain text..." className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-3 text-sm" />
      <QrPreviewBox value={text} filename="text-qr" />
    </ToolPageLayout>
  );
};

export const EmailQrPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const payload = to.trim() ? buildEmailPayload(to, subject, body) : '';
  return (
    <ToolPageLayout
      seo={{ title: `Email QR Code Generator | ${SITE_CONFIG.siteName}`, description: 'Create a mailto QR code with pre-filled recipient, subject, and message.', siteUrl: SITE_CONFIG.siteUrl, path: '/email-qr', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Email QR Code Generator"
      intro="Generate a QR code that opens the user's mail app with your address and subject pre-filled."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Email QR', path: '/email-qr' }]}
      howToUse={['Enter recipient email address.', 'Optionally add subject and body.', 'Download the QR code.']}
      examples={[{ title: 'Support Inbox', input: 'support@example.com, Subject: Help', output: 'mailto: QR code' }]}
      faqs={[{ question: 'Does it work on iOS and Android?', answer: 'Yes, both platforms recognize standard mailto: QR codes.' }]}
      relatedTools={related(['contact-qr', 'url-qr', 'qr-code-generator'])}
      onNavigate={onNavigate}
    >
      <div className="space-y-3">
        <input type="email" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Recipient Email" className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject (optional)" className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <textarea rows={2} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Message body (optional)" className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-3 text-sm" />
      </div>
      <QrPreviewBox value={payload} filename="email-qr" />
    </ToolPageLayout>
  );
};

export const ContactQrPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const payload = fullName.trim() ? buildVCardPayload({ fullName, phone, email, organization: org }) : '';
  return (
    <ToolPageLayout
      seo={{ title: `Contact vCard QR Generator | ${SITE_CONFIG.siteName}`, description: 'Create a vCard 3.0 contact QR code for business cards and networking.', siteUrl: SITE_CONFIG.siteUrl, path: '/contact-qr', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Contact (vCard) QR Code"
      intro="Create a scannable digital business card that saves directly to phone contacts."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Contact QR', path: '/contact-qr' }]}
      howToUse={['Enter full name, phone, and email.', 'Download the vCard QR for your business card.']}
      examples={[{ title: 'Business Card', input: 'Aarav Mehta, +91 98765 00000', output: 'vCard 3.0 QR code' }]}
      faqs={[{ question: 'What format does it use?', answer: 'Standard vCard 3.0, supported natively by Android and iPhone.' }]}
      relatedTools={related(['email-qr', 'url-qr', 'qr-code-generator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="text" value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Company / Role (optional)" className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      </div>
      <QrPreviewBox value={payload} filename="contact-vcard" />
    </ToolPageLayout>
  );
};

export const QrScannerPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [decoded, setDecoded] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onFilesSelected = (files: File[]) => {
    setError(null);
    setDecoded(null);
    const url = URL.createObjectURL(files[0]);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      URL.revokeObjectURL(url);
      if (!ctx) {
        setError('Canvas unavailable.');
        return;
      }
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imgData.data, imgData.width, imgData.height);
      if (code) setDecoded(code.data);
      else setError('No QR code found in this image.');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError('Could not read image.');
    };
    img.src = url;
  };

  return (
    <ToolPageLayout
      seo={{ title: `QR Code Scanner Online | ${SITE_CONFIG.siteName}`, description: 'Decode QR codes from PNG or JPG screenshots directly in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/qr-scanner', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="QR Code Scanner"
      intro="Upload a screenshot or photo of a QR code to inspect its decoded contents safely before opening any link."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'QR Scanner', path: '/qr-scanner' }]}
      howToUse={['Drop or select an image containing a QR code.', 'Inspect the decoded text or URL safely.']}
      examples={[{ title: 'Screenshot Verification', input: 'qr-screenshot.png', output: 'Decoded URL or text shown safely' }]}
      faqs={[{ question: 'Does it automatically open scanned URLs?', answer: 'No—it displays the decoded text safely so you can inspect it first.' }]}
      relatedTools={related(['qr-code-generator', 'url-qr', 'wifi-qr'])}
      onNavigate={onNavigate}
    >
      <FileDropZone accept="image/*" maxSizeMB={15} label="Drop a QR code image to decode" onFilesSelected={onFilesSelected} onError={setError} />
      {error && <div role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {decoded !== null && (
        <div className="mt-4 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] p-4">
          <p className="text-xs font-semibold text-[var(--ftn-muted)]">Decoded Content:</p>
          <p className="mt-1 break-all font-mono text-sm text-[var(--ftn-text)]">{decoded}</p>
        </div>
      )}
    </ToolPageLayout>
  );
};

export const BarcodeGeneratorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [value, setValue] = useState('FTN-2026-001');
  const encoded = encodeCode128B(value);

  return (
    <ToolPageLayout
      seo={{ title: `Code 128 Barcode Generator | ${SITE_CONFIG.siteName}`, description: 'Generate crisp Code 128 SVG barcodes for products, SKUs, and labels in your browser.', siteUrl: SITE_CONFIG.siteUrl, path: '/barcode-generator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Barcode Generator (Code 128)"
      intro="Create clean Code 128 vector barcodes for inventory SKUs, shipping labels, and asset tags."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Barcode Generator', path: '/barcode-generator' }]}
      howToUse={['Enter alphanumeric SKU or label text.', 'Preview the crisp Code 128 SVG barcode.']}
      examples={[{ title: 'Warehouse SKU', input: 'FTN-2026-001', output: 'Scannable Code 128B vector barcode' }]}
      faqs={[{ question: 'Which characters are supported?', answer: 'Code 128B supports uppercase, lowercase, digits, and standard ASCII symbols.' }]}
      relatedTools={related(['qr-code-generator', 'text-qr', 'qr-scanner'])}
      onNavigate={onNavigate}
    >
      <input type="text" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter SKU or text..." className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
      {encoded.error ? (
        <p className="mt-3 text-sm text-red-600">{encoded.error}</p>
      ) : (
        <div className="mt-5 flex flex-col items-center rounded-xl border border-[var(--ftn-border)] bg-white p-6">
          <svg
            viewBox={`0 0 ${encoded.bars.length * 2} 80`}
            className="h-24 w-full max-w-md"
            role="img"
            aria-label={`Code 128 barcode for ${value}`}
          >
            {encoded.bars.split('').map((bit, i) =>
              bit === '1' ? <rect key={i} x={i * 2} y={0} width={2} height={80} fill="#000000" /> : null
            )}
          </svg>
          <span className="mt-2 font-mono text-xs text-slate-800">{value}</span>
        </div>
      )}
    </ToolPageLayout>
  );
};
