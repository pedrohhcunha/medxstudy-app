import { Analytics } from '@vercel/analytics/react';
import { AppProvider } from './provider';
import { AppRouter } from './router';

export const App = () => {
  return (
    <AppProvider>
      <AppRouter />
      <Analytics />
    </AppProvider>
  );
};
