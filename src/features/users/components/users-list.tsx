import { useSearchParams } from 'react-router';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { getInitials, getRoleLabel, formatDate } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useUsers } from '../api/get-users';

import { UserActions } from './user-actions';
import { Role } from '@/types/api';

export const UsersList = () => {
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();
  let parsedFilters = {};
  try {
    parsedFilters = currentFilters ? JSON.parse(currentFilters) : {};
  } catch (error) {
    parsedFilters = {};
  }
  const usersQuery = useUsers({
    page: Number(searchParams.get('page') ?? 1),
    filters: JSON.stringify({
      ...(parsedFilters ? parsedFilters : {}),
      role: {
        ne: Role.STUDENT,
      },
    }),
  });

  if (usersQuery.isLoading) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  if (usersQuery.isError) {
    console.error(usersQuery.error);
    return (
      <>
        <div>Houve um erro ao carregar os usuários.</div>
      </>
    );
  }

  const users = usersQuery.data?.data;
  const meta = usersQuery.data?.metadata;

  return (
    <>
      <Table
        data={users || []}
        columns={[
          {
            title: 'Nome',
            field: 'fullName',
            Cell: ({ entry: { fullName, avatarUrl } }) => {
              return (
                <div className='flex items-center gap-2'>
                  <Avatar>
                    <AvatarImage src={avatarUrl} />
                    <AvatarFallback>
                      {fullName ? getInitials(fullName) : ''}
                    </AvatarFallback>
                  </Avatar>
                  <span>{fullName}</span>
                </div>
              );
            },
          },
          {
            title: 'Cargo',
            field: 'role',
            breakpoint: 'sm',
            Cell: ({ entry: { role } }) => {
              return <span>{getRoleLabel(role)}</span>;
            },
          },
          {
            title: 'Email',
            field: 'email',
            breakpoint: 'md',
          },
          {
            title: 'Criado em',
            field: 'createdAt',
            breakpoint: 'lg',
            Cell: ({ entry: { createdAt } }) => {
              return <span>{formatDate(createdAt)}</span>;
            },
          },
          {
            title: '',
            field: '_id',
            Cell: ({ entry: user }) => {
              return (
                <div className='flex gap-0 justify-end items-center'>
                  <UserActions user={user} />
                </div>
              );
            },
          },
        ]}
        pagination={{
          currentPage: Number(meta?.page ?? 1),
          totalPages: Math.ceil(
            Number(meta?.total ?? 0) / Number(meta?.limit ?? 10)
          ),
          rootUrl: '',
        }}
      />
    </>
  );
};
