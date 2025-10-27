import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta, Student } from '@/types/api';

export const getStudents = ({
  page,
  search,
  filters,
}: {
  page?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: Student[]; metadata: Meta }> => {
  return api.get(`/students`, {
    params: {
      page,
      search,
      filters,
    },
  });
};

export const getStudentsQueryOptions = (options?: {
  page?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'students',
      {
        ...(page && { page }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getStudents({ page, search, filters }),
  });
};

type UseStudentsOptions = {
  queryConfig?: QueryConfig<typeof getStudentsQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
};

export const useStudents = ({
  queryConfig,
  page,
  search,
  filters,
}: UseStudentsOptions = {}) => {
  return useQuery({
    ...getStudentsQueryOptions({ page, search, filters }),
    ...queryConfig,
  });
};
