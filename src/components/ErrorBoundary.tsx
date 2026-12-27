import React from 'react';
import { attemptAutoHeal, clearDisposableCaches } from '../utils/selfHealing';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  retryCount: number;
  resetKey: number;
}

const MAX_AUTO_RETRIES = 2;
const AUTO_RETRY_DELAY_MS = 120;

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  private retryTimer: number | null = null;

  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      retryCount: 0,
      resetKey: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, errorMessage: error?.message ?? '' };
  }

  componentDidCatch(error: Error): void {
    const healed = attemptAutoHeal(error);
    if (this.state.retryCount < MAX_AUTO_RETRIES && healed.kind !== 'chunk-load') {
      if (this.retryTimer !== null) {
        window.clearTimeout(this.retryTimer);
      }
      this.retryTimer = window.setTimeout(() => {
        this.setState((prev) => ({
          hasError: false,
          errorMessage: '',
          retryCount: prev.retryCount + 1,
          resetKey: prev.resetKey + 1,
        }));
      }, AUTO_RETRY_DELAY_MS);
    }
  }

  componentWillUnmount(): void {
    if (this.retryTimer !== null) {
      window.clearTimeout(this.retryTimer);
    }
  }

  private handleRecoverNow = () => {
    clearDisposableCaches();
    this.setState((prev) => ({
      hasError: false,
      errorMessage: '',
      retryCount: 0,
      resetKey: prev.resetKey + 1,
    }));
  };

  render() {
    if (this.state.hasError) {
      if (this.state.retryCount < MAX_AUTO_RETRIES) {
        return null;
      }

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
          <div className="max-w-lg w-full border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6] dark:bg-[#131B2E] p-8 rounded-2xl">
            <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
              Amme Bhagavathi Saranam
            </p>
            <h1 className="text-3xl font-serif font-semibold mb-4">
              Unable to complete request
            </h1>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed mb-6">{friendly}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={this.handleRecoverNow}
                className="px-5 py-2.5 rounded-lg text-sm font-medium bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors"
              >
                Recover View
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-lg text-sm font-medium border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] transition-colors"
              >
                Reload Application
              </button>
            </div>
          </div>
        </div>
      );
    }

    return <React.Fragment key={this.state.resetKey}>{this.props.children}</React.Fragment>;
  }
}
