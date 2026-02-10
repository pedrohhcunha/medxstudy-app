import { api } from '@/lib/api-client';
import type { Note, PaginatedApiResponse } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetRootNotes = ({ page = 1, search = '', filters = '' }) =>
  useQuery({
    queryKey: ['root-notes', { page, search, filters }],
    queryFn: async () => {
      const response = await api.get<any, PaginatedApiResponse<Note[]>>(
        '/notes/my/root',
        {
          params: {
            page,
            limit: 100,
            ...(search && { search }),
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
