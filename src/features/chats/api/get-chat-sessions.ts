import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { ChatMode, ChatSession, Meta } from '@/types/api';

type PaginationResponse = { data: ChatSession[]; metadata: Meta };

export const getChatSessions = ({
  page,
  search,
  filters,
  limit,
  mode,
}: {
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
  mode?: ChatMode;
}): Promise<PaginationResponse> => {
  const response = api.get<any, PaginationResponse>(`/chat-sessions`, {
    params: {
      page: page ?? 1,
      limit: limit ?? 10,
      search,
      filters,
      mode,
    },
  });

  return response;
};

export const getChatSessionsQueryOptions = (options?: {
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
  mode?: ChatMode;
}) => {
  const { page, search, filters, limit, mode } = options || {};
  return queryOptions({
    queryKey: [
      'chat-sessions',
      {
        ...(page && { page }),
        ...(search && { search }),
        ...(filters && { filters }),
        ...(limit && { limit }),
        ...(mode && { mode }),
      },
    ],
    queryFn: () => getChatSessions({ page, search, filters, limit, mode }),
  });
};

type UseChatSessionsOptions = {
  queryConfig?: QueryConfig<typeof getChatSessionsQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
  mode?: ChatMode;
};

export const useChatSessions = ({
  queryConfig,
  page,
  search,
  filters,
  limit,
  mode,
}: UseChatSessionsOptions = {}) => {
  return useQuery({
    ...getChatSessionsQueryOptions({ page, search, filters, limit, mode }),
    ...queryConfig,
  });
};
