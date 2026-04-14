import { Analytics } from '@vercel/analytics/react';
import { AppProvider } from './provider';
import { AppRouter } from './router';
import NiceModal from '@ebay/nice-modal-react';

export const App = () => {
  return (
    <AppProvider>
      <NiceModal.Provider>
        <AppRouter />
      </NiceModal.Provider>
      <Analytics />
    </AppProvider>
  );
};
