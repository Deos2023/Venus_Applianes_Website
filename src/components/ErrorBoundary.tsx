import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  componentName?: string;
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
    console.error(
      `ErrorBoundary caught an error in ${this.props.componentName || "component"}:`,
      error,
      errorInfo
    );
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="my-8 mx-auto max-w-xl p-6 bg-red-50/90 border border-red-200 rounded-2xl text-center shadow-sm">
          <AlertTriangle className="h-10 w-10 text-red-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-900 mb-1">
            Unable to load this section
          </h3>
          <p className="text-xs text-gray-600 mb-4">
            A temporary display issue occurred. Please retry or refresh the page.
          </p>
          <div className="flex justify-center gap-3">
            <Button
              size="sm"
              variant="outline"
              onClick={this.handleReset}
              className="text-xs font-semibold"
            >
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Try Again
            </Button>
            <Button
              size="sm"
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
            >
              Reload Page
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
