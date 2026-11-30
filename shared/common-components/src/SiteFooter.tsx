import React from 'react';
import type { NavItem } from './SiteHeader';

export interface SiteFooterProps {
  siteName: string;
  description: string;
  toolLinks: NavItem[];
  onNavigate?: (path: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  siteName,
  description,
  toolLinks,
  onNavigate
}) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="mt-16 border-t border-[var(--ftn-border)] bg-[var(--ftn-surface)] text-[var(--ftn-muted)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <h2 className="text-base font-bold text-[var(--ftn-text)]">{siteName}</h2>
          <p className="mt-2 text-sm leading-relaxed">{description}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--ftn-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--ftn-accent)]">
            100% Browser-Based • No Registration Required
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--ftn-text)]">
            Popular Tools
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {toolLinks.slice(0, 8).map((link) => (
              <li key={link.path}>
                <a
                  href={link.path}
                  onClick={(e) => handleNav(e, link.path)}
                  className="hover:text-[var(--ftn-accent)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--ftn-text)]">
            Privacy &amp; Quality
          </h3>
          <p className="mt-3 text-sm leading-relaxed">
            Your files and inputs are processed directly in your browser whenever possible. We do not
            require sign-ups or store your private documents.
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--ftn-border)] px-4 py-4 text-center text-xs">
        © {new Date().getFullYear()} {siteName} • Part of the Free Tools Network.
      </div>
    </footer>
  );
};
