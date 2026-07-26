import type { ErrorInfo, ReactNode } from 'react';
import { Component } from 'react';

// Define the shape of the component's props
interface Props {
  children: ReactNode;
  fallback?: ReactNode; // Optional custom fallback UI passed from parent
}

// Define the shape of the component's internal state
interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  // Initialize default state
  public state: State = {
    hasError: false,
    error: null,
  };

  // Update state so the next render shows the fallback UI
  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  // Use this lifecycle method to log errors to an external service (e.g., Sentry)
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error details:', error, errorInfo);
    // Example: logToMyService(error, errorInfo.componentStack);
  }

  public render() {
    // If an error occurs, render fallback UI
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div style={{ padding: '20px', border: '1px solid red', borderRadius: '5px', margin: '10px' }}>
          <h2>Something went wrong.</h2>
          <details style={{ whiteSpace: 'pre-wrap', marginTop: '10px' }}>
            {this.state.error && this.state.error.toString()}
          </details>
        </div>
      );
    }

    // Otherwise, render children elements normally
    return this.props.children;
  }
}

export default ErrorBoundary;
