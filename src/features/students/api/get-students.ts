import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta, Student } from '@/types/api';

export const getStudents = ({
  page,
  limit,
  search,
  filters,
}: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: Student[]; metadata: Meta }> => {
  return api.get(`/students`, {
    params: {
      page,
      limit,
      search,
      filters,
    },
  });
};

export const getStudentsQueryOptions = (options?: {
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, limit, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'students',
      {
        ...(page && { page }),
        ...(limit && { limit }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getStudents({ page, limit, search, filters }),
  });
};

type UseStudentsOptions = {
  queryConfig?: QueryConfig<typeof getStudentsQueryOptions>;
  page?: number;
  limit?: number;
  search?: string;
  filters?: string;
};

export const useStudents = ({
  queryConfig,
  page,
  limit,
  search,
  filters,
}: UseStudentsOptions = {}) => {
  return useQuery({
    ...getStudentsQueryOptions({ page, limit, search, filters }),
    ...queryConfig,
  });
};
