import React, { useMemo, useState } from 'react';
import { ThemeProvider, useTheme } from '@ftn/design-system';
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

const ThemeToggleButton: React.FC = () => {
  const { resolvedTheme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3 py-1.5 text-xs font-medium text-[var(--ftn-text)] transition hover:border-[var(--ftn-accent)]"
      aria-label="Toggle theme"
    >
      <span>{resolvedTheme === 'dark' ? '☀️' : '🌙'}</span>
      <span>{resolvedTheme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
};

const ControlPanelContent: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [sites, setSites] = useState<SiteEntry[]>(registryData.websites);
  const [search, setSearch] = useState('');
  const [newSiteName, setNewSiteName] = useState('');
  const [newSiteUrl, setNewSiteUrl] = useState('');

  const filteredSites = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sites;
    return sites.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.url.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
    );
  }, [sites, search]);

  const totalTools = useMemo(() => sites.reduce((sum, w) => sum + w.toolsCount, 0), [sites]);
  const liveCount = useMemo(() => sites.filter((s) => s.status === 'live').length, [sites]);
  const gscCount = useMemo(() => sites.filter((s) => s.gscConnected).length, [sites]);
  const gaCount = useMemo(() => sites.filter((s) => s.gaConnected).length, [sites]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoading(true);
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
    } finally {
      setLoading(false);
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
      <main className="relative flex min-h-screen items-center justify-center bg-[var(--ftn-bg)] p-4 text-[var(--ftn-text)]">
        <div className="absolute right-4 top-4">
          <ThemeToggleButton />
        </div>
        <form
          onSubmit={(e) => void handleLogin(e)}
          className="w-full max-w-md space-y-5 rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-8 shadow-xl"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ftn-accent)] text-lg font-bold text-white shadow-sm">
              NS
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Owner Control Panel</h1>
              <p className="text-xs text-[var(--ftn-muted)]">
                Protected by Nexus Sentinel MFA &amp; server-side RBAC
              </p>
            </div>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
            >
              {authError}
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ftn-muted)]">
                Owner Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="owner"
                required
                className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3.5 py-2.5 text-sm outline-none transition focus:border-[var(--ftn-accent)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ftn-muted)]">
                Owner Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3.5 py-2.5 text-sm outline-none transition focus:border-[var(--ftn-accent)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ftn-muted)]">
                6-Digit MFA TOTP Code
              </label>
              <input
                type="text"
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                placeholder="123456"
                required
                maxLength={6}
                className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3.5 py-2.5 font-mono text-sm tracking-widest outline-none transition focus:border-[var(--ftn-accent)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[var(--ftn-accent)] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
          >
            {loading ? 'Verifying MFA...' : 'Sign In as Owner'}
          </button>
        </form>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--ftn-bg)] text-[var(--ftn-text)]">
      <header className="sticky top-0 z-20 border-b border-[var(--ftn-border)] bg-[var(--ftn-surface)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--ftn-accent)] text-sm font-bold text-white shadow-sm">
              NS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight">Nexus Sentinel</h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {liveCount}/{sites.length} Live
                </span>
              </div>
              <p className="text-xs text-[var(--ftn-muted)]">
                FreeToolsNetwork • Owner Ecosystem Control Panel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggleButton />
            <button
              type="button"
              onClick={() => setToken(null)}
              className="rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3 py-1.5 text-xs font-semibold transition hover:border-red-400 hover:text-red-500"
            >
              Lock Session
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 p-6">
        {/* KPI Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-5 shadow-sm">
            <div className="text-xs font-medium text-[var(--ftn-muted)]">Registered Websites</div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-3xl font-bold tracking-tight">{sites.length}</span>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {liveCount} Live
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-5 shadow-sm">
            <div className="text-xs font-medium text-[var(--ftn-muted)]">Total Browser Tools</div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-3xl font-bold tracking-tight">{totalTools}</span>
              <span className="text-xs text-[var(--ftn-muted)]">100% Client-Side</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-5 shadow-sm">
            <div className="text-xs font-medium text-[var(--ftn-muted)]">Search Console</div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {gscCount}/{sites.length}
              </span>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Verified &amp; Sitemap
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-5 shadow-sm">
            <div className="text-xs font-medium text-[var(--ftn-muted)]">GA4 Analytics</div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                {gaCount}/{sites.length}
              </span>
              <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                {gaCount === sites.length ? 'Connected' : 'Optional'}
              </span>
            </div>
          </div>
        </section>

        {/* Registry Table */}
        <section className="rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-6 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold">Website Registry</h2>
              <p className="text-xs text-[var(--ftn-muted)]">
                Cloudflare Pages deployments, tool counts, and SEO verification status
              </p>
            </div>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search site or URL..."
              className="w-full rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3.5 py-2 text-xs outline-none transition focus:border-[var(--ftn-accent)] sm:w-64"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--ftn-border)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ftn-muted)]">
                <tr>
                  <th className="pb-3 pr-4">Website</th>
                  <th className="pb-3 px-3">Tools</th>
                  <th className="pb-3 px-3">Status</th>
                  <th className="pb-3 px-3">GSC</th>
                  <th className="pb-3 px-3">GA4</th>
                  <th className="pb-3 px-3">Host</th>
                  <th className="pb-3 pl-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ftn-border)]">
                {filteredSites.map((s) => (
                  <tr key={s.id} className="transition hover:bg-[var(--ftn-bg)]/60">
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold">{s.name}</div>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[var(--ftn-accent)] hover:underline"
                      >
                        {s.url}
                      </a>
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="inline-flex rounded-lg bg-[var(--ftn-bg)] px-2.5 py-1 text-xs font-semibold">
                        {s.toolsCount}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-xs">
                      <span
                        className={
                          s.status === 'live'
                            ? 'inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400'
                            : 'inline-flex rounded-full bg-slate-500/10 px-2.5 py-0.5 font-medium text-[var(--ftn-muted)]'
                        }
                      >
                        {s.status === 'live' && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                        {s.status === 'live' ? 'Live' : s.status}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-xs">
                      {s.gscConnected ? (
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">Verified</span>
                      ) : (
                        <span className="text-amber-600 dark:text-amber-400">Not Connected</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 text-xs">
                      {s.gaConnected ? (
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">Connected</span>
                      ) : (
                        <span className="text-[var(--ftn-muted)]">Not Set</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 text-xs text-[var(--ftn-muted)]">{s.deploymentTarget}</td>
                    <td className="py-3.5 pl-3 text-right">
                      <div className="inline-flex items-center gap-3 text-xs">
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[var(--ftn-accent)] hover:underline"
                        >
                          Open ↗
                        </a>
                        <a
                          href={`${s.url}${s.sitemapPath}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[var(--ftn-muted)] hover:text-[var(--ftn-text)] hover:underline"
                        >
                          Sitemap
                        </a>
                        <button
                          type="button"
                          onClick={() => setSites((p) => p.filter((x) => x.id !== s.id))}
                          className="font-medium text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Register Website */}
        <section className="rounded-2xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-6 shadow-sm">
          <h2 className="text-sm font-bold">Register New Website</h2>
          <p className="mt-0.5 text-xs text-[var(--ftn-muted)]">
            Add another tool micro-site to your local registry view
          </p>
          <form onSubmit={addSite} className="mt-4 flex flex-wrap gap-3">
            <input
              type="text"
              value={newSiteName}
              onChange={(e) => setNewSiteName(e.target.value)}
              placeholder="Website Name (e.g. AudioKit Free)"
              className="min-w-[200px] flex-1 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3.5 py-2 text-sm outline-none transition focus:border-[var(--ftn-accent)]"
            />
            <input
              type="url"
              value={newSiteUrl}
              onChange={(e) => setNewSiteUrl(e.target.value)}
              placeholder="https://ftn-new-site.pages.dev"
              className="min-w-[240px] flex-1 rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-bg)] px-3.5 py-2 text-sm outline-none transition focus:border-[var(--ftn-accent)]"
            />
            <button
              type="submit"
              className="rounded-xl bg-[var(--ftn-accent)] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
            >
              + Register Website
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export const App: React.FC = () => (
  <ThemeProvider>
    <ControlPanelContent />
  </ThemeProvider>
);
