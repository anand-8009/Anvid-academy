import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred while displaying this page.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-surface flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-white border border-brand-border rounded-2xl p-8">
            <p className="text-xs font-medium text-brand-primary mb-2">Application Recovery</p>
            <h1 className="text-2xl font-bold text-brand-navy tracking-tight mb-3">
              Something went wrong on this view
            </h1>
            <p className="text-sm text-brand-slate leading-relaxed mb-6">
              We encountered an issue loading this section. You can reload the page or return to the
              homepage safely.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 text-sm font-medium bg-brand-primary text-white rounded-lg hover:bg-brand-primary-hover transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="px-5 py-2.5 text-sm font-medium border border-brand-border text-brand-ink rounded-lg hover:bg-slate-50 transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
