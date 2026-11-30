import React from 'react';

interface SafeErrorBoundaryState {
  hasError: boolean;
  errorRef: string;
}

export class SafeErrorBoundary extends React.Component<
  { children: React.ReactNode },
  SafeErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorRef: '' };
  }

  static getDerivedStateFromError(): SafeErrorBoundaryState {
    const errorRef = `err_${Math.random().toString(36).slice(2, 10)}`;
    return { hasError: true, errorRef };
  }

  componentDidCatch(): void {
    // Intentionally do not expose stack traces or internal component state to public UI.
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-12 max-w-lg rounded-xl border border-[var(--ftn-border)] bg-[var(--ftn-surface)] p-6 text-center"
        >
          <h2 className="text-lg font-bold text-[var(--ftn-text)]">Something went wrong</h2>
          <p className="mt-2 text-sm text-[var(--ftn-muted)]">
            We could not complete this request. Please refresh the page and try again.
          </p>
          <p className="mt-3 text-xs text-[var(--ftn-muted)]">Reference: {this.state.errorRef}</p>
        </div>
      );
    }
    return this.props.children;
  }
}
