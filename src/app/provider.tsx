import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { useState, Suspense } from 'react';
import { queryConfig } from '@/lib/react-query';
import { ErrorBoundary } from 'react-error-boundary';
import { MainErrorFallback } from '@/components/errors/main';
import { AuthLoader } from '@/lib/auth';
import { Toaster } from '@/components/ui/sonner';
import ProviderError from '@/components/errors/provider-error';
import { AppLoading } from '@/components/layouts/app-loading';
import { PwaInstallBanner } from '@/components/layouts/pwa-install-banner';

type AppProviderProps = {
  children: React.ReactNode;
};

export const AppProvider = ({ children }: AppProviderProps) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: queryConfig,
      }),
  );

  return (
    <Suspense fallback={<AppLoading />}>
      <ErrorBoundary FallbackComponent={MainErrorFallback}>
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <Toaster />
            <PwaInstallBanner />
            <AuthLoader
              renderLoading={() => <AppLoading />}
              renderError={(error) => <ProviderError error={error} />}
            >
              {children}
            </AuthLoader>
          </QueryClientProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </Suspense>
  );
};
