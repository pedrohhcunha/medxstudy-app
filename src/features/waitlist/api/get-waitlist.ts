import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta } from '@/types/api';

import type { Waitlist } from '../types';

export const getWaitlist = ({
  page,
  limit,
  search,
  filters,
}: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: Waitlist[]; metadata: Meta }> => {
  return api.get(`/waitlist`, {
    params: {
      page,
      limit,
      search,
      filters,
    },
  });
};

export const getWaitlistQueryOptions = (options?: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, limit, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'waitlist',
      {
        ...(page && { page }),
        ...(limit && { limit }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getWaitlist({ page, limit, search, filters }),
  });
};

type UseWaitlistOptions = {
  queryConfig?: QueryConfig<typeof getWaitlistQueryOptions>;
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
};

export const useWaitlist = ({
  queryConfig,
  page,
  limit,
  search,
  filters,
}: UseWaitlistOptions = {}) => {
  return useQuery({
    ...getWaitlistQueryOptions({ page, limit, search, filters }),
    ...queryConfig,
  });
};
