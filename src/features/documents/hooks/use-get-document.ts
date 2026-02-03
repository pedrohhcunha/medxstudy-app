import { documentApi } from '@/lib/document';
import { useQuery } from '@tanstack/react-query';

export const useGetDocument = ({ id }: { id: string }) =>
  useQuery({
    queryKey: ['document', { id }],
    queryFn: async () => {
      const response = await documentApi.getDocument({
        id,
      });

      console.log('🚀 ~ useGetDocument ~ response:', response);
      if (!response) {
        throw Error('Falha ao buscar documentos');
      }

      return response;
    },
  });
