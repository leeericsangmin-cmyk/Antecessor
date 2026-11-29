import { Component, ErrorInfo, ReactNode, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Recover once if a stale cached HTML references an outdated JS chunk after deploy
window.addEventListener('vite:preloadError', () => {
  const key = 'antecessor_preload_retried';
  if (!sessionStorage.getItem(key)) {
    sessionStorage.setItem(key, '1');
    window.location.reload();
  }
});

try {
  registerSW({ immediate: true });
} catch {
  // Ignore service worker registration errors in unsupported contexts
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#111214] text-[#EAE4DA] flex flex-col items-center justify-center p-6 text-center font-sans">
          <h1 className="text-xl font-medium mb-2">Something went wrong</h1>
          <p className="text-sm text-[#8C9099] mb-5 max-w-md">
            Please reload the page to load the latest version of Antecessor.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl bg-[#C8A26A] text-[#111214] text-sm font-semibold cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>
);
