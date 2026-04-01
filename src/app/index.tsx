import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AppProvider } from './provider';
import { AppRouter } from './router';
import NiceModal from '@ebay/nice-modal-react';
import { useMaintenanceStore } from '@/stores/maintenance-store';
import { MaintenanceScreen } from '@/components/layouts/maintenance-screen';
import { api } from '@/lib/api-client';

export const App = () => {
  const isMaintenance = useMaintenanceStore((state) => state.isMaintenance);

  useEffect(() => {
    // Força chamada na API ao iniciar para checar manutenção (sujeito ao interceptor 503)
    api.get('/health').catch(() => {});
  }, []);

  if (isMaintenance) {
    return <MaintenanceScreen />;
  }

  return (
    <AppProvider>
      <NiceModal.Provider>
        <AppRouter />
      </NiceModal.Provider>
      <Analytics />
    </AppProvider>
  );
};
