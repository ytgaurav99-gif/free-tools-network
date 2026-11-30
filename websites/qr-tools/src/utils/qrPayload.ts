export function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

export function buildWifiPayload(ssid: string, password: string, encryption: 'WPA' | 'WEP' | 'nopass', hidden = false): string {
  const s = escapeWifiField(ssid.trim());
  const p = encryption === 'nopass' ? '' : escapeWifiField(password);
  return `WIFI:T:${encryption};S:${s};P:${p};H:${hidden ? 'true' : 'false'};;`;
}

export function buildEmailPayload(to: string, subject: string, body: string): string {
  const params = new URLSearchParams();
  if (subject.trim()) params.set('subject', subject.trim());
  if (body.trim()) params.set('body', body.trim());
  const query = params.toString();
  return `mailto:${to.trim()}${query ? `?${query}` : ''}`;
}

export function buildVCardPayload(opts: {
  fullName: string;
  phone: string;
  email: string;
  organization?: string;
  website?: string;
}): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${opts.fullName.trim()}`,
    opts.organization?.trim() ? `ORG:${opts.organization.trim()}` : '',
    opts.phone.trim() ? `TEL;TYPE=CELL:${opts.phone.trim()}` : '',
    opts.email.trim() ? `EMAIL:${opts.email.trim()}` : '',
    opts.website?.trim() ? `URL:${opts.website.trim()}` : '',
    'END:VCARD'
  ].filter(Boolean);
  return lines.join('\n');
}
