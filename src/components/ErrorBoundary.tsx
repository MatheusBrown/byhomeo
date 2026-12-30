import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application error caught by ErrorBoundary:', error, info.componentStack);
  }

  handleReload = (): void => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-[#F5F5F7] dark:bg-[#000000] text-[#1D1D1F] dark:text-[#F5F5F7]">
          <div className="max-w-md w-full rounded-[28px] bg-white dark:bg-[#111312] border border-black/[0.06] dark:border-white/[0.08] p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
            <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-[#0E4D3A] dark:bg-[#2EB68B] flex items-center justify-center">
              <span className="font-display font-bold text-lg text-white dark:text-[#071A13] tracking-tight">
                h<span className="text-[#D5A65E] dark:text-[#071A13]">.</span>
              </span>
            </div>
            <h1 className="font-display text-xl font-semibold tracking-tight mb-2">
              Algo salió mal
            </h1>
            <p className="text-sm text-[#6E6E73] dark:text-[#8E8E93] leading-relaxed mb-6">
              Ocurrió un inconveniente inesperado al cargar la vista. Puedes recargar la aplicación para continuar estudiando.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium bg-[#0E4D3A] hover:bg-[#0B3E2E] dark:bg-[#2EB68B] dark:hover:bg-[#259E78] text-white dark:text-[#071A13] transition-colors cursor-pointer"
            >
              Recargar aplicación
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
