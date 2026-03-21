import { useSearchParams } from 'react-router';
import { useNavigate } from 'react-router';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { EmptyState } from '@/components/ui/empty-state';
import { getInitials, formatDate, formatPhone } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';
import { StudentStatusBadge } from './student-status-badge';
import { SubscriptionStatusBadge } from './subscription-status-badge';

import { useStudents } from '../api/get-students';
import { parseStudentFilters } from '../lib/utils';
import {
  StudentIcon,
  Search01Icon,
  MoreVerticalIcon,
  CreditCardIcon,
} from 'hugeicons-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { UpdateStudentSystemPrompt } from './update-student-system-prompt';

export const StudentsList = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentFilters } = useFilterParams();
  const parsedFilters = parseStudentFilters(currentFilters);

  const handleItemsPerPageChange = (newLimit: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1'); // Reset to first page when changing limit
    params.set('limit', newLimit.toString());
    navigate(`?${params.toString()}`);
  };

  const studentsQuery = useStudents({
    page: Number(searchParams.get('page') ?? 1),
    limit: Number(searchParams.get('limit') ?? 10),
    search: searchParams.get('search') || undefined,
    filters: JSON.stringify(parsedFilters ? parsedFilters : {}),
  });

  if (studentsQuery.isLoading) {
    return (
      <div className='flex items-center justify-center min-h-96'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (studentsQuery.isError) {
    console.error(studentsQuery.error);
    return (
      <div className='flex items-center justify-center min-h-96'>
        <div className='text-center space-y-2'>
          <p className='text-lg font-semibold text-destructive'>
            Erro ao carregar estudantes
          </p>
          <p className='text-sm text-muted-foreground'>
            Tente novamente mais tarde
          </p>
        </div>
      </div>
    );
  }

  const students = studentsQuery.data?.data;
  const meta = studentsQuery.data?.metadata;
  const hasSearch = searchParams.get('search');
  const hasFilters = currentFilters && currentFilters !== '{}';

  // Empty state when no students found
  if (students && students.length === 0) {
    return (
      <EmptyState
        icon={
          hasSearch || hasFilters ? (
            <Search01Icon className='size-12' />
          ) : (
            <StudentIcon className='size-12' />
          )
        }
        title={
          hasSearch || hasFilters
            ? 'Nenhum estudante encontrado'
            : 'Nenhum estudante cadastrado'
        }
        description={
          hasSearch || hasFilters
            ? 'Tente ajustar os filtros ou termos de busca para encontrar o que procura.'
            : 'Ainda não há estudantes cadastrados no sistema. Os estudantes são criados automaticamente quando fazem o primeiro acesso.'
        }
      />
    );
  }

  return (
    <div className='space-y-4'>
      <Table
        data={students || []}
        columns={[
          {
            title: 'Estudante',
            field: 'userId',
            Cell: ({ entry }) => {
              const { fullName, avatarUrl, email } = entry.userId || {};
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
            title: 'Status Onboarding',
            field: 'userId',
            breakpoint: 'sm',
            Cell: ({ entry }) => {
              return <StudentStatusBadge status={entry.userId?.status} />;
            },
          },
          {
            title: 'Assinatura',
            field: 'subscription',
            breakpoint: 'sm',
            Cell: ({ entry }) => {
              return (
                <SubscriptionStatusBadge status={entry.subscription?.status} />
              );
            },
          },
          {
            title: 'Telefone',
            field: 'phone',
            breakpoint: 'md',
            Cell: ({ entry }) => (
              <span className='text-sm text-muted-foreground'>
                {formatPhone(entry.phone)}
              </span>
            ),
          },
          {
            title: 'Universidade',
            field: 'university',
            breakpoint: 'lg',
            Cell: ({ entry }) => (
              <span className='text-sm text-muted-foreground'>
                {entry.university}
              </span>
            ),
          },
          {
            title: 'Criado em',
            field: 'createdAt',
            breakpoint: 'xl',
            Cell: ({ entry: { createdAt } }) => {
              return (
                <span className='text-sm text-muted-foreground'>
                  {formatDate(createdAt)}
                </span>
              );
            },
          },
          {
            title: 'Ações',
            field: '_id',
            Cell: ({ entry }) => {
              return (
                <div className='flex items-center justify-end'>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant='ghost' size='icon-sm'>
                        <MoreVerticalIcon className='size-4' />
                        <span className='sr-only'>Abrir menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end' className='w-64'>
                      {entry.subscription?.stripeLink && (
                        <DropdownMenuItem
                          onClick={() =>
                            window.open(
                              entry.subscription?.stripeLink,
                              '_blank',
                            )
                          }
                        >
                          <CreditCardIcon className='size-4 mr-2' />
                          Ver assinatura no Stripe
                        </DropdownMenuItem>
                      )}
                      <UpdateStudentSystemPrompt
                        studentId={entry._id}
                        currentPrompt={entry.systemPrompt}
                      />
                    </DropdownMenuContent>
                  </DropdownMenu>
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
