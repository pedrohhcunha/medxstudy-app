import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { ChatMode, type ChatSession } from '@/types/api';
import { getChatSessionQueryOptions } from './get-chat-session';
import { getChatSessionsQueryOptions } from './get-chat-sessions';

export type UpdateChatModeInput = {
  chatSessionId: string;
  mode: ChatMode;
};

export const updateChatMode = async (
  data: UpdateChatModeInput,
): Promise<ChatSession> => {
  const response = await api.patch<{ mode: ChatMode }, ChatSession>(
    `/chat-sessions/${data.chatSessionId}/mode`,
    { mode: data.mode },
  );
  return response;
};

export const useUpdateChatMode = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateChatModeInput) => updateChatMode(data),
    onSuccess: (data, variables) => {
      // Invalidate chat session query
      queryClient.invalidateQueries({
        queryKey: getChatSessionQueryOptions({
          chatSessionId: variables.chatSessionId,
        }).queryKey,
      });

      // Invalidate chat sessions list
      queryClient.invalidateQueries({
        queryKey: getChatSessionsQueryOptions().queryKey,
      });

      // Update the cache directly for immediate UI update
      queryClient.setQueryData<ChatSession>(
        getChatSessionQueryOptions({
          chatSessionId: variables.chatSessionId,
        }).queryKey,
        data,
      );
    },
  });
};
