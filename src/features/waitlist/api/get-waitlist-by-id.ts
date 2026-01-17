import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';

import type { Waitlist } from '../types';

export const getWaitlistById = (id: string): Promise<{ data: Waitlist }> => {
  return api.get(`/waitlist/${id}`);
};

export const getWaitlistByIdQueryOptions = (id: string) => {
  return queryOptions({
    queryKey: ['waitlist', id],
    queryFn: () => getWaitlistById(id),
  });
};

type UseWaitlistByIdOptions = {
  id: string;
  queryConfig?: QueryConfig<typeof getWaitlistByIdQueryOptions>;
};

export const useWaitlistById = ({
  id,
  queryConfig,
}: UseWaitlistByIdOptions) => {
  return useQuery({
    ...getWaitlistByIdQueryOptions(id),
    ...queryConfig,
  });
};
