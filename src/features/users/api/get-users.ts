import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta, User } from '@/types/api';

export const getUsers = ({
  page,
  limit,
  search,
  filters,
}: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: User[]; metadata: Meta }> => {
  return api.get(`/users`, {
    params: {
      page,
      limit,
      search,
      filters,
    },
  });
};

export const getUsersQueryOptions = (options?: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, limit, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'users',
      {
        ...(page && { page }),
        ...(limit && { limit }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getUsers({ page, limit, search, filters }),
  });
};

type UseUsersOptions = {
  queryConfig?: QueryConfig<typeof getUsersQueryOptions>;
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
};

export const useUsers = ({
  queryConfig,
  page,
  limit,
  search,
  filters,
}: UseUsersOptions = {}) => {
  return useQuery({
    ...getUsersQueryOptions({ page, limit, search, filters }),
    ...queryConfig,
  });
};
