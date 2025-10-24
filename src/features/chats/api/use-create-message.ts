import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { getChatSessionsQueryOptions } from './get-chat-sessions';
import type { ChatSession } from '@/types/api';


export const createMessageInputSchema = z.object({
  prompt: z
    .string()
    .min(1, { message: 'Nome completo é obrigatório' })
    .min(3, { message: 'Nome completo deve ter no mínimo 3 caracteres' })
    .max(100, { message: 'Nome completo deve ter no máximo 100 caracteres' }),
  sessionId: z.string().optional(),
});

export type CreateMessageInput = z.infer<typeof createMessageInputSchema>;

export type CreateMessageOutput = {
  chatSession: ChatSession,
  message: string
};

export const createMessage = async (data: CreateMessageInput): Promise<CreateMessageOutput> => {
  const response = await api.post<CreateMessageInput, CreateMessageOutput>('/messages', data);
  return response;
};

type UseCreateMessageOptions = {
  mutationConfig?: MutationConfig<typeof createMessage>;
};

export const useCreateMessage = ({ mutationConfig }: UseCreateMessageOptions) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getChatSessionsQueryOptions().queryKey,
      });

      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: (data: CreateMessageInput) => createMessage(data),
  });
};
