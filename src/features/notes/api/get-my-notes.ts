import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta } from '@/types/api';

export type Note = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  createdBy: string;
};

export const getMyNotes = ({
  page,
  search,
  filters,
}: {
  page?: number;
  search?: string;
  filters?: string;
}): Promise<{ data: Note[]; metadata: Meta }> => {
  return api.get(`/notes/my`, {
    params: {
      page,
      search,
      filters,
    },
  });
};

export const getMyNotesQueryOptions = (options?: {
  page?: number;
  search?: string;
  filters?: string;
}) => {
  const { page, search, filters } = options || {};
  return queryOptions({
    queryKey: [
      'notes',
      'my',
      {
        ...(page && { page }),
        ...(search && { search }),
        ...(filters && { filters }),
      },
    ],
    queryFn: () => getMyNotes({ page, search, filters }),
  });
};

type UseMyNotesOptions = {
  queryConfig?: QueryConfig<typeof getMyNotesQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
};

export const useMyNotes = ({
  queryConfig,
  page,
  search,
  filters,
}: UseMyNotesOptions = {}) => {
  return useQuery({
    ...getMyNotesQueryOptions({ page, search, filters }),
    ...queryConfig,
  });
};

