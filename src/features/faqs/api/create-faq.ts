import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import type { Faq } from './get-faqs';

import { getFaqsQueryOptions } from './get-faqs';

export const createFaqInputSchema = z.object({
  question: z
    .string()
    .min(5, { message: 'Pergunta deve ter no mínimo 5 caracteres' })
    .max(500, { message: 'Pergunta deve ter no máximo 500 caracteres' }),
  answer: z
    .string()
    .min(10, { message: 'Resposta deve ter no mínimo 10 caracteres' })
    .max(5000, { message: 'Resposta deve ter no máximo 5000 caracteres' }),
});

export type CreateFaqInput = z.infer<typeof createFaqInputSchema>;

export const createFaq = async (data: CreateFaqInput): Promise<Faq> => {
  const response = await api.post('/faqs', data);
  return response.data;
};

type UseCreateFaqOptions = {
  mutationConfig?: MutationConfig<typeof createFaq>;
};

export const useCreateFaq = ({ mutationConfig }: UseCreateFaqOptions) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getFaqsQueryOptions().queryKey,
      });

      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: (data: CreateFaqInput) => createFaq(data),
  });
};

