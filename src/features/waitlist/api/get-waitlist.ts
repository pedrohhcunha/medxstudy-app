import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta } from '@/types/api';

import type { Waitlist } from '../types';

export const getWaitlist = ({
  page,
  search,
  filters,
}: {
  page?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: Waitlist[]; metadata: Meta }> => {
  return api.get(`/waitlist`, {
    params: {
      page,
      search,
      filters,
    },
  });
};

export const getWaitlistQueryOptions = (options?: {
  page?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'waitlist',
      {
        ...(page && { page }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getWaitlist({ page, search, filters }),
  });
};

type UseWaitlistOptions = {
  queryConfig?: QueryConfig<typeof getWaitlistQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
};

export const useWaitlist = ({
  queryConfig,
  page,
  search,
  filters,
}: UseWaitlistOptions = {}) => {
  return useQuery({
    ...getWaitlistQueryOptions({ page, search, filters }),
    ...queryConfig,
  });
};
