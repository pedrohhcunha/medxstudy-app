import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import type { MutationConfig } from '@/lib/react-query';

export const createSupportMessageInputSchema = z.object({
  message: z
    .string()
    .min(10, 'A mensagem deve ter pelo menos 10 caracteres')
    .max(5000, 'A mensagem deve ter no máximo 5000 caracteres'),
});

export type CreateSupportMessageInput = z.infer<
  typeof createSupportMessageInputSchema
>;

export type CreateSupportMessageOutput = {
  message: string;
  data: {
    _id: string;
    message: string;
    userId: string;
    createdAt: string;
  };
};

export const createSupportMessage = async (
  data: CreateSupportMessageInput
): Promise<CreateSupportMessageOutput> => {
  const response = await api.post<
    CreateSupportMessageInput,
    CreateSupportMessageOutput
  >('/support', data);
  return response;
};

type UseCreateSupportMessageOptions = {
  mutationConfig?: MutationConfig<typeof createSupportMessage>;
};

export const useCreateSupportMessage = ({
  mutationConfig,
}: UseCreateSupportMessageOptions = {}) => {
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: (data: CreateSupportMessageInput) => createSupportMessage(data),
  });
};
