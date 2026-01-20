import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { getChatSessionsQueryOptions } from './get-chat-sessions';

export type CreateMessageInput = {
  prompt: string;
  sessionId?: string;
  documentIds?: string[];
  noteIds?: string[];
};

export type CreateMessageOutput = {
  chatSessionId: string;
  message: string;
};

export const createMessage = async (
  data: CreateMessageInput,
): Promise<CreateMessageOutput> => {
  const response = await api.post<CreateMessageInput, CreateMessageOutput>(
    '/messages',
    data,
  );
  return response;
};

export const useCreateMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getChatSessionsQueryOptions().queryKey,
      });
    },
    mutationFn: (data: CreateMessageInput) => createMessage(data),
  });
};
