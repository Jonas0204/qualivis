import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorBoundaryFallback } from '../shared/components/ErrorBoundaryFallback';

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { error: Error | null };

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return <ErrorBoundaryFallback title={this.state.error.message} />;
    }
    return this.props.children;
  }
}
