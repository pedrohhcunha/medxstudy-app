import { useUser } from '@/lib/auth';

const DashboardRoute = () => {
  const { data: user } = useUser();

  return (
    <div className='flex flex-col gap-4'>
      <h1 className='text-2xl font-base'>Bem vindo, {user?.fullName}</h1>
    </div>
  );
};

export default DashboardRoute;
