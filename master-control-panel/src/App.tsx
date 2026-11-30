import React, { useState } from 'react';
import { ThemeProvider } from '@ftn/design-system';
import registryData from '../registry.json';

interface SiteEntry {
  id: string;
  name: string;
  folder: string;
  url: string;
  toolsCount: number;
  status: string;
  gaConnected: boolean;
  gscConnected: boolean;
  sitemapPath: string;
  deploymentTarget: string;
}

export const App: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [sites, setSites] = useState<SiteEntry[]>(registryData.websites);
  const [newSiteName, setNewSiteName] = useState('');
  const [newSiteUrl, setNewSiteUrl] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch('/owner/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, totp_code: totpCode })
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.message || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setPassword('');
      setTotpCode('');
    } catch {
      setAuthError('Owner API server is offline. Start master-control-panel/api/server.py first.');
    }
  };

  const addSite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSiteName.trim() || !newSiteUrl.trim()) return;
    const id = newSiteName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setSites((prev) => [
      ...prev,
      {
        id,
        name: newSiteName.trim(),
        folder: `websites/${id}`,
        url: newSiteUrl.trim(),
        toolsCount: 0,
        status: 'configured',
        gaConnected: false,
        gscConnected: false,
        sitemapPath: '/sitemap.xml',
        deploymentTarget: 'Cloudflare Pages'
      }
    ]);
    setNewSiteName('');
    setNewSiteUrl('');
  };

  if (!token) {
    return (
      <ThemeProvider>
        <main className="flex min-h-screen items-center justify-center bg-[var(--ftn-bg)] p-4">
          <form onSubmit={(e) => void handleLogin(e)} className="w-full max-w-md space-y-4 rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-8 shadow-[var(--ftn-shadow)]">
            <h1 className="text-xl font-bold text-[var(--ftn-text)]">Owner Control Panel Login</h1>
            <p className="text-xs text-[var(--ftn-muted)]">Protected by Nexus Sentinel MFA &amp; server-side RBAC.</p>
            {authError && <div role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{authError}</div>}
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Owner Username" required className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Owner Password" required className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
            <input type="text" value={totpCode} onChange={(e) => setTotpCode(e.target.value)} placeholder="6-Digit MFA TOTP Code" required maxLength={6} className="w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 font-mono text-sm" />
            <button type="submit" className="w-full rounded-lg bg-[var(--ftn-accent)] py-2.5 text-sm font-semibold text-white">Sign In as Owner</button>
          </form>
        </main>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--ftn-bg)] text-[var(--ftn-text)]">
        <header className="border-b border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-6 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <div>
              <h1 className="text-lg font-bold">Nexus Sentinel — Master Control Panel</h1>
              <p className="text-xs text-[var(--ftn-muted)]">Owner-Only Ecosystem Registry &amp; Monitoring</p>
            </div>
            <button type="button" onClick={() => setToken(null)} className="rounded-lg border border-[var(--ftn-border)] px-3 py-1.5 text-xs font-semibold">Lock Session</button>
          </div>
        </header>

        <main className="mx-auto max-w-6xl space-y-8 p-6">
          <section className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4"><div className="text-xs text-[var(--ftn-muted)]">Registered Websites</div><div className="text-2xl font-bold">{sites.length}</div></div>
            <div className="rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4"><div className="text-xs text-[var(--ftn-muted)]">Total Tools</div><div className="text-2xl font-bold">{sites.reduce((s, w) => s + w.toolsCount, 0)}</div></div>
            <div className="rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4"><div className="text-xs text-[var(--ftn-muted)]">GA4 Analytics</div><div className="text-sm font-semibold text-amber-600">{sites.filter((s) => s.gaConnected).length}/{sites.length} Connected</div></div>
            <div className="rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-4"><div className="text-xs text-[var(--ftn-muted)]">Search Console</div><div className="text-sm font-semibold text-emerald-600">{sites.filter((s) => s.gscConnected).length}/{sites.length} Verified</div></div>
          </section>

          <section className="rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-5">
            <h2 className="mb-4 text-base font-bold">Website Registry</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--ftn-border)] text-xs uppercase text-[var(--ftn-muted)]">
                  <tr><th className="py-2">Site</th><th className="py-2">Tools</th><th className="py-2">Status</th><th className="py-2">GA4</th><th className="py-2">GSC</th><th className="py-2">Host</th><th className="py-2">Action</th></tr>
                </thead>
                <tbody className="divide-y divide-[var(--ftn-border)]">
                  {sites.map((s) => (
                    <tr key={s.id}>
                      <td className="py-2.5 font-medium">
                        {s.name}
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="block text-xs text-[var(--ftn-accent)] hover:underline">{s.url}</a>
                      </td>
                      <td className="py-2.5">{s.toolsCount}</td>
                      <td className="py-2.5 text-xs"><span className={s.status === 'live' ? 'rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-700' : 'rounded-full bg-slate-100 px-2 py-0.5 text-slate-700'}>{s.status === 'live' ? 'Live' : s.status}</span></td>
                      <td className="py-2.5 text-xs">{s.gaConnected ? <span className="text-emerald-600 font-medium">Connected</span> : <span className="text-amber-600">Not Connected</span>}</td>
                      <td className="py-2.5 text-xs">{s.gscConnected ? <span className="text-emerald-600 font-medium">Verified</span> : <span className="text-amber-600">Not Connected</span>}</td>
                      <td className="py-2.5 text-xs">{s.deploymentTarget}</td>
                      <td className="py-2.5 space-x-3">
                        <a href={`${s.url}${s.sitemapPath}`} target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--ftn-accent)] hover:underline">Sitemap</a>
                        <button type="button" onClick={() => setSites((p) => p.filter((x) => x.id !== s.id))} className="text-xs text-red-600 hover:underline">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <form onSubmit={addSite} className="mt-5 flex flex-wrap gap-2">
              <input type="text" value={newSiteName} onChange={(e) => setNewSiteName(e.target.value)} placeholder="New Website Name" className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
              <input type="url" value={newSiteUrl} onChange={(e) => setNewSiteUrl(e.target.value)} placeholder="https://new-site.pages.dev" className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" />
              <button type="submit" className="rounded-lg bg-[var(--ftn-accent)] px-4 py-2 text-xs font-semibold text-white">Register Website</button>
            </form>
          </section>
        </main>
      </div>
    </ThemeProvider>
  );
};
