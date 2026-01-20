import { documentApi } from '@/lib/document';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useUploadDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File) => {
      const document = await documentApi.uploadDocument({ file });
      return document;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['documents'],
      });
    },
  });
};
