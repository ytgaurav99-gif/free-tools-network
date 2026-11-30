import React, { useState } from 'react';
import { useTheme } from '@ftn/design-system';

export interface NavItem {
  label: string;
  path: string;
}

export interface SiteHeaderProps {
  siteName: string;
  tagline?: string;
  logo?: React.ReactNode;
  navItems: NavItem[];
  onNavigate?: (path: string) => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  siteName,
  tagline,
  logo,
  navItems,
  onNavigate
}) => {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
      setMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ftn-border)] bg-[var(--ftn-surface)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="flex items-center gap-2.5 text-[var(--ftn-text)] no-underline"
        >
          {logo}
          <span className="flex flex-col">
            <span className="text-base font-bold tracking-tight">{siteName}</span>
            {tagline && (
              <span className="text-[11px] font-medium text-[var(--ftn-muted)]">{tagline}</span>
            )}
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleNav(e, item.path)}
              className="text-sm font-medium text-[var(--ftn-muted)] transition-colors hover:text-[var(--ftn-accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] text-sm text-[var(--ftn-text)] transition hover:border-[var(--ftn-accent)]"
          >
            {resolvedTheme === 'dark' ? '☀' : '☾'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] text-[var(--ftn-text)] md:hidden"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  onClick={(e) => handleNav(e, item.path)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[var(--ftn-text)] hover:bg-[var(--ftn-surface-alt)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
