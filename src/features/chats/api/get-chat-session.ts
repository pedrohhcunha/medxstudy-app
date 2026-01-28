import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { ChatSession } from '@/types/api';

export const getChatSession = async ({
  chatSessionId,
}: {
  chatSessionId: string;
}): Promise<ChatSession> => {
  const response = await api.get<any, ChatSession>(
    `/chat-sessions/${chatSessionId}`,
  );

  return response;
};

export const getChatSessionQueryOptions = (options: {
  chatSessionId: string;
}) => {
  const { chatSessionId } = options;
  return queryOptions({
    queryKey: ['chat-session', chatSessionId],
    queryFn: () => getChatSession({ chatSessionId }),
  });
};

type UseChatSessionOptions = {
  queryConfig?: QueryConfig<typeof getChatSessionQueryOptions>;
  chatSessionId: string;
};

export const useChatSession = ({
  queryConfig,
  chatSessionId,
}: UseChatSessionOptions) => {
  return useQuery({
    ...getChatSessionQueryOptions({ chatSessionId }),
    ...queryConfig,
    // enabled: !!chatSessionId,
  });
};
