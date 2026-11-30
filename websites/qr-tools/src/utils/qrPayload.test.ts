import { describe, expect, it } from 'vitest';
import { buildEmailPayload, buildVCardPayload, buildWifiPayload } from './qrPayload';
import { encodeCode128B } from './code128';

describe('qr-tools utilities', () => {
  it('builds escaped Wi-Fi payload', () => {
    expect(buildWifiPayload('My;Wifi', 'pass:123', 'WPA', false)).toBe(
      'WIFI:T:WPA;S:My\\;Wifi;P:pass\\:123;H:false;;'
    );
  });

  it('builds mailto and vCard payloads', () => {
    expect(buildEmailPayload('test@example.com', 'Hello', 'World')).toBe(
      'mailto:test@example.com?subject=Hello&body=World'
    );
    const vcard = buildVCardPayload({ fullName: 'Aarav', phone: '+91123456', email: 'a@b.com' });
    expect(vcard).toContain('BEGIN:VCARD');
    expect(vcard).toContain('FN:Aarav');
  });

  it('encodes Code 128B barcode bits', () => {
    const res = encodeCode128B('FTN-2026');
    expect(res.error).toBeUndefined();
    expect(res.bars.length).toBeGreaterThan(50);
  });
});
