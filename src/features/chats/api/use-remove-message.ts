import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { getChatSessionsQueryOptions } from './get-messages';

export type RemoveMessageInput = {
  messageId: string;
};

export type RemoveMessageResponse = {
  messageId: string;
};

export const removeMessage = async (
  data: RemoveMessageInput,
): Promise<RemoveMessageResponse> => {
  const response = await api.delete<RemoveMessageResponse>(
    `/messages/${data.messageId}`,
  );
  return response as unknown as RemoveMessageResponse;
};

export const useRemoveMessage = (chatSessionId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RemoveMessageInput) => removeMessage(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getChatSessionsQueryOptions({
          sessionId: chatSessionId,
        }).queryKey,
      });
    },
  });
};
