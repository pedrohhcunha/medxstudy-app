import { documentApi } from '@/lib/document';
import { useQuery } from '@tanstack/react-query';

export const useGetDocuments = ({ page = 1, filters = '' }) =>
  useQuery({
    queryKey: ['documents', { page, filters }],
    queryFn: async () => {
      const response = await documentApi.listDocuments({
        page,
        filters,
      });

      if (!response) {
        throw Error('Falha ao buscar documentos');
      }

      return response;
    },
  });
