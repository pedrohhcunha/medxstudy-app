import { useSearchParams } from 'react-router';
import { formatDate } from '@/lib/utils';
import { MovieFilters } from './movie-filters';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';

import { useMovies } from '../api/get-movies';
import { UpdateMovie } from './update-movie';
import { DeleteMovie } from './delete-movie';

export const MoviesList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentFilters = searchParams.get('filters');

  const moviesQuery = useMovies({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
  });

  const handleFiltersChange = (newFilters: string) => {
    setSearchParams((prev) => {
      if (!newFilters) {
        prev.delete('filters');
      } else {
        prev.set('filters', newFilters);
      }
      return prev;
    });
  };

  if (moviesQuery.isLoading) {
    return <Spinner />;
  }

  const movies = moviesQuery.data?.data;
  const meta = moviesQuery.data?.metadata;

  if (!movies) return null;

  return (
    <>
      <MovieFilters
        onFiltersChange={handleFiltersChange}
        initialFilters={currentFilters ? JSON.parse(currentFilters) : undefined}
      />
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
            breakpoint: 'sm',
          },
          {
            title: 'Diretor',
            field: 'director',
            breakpoint: 'sm',
            Cell: ({ entry }) => {
              return <span>{entry.director?.fullName ?? 'N/A'}</span>;
            },
          },
          {
            title: 'Data de lançamento',
            breakpoint: 'md',
            field: 'releaseDate',
            Cell: ({ entry }) => {
              return <span>{formatDate(entry.releaseDate)}</span>;
            },
          },
          {
            title: '',
            field: 'id',
            Cell: ({ entry: movie }) => {
              return (
                <div className='flex gap-0 justify-end'>
                  <DeleteMovie movieId={movie.id} />
                  <UpdateMovie movieId={movie.id} movie={movie} />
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
