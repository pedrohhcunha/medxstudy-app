import { Outlet } from 'react-router';

import { DashboardLayout } from '@/components/layouts';

export const ErrorBoundary = () => {
  return (
    <DashboardLayout>
      <div className='flex h-full w-full items-center justify-center'>
        <h1 className='text-2xl font-bold'>Algo deu errado!</h1>
      </div>
    </DashboardLayout>
  );
};

const AppRoot = () => {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
};

export default AppRoot;
