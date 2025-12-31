import { useSearchParams } from 'react-router';
import { useNavigate } from 'react-router';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { getInitials, getRoleLabel, formatDate } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useUsers } from '../api/get-users';

import { UserActions } from './user-actions';
import { Role } from '@/types/api';
import {
  CheckmarkCircle01Icon,
  CancelCircleIcon,
  LockIcon,
} from 'hugeicons-react';

export const UsersList = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentFilters } = useFilterParams();
  let parsedFilters = {};
  try {
    parsedFilters = currentFilters ? JSON.parse(currentFilters) : {};
  } catch (error) {
    parsedFilters = {};
  }

  const handleItemsPerPageChange = (newLimit: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1'); // Reset to first page when changing limit
    params.set('limit', newLimit.toString());
    navigate(`?${params.toString()}`);
  };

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
              const badgeVariant = ({
                ACTIVE: 'success',
                INACTIVE: 'destructive',
                ONBOARDING: 'warning',
              }[status] || 'secondary') as
                | 'success'
                | 'destructive'
                | 'warning'
                | 'secondary';

              const badgeText =
                {
                  ACTIVE: 'Ativo',
                  INACTIVE: 'Inativo',
                  ONBOARDING: 'Em Onboarding',
                }[status] || 'Desconhecido';

              return <Badge variant={badgeVariant}>{badgeText}</Badge>;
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
