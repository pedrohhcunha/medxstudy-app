import { useSearchParams } from 'react-router';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { useFilterParams } from '@/hooks/use-filter-params';
import {
  formatDate,
  formatPhone,
  getInitials,
  getStatusLabel,
} from '@/lib/utils';

import { UserStatus } from '@/types/api';
import { useStudents } from '../api/get-students';
import { StudentActions } from './student-actions';

export const StudentsList = () => {
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();

  const studentsQuery = useStudents({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
  });

  if (studentsQuery.isLoading) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  if (studentsQuery.isError) {
    console.error(studentsQuery.error);
    return (
      <>
        <div>Houve um erro ao carregar os estudantes.</div>
      </>
    );
  }

  const students = studentsQuery.data?.data;
  const meta = studentsQuery.data?.metadata;

  return (
    <>
      <Table
        data={students || []}
        columns={[
          {
            title: 'Usuário',
            field: 'userId',
            Cell: ({ entry }) => (
              <div className='flex items-center space-x-3'>
                <Avatar className='h-8 w-8'>
                  <AvatarImage
                    src={entry.userId?.avatarUrl}
                    alt={entry.userId?.fullName}
                  />
                  <AvatarFallback>
                    {getInitials(entry.userId?.fullName || '')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className='font-medium'>{entry.userId?.fullName}</div>
                  <div className='text-sm text-gray-500'>
                    {entry.userId?.email}
                  </div>
                </div>
              </div>
            ),
          },
          {
            title: 'Status',
            field: 'userId',
            Cell: ({ entry }) => {
              let color = 'text-yellow-600';
              if (entry.userId?.status === UserStatus.ACTIVE) {
                color = 'text-green-600';
              } else if (entry.userId?.status === UserStatus.INACTIVE) {
                color = 'text-red-600';
              }
              return (
                <span className={color}>
                  {getStatusLabel(entry.userId?.status)}
                </span>
              );
            },
          },
          {
            title: 'Telefone',
            field: 'phone',
            Cell: ({ entry }) => <span>{formatPhone(entry.phone)}</span>,
          },
          {
            title: 'Universidade',
            field: 'university',
          },
          {
            title: 'Estado',
            field: 'state',
          },
          {
            title: 'Criado em',
            field: 'createdAt',
            Cell: ({ entry }) => <span>{formatDate(entry.createdAt)}</span>,
          },

          {
            title: '',
            field: '_id',
            Cell: ({ entry: student }) => {
              return (
                <div className='flex gap-0 justify-end items-center'>
                  <StudentActions student={student} />
                </div>
              );
            },
          },
        ]}
        pagination={
          meta
            ? {
                currentPage: Number(meta.page),
                totalPages: Math.ceil(Number(meta.total) / Number(meta.limit)),
                rootUrl: '/students',
              }
            : undefined
        }
      />
    </>
  );
};
