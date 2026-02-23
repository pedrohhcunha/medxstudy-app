import { Outlet } from 'react-router';
import { useRouteError } from 'react-router';

import { StudentLayout } from '@/components/layouts/student-layout';
import { SidebarProvider } from '@/components/ui/sidebar';
import FloatingChat from '@/features/chats/components/floating-chat';

export const ErrorBoundary = () => {
  const error = useRouteError();

  return (
    <SidebarProvider>
      <StudentLayout>
        <div className='flex h-full w-full flex-col items-center justify-center gap-4'>
          <h1 className='text-2xl font-bold'>Algo deu errado!</h1>
          <pre className='rounded-lg bg-destructive/10 p-4 text-sm'>
            {error instanceof Error
              ? error.message
              : JSON.stringify(error, null, 2)}
          </pre>
        </div>
      </StudentLayout>
    </SidebarProvider>
  );
};

const AppRoot = () => {
  return (
    <SidebarProvider>
      <StudentLayout>
        <Outlet />
        <FloatingChat />
      </StudentLayout>
    </SidebarProvider>
  );
};

export default AppRoot;
