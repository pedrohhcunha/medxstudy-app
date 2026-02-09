import { api } from '@/lib/api-client';
import type { Note, PaginatedApiResponse } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetStudentNotes = ({ page = 1, search = '', filters = '' }) =>
  useQuery({
    queryKey: ['student-notes', { page, search, filters }],
    queryFn: async () => {
      const response = await api.get<any, PaginatedApiResponse<Note[]>>(
        '/notes/my',
        {
          params: {
            page,
            limit: 10,
            ...(search && { search }),
            ...(filters && { filters }),
          },
        }
      );

      if (!response.data) {
        throw Error('Falha ao buscar anotações');
      }
      return response;
    },
  });
