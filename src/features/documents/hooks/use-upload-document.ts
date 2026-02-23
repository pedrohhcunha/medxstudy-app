import { documentApi } from '@/lib/document';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type UploadPayload = {
  file: File;
  title?: string;
  contentType?: string;
  topic?: string;
  tags?: string[];
};

export const useUploadDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UploadPayload) => {
      const document = await documentApi.uploadDocument(payload);
      return document;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['documents'],
      });
    },
  });
};
