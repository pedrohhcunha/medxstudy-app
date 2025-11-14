import { ContentLayout } from '@/components/layouts';
import { Spinner } from '@/components/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SubscriptionManagement } from '@/features/subscriptions/components';
import { useUser } from '@/lib/auth';
import { CreditCardIcon } from 'hugeicons-react';

const StudentSettingsRoute = () => {
  const { data: user, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className='flex min-h-[320px] items-center justify-center'>
        <Spinner size='lg' />
      </div>
    );
  }

  return (
    <ContentLayout title='Configurações'>
      <Tabs defaultValue='plan' className='w-full'>
        <div className='grid gap-6 md:grid-cols-[280px_auto]'>
          <div className='space-y-3'>
            <TabsList variant='sidebar'>
              <TabsTrigger
                value='plan'
                variant='sidebar'
                className='cursor-pointer'
              >
                <span className='flex items-center gap-2'>
                  <CreditCardIcon className='size-4' />
                  Meu plano
                </span>
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value='plan' className='mt-0'>
            <SubscriptionManagement user={user} />
          </TabsContent>
        </div>
      </Tabs>
    </ContentLayout>
  );
};

export default StudentSettingsRoute;

