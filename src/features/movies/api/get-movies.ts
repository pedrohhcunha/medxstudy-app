import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta, Movie } from '@/types/api';

export const getMovies = ({
  page,
}: {
  page?: number;
}): Promise<{ data: Movie[]; metadata: Meta }> => {
  return api.get(`/movies`, {
    params: {
      page,
    },
  });
};

export const getMoviesQueryOptions = (options?: { page?: number }) => {
  const { page } = options || {};
  return queryOptions({
    queryKey: page ? ['movies', { page }] : ['movies'],
    queryFn: () => getMovies({ page }),
  });
};

type UseMoviesOptions = {
  queryConfig?: QueryConfig<typeof getMoviesQueryOptions>;
  page?: number;
};

export const useMovies = ({ queryConfig, page }: UseMoviesOptions = {}) => {
  return useQuery({
    ...getMoviesQueryOptions({ page }),
    ...queryConfig,
  });
};
