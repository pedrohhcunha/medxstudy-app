import { useMutation, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';

import { getFaqsQueryOptions } from './get-faqs';

export type DeleteFaqDTO = {
  faqId: string;
};

export const deleteFaq = async ({ faqId }: DeleteFaqDTO) => {
  return api.delete(`/faqs/${faqId}`);
};

type UseDeleteFaqOptions = {
  mutationConfig?: MutationConfig<typeof deleteFaq>;
};

export const useDeleteFaq = ({
  mutationConfig,
}: UseDeleteFaqOptions = {}) => {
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
    mutationFn: deleteFaq,
  });
};

