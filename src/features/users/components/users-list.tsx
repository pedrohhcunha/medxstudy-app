import { format } from 'date-fns';
import { useSearchParams } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';

import { useUsers } from '../api/get-users';

import { DeleteUser } from './delete-user';
import { UpdateUser } from './update-user';

export const UsersList = () => {
  const [searchParams] = useSearchParams();
  const usersQuery = useUsers({
    page: Number(searchParams.get('page') ?? 1),
  });

  if (usersQuery.isLoading) {
    return <Spinner />;
  }

  const users = usersQuery.data?.data;
  const meta = usersQuery.data?.metadata;

  if (!users) return null;

  return (
    <Table
      data={users}
      columns={[
        { title: 'Nome', field: 'fullName' },
        { title: 'Email', field: 'email' },
        {
          title: 'Criado em',
          field: 'createdAt',
          Cell: ({ entry: { createdAt } }) => {
            return <span>{format(new Date(createdAt), 'dd/MM/yyyy')}</span>;
          },
        },
        {
          title: '',
          field: 'id',
          Cell: ({ entry: user }) => {
            return (
              <div className='flex gap-0 justify-end'>
                <DeleteUser id={user.id} />
                <UpdateUser userId={user.id} user={user} />
              </div>
            );
          },
        },
      ]}
      pagination={{
        currentPage: Number(meta?.page ?? 1),
        totalPages: Math.ceil(
          Number(meta?.total ?? 0) / Number(meta?.limit ?? 10),
        ),
        rootUrl: '',
      }}
    />
  );
};
