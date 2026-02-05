import { useMutation, useQueryClient } from '@tanstack/react-query';

import { documentApi } from '@/lib/document';
import type { MutationConfig } from '@/lib/react-query';

import { getDocumentsQueryOptions } from './get-documents';

export type DeleteDocumentDTO = {
  id: string;
};

export const deleteDocument = async ({ id }: DeleteDocumentDTO) => {
  await documentApi.deleteDocument({ id });
};

type UseDeleteDocumentOptions = {
  mutationConfig?: MutationConfig<typeof deleteDocument>;
};

export const useDeleteDocument = ({
  mutationConfig,
}: UseDeleteDocumentOptions = {}) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getDocumentsQueryOptions().queryKey,
      });
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: deleteDocument,
  });
};
