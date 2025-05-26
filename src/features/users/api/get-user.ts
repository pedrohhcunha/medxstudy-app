import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { type QueryConfig } from '@/lib/react-query';
import { type User } from '@/types/api';

export const getUser = ({ userId }: { userId: number }): Promise<User> => {
  return api.get(`/users/${userId}`);
};

export const getUserQueryOptions = (userId: number) => {
  return queryOptions({
    queryKey: ['user', userId],
    queryFn: () => getUser({ userId }),
  });
};

type UseGetUserOptions = {
  userId: number;
  queryConfig?: QueryConfig<typeof getUserQueryOptions>;
};

export const useGetUser = ({ userId, queryConfig }: UseGetUserOptions) => {
  return useQuery({ ...getUserQueryOptions(userId), ...queryConfig });
};
