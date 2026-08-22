import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an unhandled exception:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="my-6 p-6 rounded-xl border border-red-500/30 bg-red-950/20 text-slate-200">
          <div className="flex items-center gap-3 text-red-400 mb-3">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-semibold text-lg">
              {this.props.fallbackTitle || 'Component Encountered an Issue'}
            </h3>
          </div>
          <p className="text-sm text-slate-400 mb-4">
            A section failed to render properly. The rest of the portfolio remains fully functional.
          </p>
          <button
            onClick={this.handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-lg bg-red-900/40 hover:bg-red-900/60 border border-red-500/30 text-red-200 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry Component
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
