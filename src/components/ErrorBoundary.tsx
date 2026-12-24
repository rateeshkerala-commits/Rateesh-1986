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
    return { hasError: true, errorMessage: error.message };
  }

  render() {
    if (this.state.hasError) {
      let friendly = 'An unexpected issue occurred while loading this view.';
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed && parsed.error) {
          friendly = `Database access notice: ${parsed.error}`;
        }
      } catch {
        if (this.state.errorMessage) {
          friendly = this.state.errorMessage;
        }
      }

      return (
        <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6] dark:bg-[#131B2E] p-8">
            <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
              Amme Bhagavathi Saranam
            </p>
            <h1 className="text-3xl font-serif font-semibold mb-4">
              Unable to complete request
            </h1>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed mb-6">{friendly}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
