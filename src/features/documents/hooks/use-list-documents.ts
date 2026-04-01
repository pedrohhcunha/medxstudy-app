import { documentApi } from '@/lib/document';
import { useQuery } from '@tanstack/react-query';

export const useGetDocuments = ({ page = 1, filters = '', limit = 10 }) =>
  useQuery({
    queryKey: ['documents', { page, filters, limit }],
    queryFn: async () => {
      const response = await documentApi.listDocuments({
        page,
        filters,
        limit,
      });

      if (!response) {
        throw Error('Falha ao buscar documentos');
      }

      return response;
    },
  });
