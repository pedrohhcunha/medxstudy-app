import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta } from '@/types/api';

export type Faq = {
  _id: string;
  question: string;
  answer: string;
  createdAt: string;
  updatedAt?: string;
};

export const getFaqs = ({
  page,
  limit,
  search,
  filters,
}: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: Faq[]; metadata: Meta }> => {
  return api.get(`/faqs`, {
    params: {
      page,
      limit,
      search,
      filters,
    },
  });
};

export const getFaqsQueryOptions = (options?: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, limit, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'faqs',
      {
        ...(page && { page }),
        ...(limit && { limit }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getFaqs({ page, limit, search, filters }),
  });
};

type UseFaqsOptions = {
  queryConfig?: QueryConfig<typeof getFaqsQueryOptions>;
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
};

export const useFaqs = ({
  queryConfig,
  page,
  limit,
  search,
  filters,
}: UseFaqsOptions = {}) => {
  return useQuery({
    ...getFaqsQueryOptions({ page, limit, search, filters }),
    ...queryConfig,
  });
};

