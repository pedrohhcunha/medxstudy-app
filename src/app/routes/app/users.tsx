import { QueryClient } from '@tanstack/react-query';

import { ContentLayout } from '@/components/layouts';
import { getUsersQueryOptions } from '@/features/users/api/get-users';
import { CreateUser } from '@/features/users/components/create-user';
import { UsersList } from '@/features/users/components/users-list';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: { request: Request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;

    const query = getUsersQueryOptions({ page });

    return (
      queryClient.getQueryData(query.queryKey) ??
      (await queryClient.fetchQuery(query))
    );
  };

const UsersRoute = () => {
  return (
    <ContentLayout title='Usuários' hideTitle>
      <div className='flex justify-between pb-2 items-center'>
        <div className='text-xl font-semibold text-foreground'>Usuários</div>
        <CreateUser />
      </div>
      <UsersList />
    </ContentLayout>
  );
};

export default UsersRoute;
