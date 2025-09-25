import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen mystical-bg constellation-bg flex items-center justify-center p-4">
          <Card className="max-w-md w-full mystical-card glow-purple mystical-border bg-card/80 backdrop-blur-md ancient-pattern p-8 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-red-600 to-orange-600 flex items-center justify-center mx-auto mb-4 glow-gold animate-pulse-glow">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <h2 className="mb-2">The Mystic Veil Fractures</h2>
              <p className="text-foreground/70 font-spectral">
                An unexpected disturbance has occurred in the mystical realm. The ancient guardians are working to restore balance.
              </p>
            </div>

            <div className="mystical-divider my-6"></div>

            <div className="space-y-4">
              <Button 
                onClick={() => {
                  this.setState({ hasError: false, error: undefined });
                  window.location.reload();
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 glow-purple transition-all duration-500 group font-ancient mystical-border"
              >
                <RotateCcw className="w-4 h-4 mr-2 group-hover:animate-spin" />
                <span className="text-amber-400 animate-rune-glow mr-2">⟐</span>
                Restore the Veil
                <span className="text-amber-400 animate-rune-glow ml-2">⟐</span>
              </Button>

              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-4 p-4 bg-red-900/20 rounded-lg border border-red-500/20">
                  <summary className="cursor-pointer text-red-300 text-sm font-spectral">
                    Debug Information
                  </summary>
                  <pre className="mt-2 text-xs text-red-200 whitespace-pre-wrap break-words">
                    {this.state.error.message}
                  </pre>
                </details>
              )}
            </div>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

// Hook version for functional components
export function useErrorHandler() {
  return (error: Error, errorInfo?: React.ErrorInfo) => {
    console.error('Error caught by useErrorHandler:', error, errorInfo);
    // You could integrate with error reporting services here
  };
}