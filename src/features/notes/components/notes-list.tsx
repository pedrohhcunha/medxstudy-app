import { useNavigate, useSearchParams } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { formatDate } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useGetStudentNotes } from '../api/use-get-student-notes';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';

export const NoteList = () => {
  const { data: user } = useUser();
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();
  const navigate = useNavigate();

  const noteSessionsQuery = useGetStudentNotes({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
  });

  if (noteSessionsQuery.isLoading) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  if (noteSessionsQuery.isError) {
    console.error(noteSessionsQuery.error);
    return (
      <>
        <div>Houve um erro ao carregar os usuários.</div>
      </>
    );
  }

  const notes = noteSessionsQuery.data?.data;
  const meta = noteSessionsQuery?.data?.metadata;

  return (
    <>
      <Table
        onClick={(entry) => {
          navigate(
            paths.student.note.getHref(user!.studentId!._id, entry._id),
          );
        }}
        data={notes || []}
        columns={[
          {
            title: 'Título',
            field: 'title',
          },
          {
            title: 'Criado em',
            field: 'createdAt',
            breakpoint: 'lg',
            Cell: ({ entry: { createdAt } }) => {
              return <span>{formatDate(createdAt)}</span>;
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
    </>
  );
};
