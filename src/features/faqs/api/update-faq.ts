import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import type { Faq } from './get-faqs';

import { getFaqsQueryOptions } from './get-faqs';
import { getFaqQueryOptions } from './get-faq';

export const updateFaqInputSchema = z.object({
  question: z
    .string()
    .min(5, { message: 'Pergunta deve ter no mínimo 5 caracteres' })
    .max(500, { message: 'Pergunta deve ter no máximo 500 caracteres' })
    .optional(),
  answer: z
    .string()
    .min(10, { message: 'Resposta deve ter no mínimo 10 caracteres' })
    .max(5000, { message: 'Resposta deve ter no máximo 5000 caracteres' })
    .optional(),
});

export type UpdateFaqInput = z.infer<typeof updateFaqInputSchema>;

export const updateFaq = async ({
  data,
  faqId,
}: {
  data: UpdateFaqInput;
  faqId: string;
}): Promise<Faq> => {
  const response = await api.patch(`/faqs/${faqId}`, data);
  return response.data;
};

type UseUpdateFaqOptions = {
  mutationConfig?: MutationConfig<typeof updateFaq>;
};

export const useUpdateFaq = ({ mutationConfig }: UseUpdateFaqOptions) => {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (data, ...args) => {
      queryClient.invalidateQueries({
        queryKey: getFaqsQueryOptions().queryKey,
      });
      queryClient.invalidateQueries({
        queryKey: getFaqQueryOptions(data._id).queryKey,
      });

      onSuccess?.(data, ...args);
    },
    ...restConfig,
    mutationFn: updateFaq,
  });
};

