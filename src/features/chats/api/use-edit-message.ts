import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import type { Message } from '@/types/api';
import { getChatSessionsQueryOptions } from './get-messages';

export type EditMessageInput = {
  chatSessionId: string;
  messageId: string;
  content: string;
};

export type EditMessageResponse = {
  message: Message;
};

export const editMessage = async (
  data: EditMessageInput,
): Promise<EditMessageResponse> => {
  const response = await api.patch<EditMessageResponse>(
    `/messages/${data.messageId}`,
    {
      content: data.content,
      sessionId: data.chatSessionId,
    },
  );
  return response as unknown as EditMessageResponse;
};

export const useEditMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EditMessageInput) => editMessage(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: getChatSessionsQueryOptions({
          sessionId: variables.chatSessionId,
        }).queryKey,
      });
    },
  });
};
