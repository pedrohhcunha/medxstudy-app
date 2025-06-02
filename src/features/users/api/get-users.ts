import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta, User } from '@/types/api';

export const getUsers = ({
  page,
  search,
}: {
  page?: number;
  search?: string;
}): Promise<{ data: User[]; metadata: Meta }> => {
  return api.get(`/users`, {
    params: {
      page,
      search,
    },
  });
};

export const getUsersQueryOptions = (options?: {
  page?: number;
  search?: string;
}) => {
  const { page, search } = options || {};
  return queryOptions({
    queryKey: [
      'users',
      {
        ...(page && { page }),
        ...(search && { search }),
      },
    ],
    queryFn: () => getUsers({ page, search }),
  });
};

type UseUsersOptions = {
  queryConfig?: QueryConfig<typeof getUsersQueryOptions>;
  page?: number;
  search?: string;
};

export const useUsers = ({
  queryConfig,
  page,
  search,
}: UseUsersOptions = {}) => {
  return useQuery({
    ...getUsersQueryOptions({ page, search }),
    ...queryConfig,
  });
};
