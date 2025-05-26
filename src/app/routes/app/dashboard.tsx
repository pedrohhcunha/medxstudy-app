import { useUser } from '@/lib/auth';
import { ContentLayout } from '@/components/layouts';

const DashboardRoute = () => {
  const { data: user } = useUser();

  return (
    <ContentLayout title='Dashboard'>
      <div className='flex flex-col gap-4'>
        <h1 className='text-2xl font-base'>Bem vindo, {user?.fullName}</h1>
      </div>
    </ContentLayout>
  );
};

export default DashboardRoute;
