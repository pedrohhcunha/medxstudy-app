import { api } from '@/lib/api-client';
import type { Note, PaginatedApiResponse } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetRootNotes = ({ page = 1, filters = '' }) =>
  useQuery({
    queryKey: ['root-notes', { page, filters }],
    queryFn: async () => {
      const response = await api.get<any, PaginatedApiResponse<Note[]>>(
        '/notes/my/root',
        {
          params: {
            page,
            limit: 100,
            ...(filters && { filters }),
          },
        },
      );

      if (!response.data) {
        throw Error('Falha ao buscar anotações raiz');
      }
      return response;
    },
  });
