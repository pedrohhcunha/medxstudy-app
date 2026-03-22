import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useRouteError } from 'react-router';

import { StudentLayout } from '@/components/layouts/student-layout';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useUser } from '@/lib/auth';
import { UserStatus } from '@/types/api';
import { OnboardingFlowModal } from '@/features/onboarding/components/onboarding-flow-modal';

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
  const { data: user } = useUser();
  const location = useLocation();
  const shouldOpenOnboardingModal =
    user?.status === UserStatus.ONBOARDING_STARTED;
  const isSettingsRoute = location.pathname.includes('/settings');
  const isOnboardingSettingsIntent = location.search.includes(
    'onboardingSettings=1',
  );
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  useEffect(() => {
    if (shouldOpenOnboardingModal) {
      setIsOnboardingOpen(true);
      return;
    }

    setIsOnboardingOpen(false);
  }, [shouldOpenOnboardingModal]);

  return (
    <SidebarProvider>
      <StudentLayout>
        {isOnboardingOpen &&
          !(isSettingsRoute && isOnboardingSettingsIntent) && (
            <OnboardingFlowModal
              open={isOnboardingOpen}
              onCompleted={() => setIsOnboardingOpen(false)}
            />
          )}
        <Outlet />
      </StudentLayout>
    </SidebarProvider>
  );
};

export default AppRoot;
