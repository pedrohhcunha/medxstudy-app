import { useSearchParams } from 'react-router';
import { useNavigate } from 'react-router';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { EmptyState } from '@/components/ui/empty-state';
import { getInitials, getRoleLabel, formatDate } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useUsers } from '../api/get-users';
import { UserActions } from './user-actions';
import { Role } from '@/types/api';
import { parseUserFilters, getUserStatusLabel } from '../lib/utils';
import { USER_STATUS_BADGE_VARIANTS } from '../lib/constants';
import { UserGroupIcon, Search01Icon } from 'hugeicons-react';

export const UsersList = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentFilters } = useFilterParams();
  const parsedFilters = parseUserFilters(currentFilters);

  const handleItemsPerPageChange = (newLimit: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1'); // Reset to first page when changing limit
    params.set('limit', newLimit.toString());
    navigate(`?${params.toString()}`);
  };

  const usersQuery = useUsers({
    page: Number(searchParams.get('page') ?? 1),
    limit: Number(searchParams.get('limit') ?? 10),
    search: searchParams.get('search') || undefined,
    filters: JSON.stringify({
      ...(parsedFilters ? parsedFilters : {}),
      role: {
        ne: Role.STUDENT,
      },
    }),
  });

  if (usersQuery.isLoading) {
    return (
      <div className='flex items-center justify-center min-h-96'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (usersQuery.isError) {
    console.error(usersQuery.error);
    return (
      <div className='flex items-center justify-center min-h-96'>
        <div className='text-center space-y-2'>
          <p className='text-lg font-semibold text-destructive'>
            Erro ao carregar usuários
          </p>
          <p className='text-sm text-muted-foreground'>
            Tente novamente mais tarde
          </p>
        </div>
      </div>
    );
  }

  const users = usersQuery.data?.data;
  const meta = usersQuery.data?.metadata;
  const hasSearch = searchParams.get('search');
  const hasFilters = currentFilters && currentFilters !== '{}';

  // Empty state when no users found
  if (users && users.length === 0) {
    return (
      <EmptyState
        icon={
          hasSearch || hasFilters ? (
            <Search01Icon className='size-12' />
          ) : (
            <UserGroupIcon className='size-12' />
          )
        }
        title={
          hasSearch || hasFilters
            ? 'Nenhum usuário encontrado'
            : 'Nenhum usuário cadastrado'
        }
        description={
          hasSearch || hasFilters
            ? 'Tente ajustar os filtros ou termos de busca para encontrar o que procura.'
            : 'Ainda não há usuários cadastrados no sistema. Crie o primeiro usuário para começar.'
        }
      />
    );
  }

  return (
    <div className='space-y-4'>
      <Table
        data={users || []}
        columns={[
          {
            title: 'Usuário',
            field: 'fullName',
            Cell: ({ entry: { fullName, avatarUrl, email } }) => {
              return (
                <div className='flex items-center gap-3'>
                  <Avatar className='h-9 w-9'>
                    <AvatarImage src={avatarUrl} />
                    <AvatarFallback className='text-xs'>
                      {fullName ? getInitials(fullName) : ''}
                    </AvatarFallback>
                  </Avatar>
                  <div className='flex flex-col'>
                    <span className='text-sm font-medium'>{fullName}</span>
                    <span className='text-xs text-muted-foreground'>
                      {email}
                    </span>
                  </div>
                </div>
              );
            },
          },
          {
            title: 'Cargo',
            field: 'role',
            breakpoint: 'sm',
            Cell: ({ entry: { role } }) => {
              return (
                <Badge
                  variant={role === 'ADMINISTRATOR' ? 'default' : 'secondary'}
                >
                  {getRoleLabel(role)}
                </Badge>
              );
            },
          },
          {
            title: 'Status',
            field: 'status',
            breakpoint: 'md',
            Cell: ({ entry: { status } }) => {
              const badgeVariant =
                USER_STATUS_BADGE_VARIANTS[status] || 'secondary';
              const badgeText = getUserStatusLabel(status);

              return (
                <Badge
                  variant={
                    badgeVariant as
                      | 'success'
                      | 'destructive'
                      | 'warning'
                      | 'secondary'
                  }
                >
                  {badgeText}
                </Badge>
              );
            },
          },
          {
            title: 'Criado em',
            field: 'createdAt',
            breakpoint: 'lg',
            Cell: ({ entry: { createdAt } }) => {
              return (
                <span className='text-sm text-muted-foreground'>
                  {formatDate(createdAt)}
                </span>
              );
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
            Number(meta?.total ?? 0) / Number(meta?.limit ?? 10),
          ),
          totalItems: Number(meta?.total ?? 0),
          itemsPerPage: Number(meta?.limit ?? 10),
          onItemsPerPageChange: handleItemsPerPageChange,
          rootUrl: '',
        }}
      />
    </div>
  );
};
