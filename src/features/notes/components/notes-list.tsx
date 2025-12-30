import { useNavigate, useSearchParams } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useGetStudentNotes } from '../api/use-get-student-notes';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { NoteActions } from './user-actions';
import type { Note } from '@/types/api';

export const NoteList = () => {
  const { data: user } = useUser();
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();
  const navigate = useNavigate();

  const { data, isError, isLoading } = useGetStudentNotes({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
  });

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-32'>
        <Spinner />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className='flex justify-center items-center h-32'>
        <div>Houve um erro ao carregar as anotações</div>
      </div>
    );
  }

  const notes = data.data;
  const meta = data.metadata;

  return (
    <>
      <Table
        onClick={(entry: Note) => {
          navigate(
            paths.student.notes.getHref(user!.studentId!._id, entry._id),
          );
        }}
        data={notes || []}
        columns={[
          {
            title: 'Título',
            field: 'title',
          },
          {
            title: '',
            field: '_id',
            Cell: ({ entry }: { entry: Note }) => {
              return (
                <div className='flex gap-0 justify-end items-center'>
                  <NoteActions noteId={entry._id} />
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
    </>
  );
};
