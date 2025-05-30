import { format } from 'date-fns';
import { useSearchParams } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';

import { useMovies } from '../api/get-movies';

export const MoviesList = () => {
  const [searchParams] = useSearchParams();
  const moviesQuery = useMovies({
    page: Number(searchParams.get('page') ?? 1),
  });

  if (moviesQuery.isLoading) {
    return <Spinner />;
  }

  const movies = moviesQuery.data?.data;
  const meta = moviesQuery.data?.metadata;

  if (!movies) return null;

  return (
    <Table
      data={movies}
      columns={[
        {
          title: 'Nome',
          field: 'name',
        },
        {
          title: 'Gênero',
          field: 'movieGenre',
        },
        {
          title: 'Data de lançamento',
          field: 'releaseDate',
          Cell: ({ entry: { releaseDate } }) => {
            return <span>{format(new Date(releaseDate), 'dd/MM/yyyy')}</span>;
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
