import { QueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useLoaderData } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { getUsersQueryOptions } from '@/features/users/api/get-users';
import { CreateUser } from '@/features/users/components/create-user';
import { UsersList } from '@/features/users/components/users-list';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: { request: Request }) => {
    try {
      const url = new URL(request.url);
      const page = Number(url.searchParams.get('page')) || 1;

      const query = getUsersQueryOptions({ page });

      const data =
        queryClient.getQueryData(query.queryKey) ??
        (await queryClient.fetchQuery(query));

      if (!data) {
        throw new Error('Failed to fetch users data');
      }

      return data;
    } catch (error) {
      console.error('Error in users loader:', error);
      throw error;
    }
  };

const UsersRoute = () => {
  const data = useLoaderData();

  useEffect(() => {
    console.log('Users route data:', data);
  }, [data]);

  return (
    <ContentLayout title='Usuários'>
      <div className='flex justify-end pb-2 items-center'>
        <CreateUser />
      </div>
      <UsersList />
    </ContentLayout>
  );
};

export default UsersRoute;
