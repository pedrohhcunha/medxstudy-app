import { QueryClient } from '@tanstack/react-query';

import { ContentLayout } from '@/components/layouts';
import {
  getMoviesQueryOptions,
  CreateMovie,
  MoviesList,
  MovieFilters,
} from '@/features/movies';
import { useFilterParams } from '@/hooks/use-filter-params';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: { request: Request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const query = getMoviesQueryOptions({ page });
    return (
      queryClient.getQueryData(query.queryKey) ??
      (await queryClient.fetchQuery(query))
    );
  };

const MoviesRoute = () => {
  const { handleFiltersChange, initialFilters } = useFilterParams();

  return (
    <ContentLayout
      title='Filmes'
      rightContent={
        <>
          <MovieFilters
            onFiltersChange={handleFiltersChange}
            initialFilters={initialFilters}
          />
          <CreateMovie />
        </>
      }
    >
      <MoviesList />
    </ContentLayout>
  );
};

export default MoviesRoute;
