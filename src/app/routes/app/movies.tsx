import { QueryClient } from '@tanstack/react-query';

import { ContentLayout } from '@/components/layouts';
import { getMoviesQueryOptions } from '@/features/movies/api/get-movies';
// import { CreateMovie } from '@/features/movies/components/create-movie';
import { MoviesList } from '@/features/movies/components/movies-list';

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
  return (
    <ContentLayout title='Filmes'>
      <div className='flex justify-end pb-2 items-center'>
        {/* <CreateMovie /> */}
      </div>
      <MoviesList />
    </ContentLayout>
  );
};

export default MoviesRoute;
