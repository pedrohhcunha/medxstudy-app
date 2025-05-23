import { Outlet } from 'react-router';

import { DashboardLayout } from '@/components/layouts';
import { SidebarProvider } from '@/components/ui/sidebar';

export const ErrorBoundary = () => {
  return (
    <SidebarProvider>
      <DashboardLayout>
        <div className='flex h-full w-full items-center justify-center'>
          <h1 className='text-2xl font-bold'>Algo deu errado!</h1>
        </div>
      </DashboardLayout>
    </SidebarProvider>
  );
};

const AppRoot = () => {
  return (
    <SidebarProvider>
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </SidebarProvider>
  );
};

export default AppRoot;
