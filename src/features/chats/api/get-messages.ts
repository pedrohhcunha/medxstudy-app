import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Meta, Message } from '@/types/api';

type PaginationResponse = { data: Message[]; metadata: Meta }

export const getChatSessions = ({
  sessionId,
  page,
  search,
  filters,
}: {
  page?: number;
  search?: string;
  filters?: string;
  sessionId?: string;
}): Promise<PaginationResponse> => {
  if (!sessionId) {
    return Promise.resolve({
      data: [],
      metadata: {
        page: '1',
        total: 0,
        limit: '100',
      }
    });
  }
  const response = api.get<any, PaginationResponse>(`/messages`, {
    params: {
      page: page ?? 1,
      limit: 100,
      sessionId,
      search,
      filters,
    },
  });

  return response
};

export const getChatSessionsQueryOptions = (options: {
  page?: number;
  search?: string;
  filters?: string;
  sessionId?: string;
}) => {
  const { page, search, filters, sessionId } = options;
  return queryOptions({
    queryKey: [
      'messages',
      {
        ...(sessionId && { sessionId }),
      },
    ],
    queryFn: () => getChatSessions({ page, search, filters, sessionId }),
  });
};

type UseChatSessionsOptions = {
  queryConfig?: QueryConfig<typeof getChatSessionsQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
  sessionId?: string;
};

export const useMessages = ({
  queryConfig,
  page,
  search,
  filters,
  sessionId,
}: UseChatSessionsOptions = {
  }) => {
  return useQuery({
    ...getChatSessionsQueryOptions({ page, search, filters, sessionId }),
    ...queryConfig,
  });
};
