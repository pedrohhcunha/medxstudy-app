import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { ChatSession, Meta } from '@/types/api';

type PaginationResponse = { data: ChatSession[]; metadata: Meta };

export const getChatSessions = ({
  page,
  search,
  filters,
  limit,
}: {
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
}): Promise<PaginationResponse> => {
  const response = api.get<any, PaginationResponse>(`/chat-sessions`, {
    params: {
      page: page ?? 1,
      limit: limit ?? 10,
      search,
      filters,
    },
  });

  return response;
};

export const getChatSessionsQueryOptions = (options?: {
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
}) => {
  const { page, search, filters, limit } = options || {};
  return queryOptions({
    queryKey: [
      'chat-sessions',
      {
        ...(page && { page }),
        ...(search && { search }),
        ...(filters && { filters }),
        ...(limit && { limit }),
      },
    ],
    queryFn: () => getChatSessions({ page, search, filters, limit }),
  });
};

type UseChatSessionsOptions = {
  queryConfig?: QueryConfig<typeof getChatSessionsQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
};

export const useChatSessions = ({
  queryConfig,
  page,
  search,
  filters,
  limit,
}: UseChatSessionsOptions = {}) => {
  return useQuery({
    ...getChatSessionsQueryOptions({ page, search, filters, limit }),
    ...queryConfig,
  });
};
