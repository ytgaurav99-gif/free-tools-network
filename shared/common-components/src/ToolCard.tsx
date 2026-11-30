import React from 'react';

export interface ToolCardProps {
  title: string;
  description: string;
  path: string;
  badge?: string;
  icon?: React.ReactNode;
  onNavigate?: (path: string) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  title,
  description,
  path,
  badge,
  icon,
  onNavigate
}) => {
  return (
    <a
      href={path}
      onClick={(e) => {
        if (onNavigate) {
          e.preventDefault();
          onNavigate(path);
        }
      }}
      className="group flex flex-col justify-between rounded-[var(--ftn-radius)] border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-5 shadow-[var(--ftn-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ftn-accent)]"
    >
      <div>
        <div className="mb-3 flex items-center justify-between">
          {icon && (
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--ftn-accent-soft)] text-lg text-[var(--ftn-accent)]">
              {icon}
            </span>
          )}
          {badge && (
            <span className="rounded-full bg-[var(--ftn-surface-alt)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ftn-muted)]">
              {badge}
            </span>
          )}
        </div>
        <h3 className="text-base font-bold text-[var(--ftn-text)] group-hover:text-[var(--ftn-accent)]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm text-[var(--ftn-muted)]">{description}</p>
      </div>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ftn-accent)]">
        Open Tool <span aria-hidden="true">→</span>
      </span>
    </a>
  );
};
