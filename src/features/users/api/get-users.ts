import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta, User } from '@/types/api';

export const getUsers = ({
  page,
}: {
  page?: number;
}): Promise<{ data: User[]; metadata: Meta }> => {
  return api.get(`/users`, {
    params: {
      page,
    },
  });
};

export const getUsersQueryOptions = (options?: { page?: number }) => {
  return queryOptions({
    queryKey: ['users', { page: options?.page ?? 1 }],
    queryFn: () => getUsers({ page: options?.page ?? 1 }),
  });
};

type UseUsersOptions = {
  queryConfig?: QueryConfig<typeof getUsersQueryOptions>;
  page?: number;
};

export const useUsers = ({ queryConfig, page }: UseUsersOptions = {}) => {
  return useQuery({
    ...getUsersQueryOptions({ page }),
    ...queryConfig,
  });
};
