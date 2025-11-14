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
  search,
  filters,
}: {
  page?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: Faq[]; metadata: Meta }> => {
  return api.get(`/faqs`, {
    params: {
      page,
      search,
      filters,
    },
  });
};

export const getFaqsQueryOptions = (options?: {
  page?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'faqs',
      {
        ...(page && { page }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getFaqs({ page, search, filters }),
  });
};

type UseFaqsOptions = {
  queryConfig?: QueryConfig<typeof getFaqsQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
};

export const useFaqs = ({
  queryConfig,
  page,
  search,
  filters,
}: UseFaqsOptions = {}) => {
  return useQuery({
    ...getFaqsQueryOptions({ page, search, filters }),
    ...queryConfig,
  });
};

