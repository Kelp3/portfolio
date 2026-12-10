import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080A0F] text-[#E6EBF5] flex items-center justify-center px-6">
          <div className="max-w-lg w-full border border-white/10 bg-[#0E121B] rounded-2xl p-8 space-y-4">
            <h1 className="font-display text-2xl font-semibold text-white">
              Something went wrong
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              The application encountered an unexpected error while loading this view. You can reload
              the page or return to the homepage.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="px-4 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
              >
                Return Home
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2.5 text-sm font-medium text-slate-300 border border-white/10 hover:border-white/20 rounded-lg transition-colors"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
