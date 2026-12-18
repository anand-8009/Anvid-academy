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
        <div className="min-h-screen bg-[#F6F8FC] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8">
            <p className="text-xs font-medium text-[#356BFF] mb-2">Application Recovery</p>
            <h1 className="text-2xl font-bold text-[#0B1020] tracking-tight mb-3">
              Something went wrong on this view
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              We encountered an issue loading this section. You can reload the page or return to the
              homepage safely.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 text-sm font-medium bg-[#356BFF] text-white rounded-lg hover:bg-[#2855D6] transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="px-5 py-2.5 text-sm font-medium border border-slate-200 text-[#182033] rounded-lg hover:bg-slate-50 transition-colors"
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
