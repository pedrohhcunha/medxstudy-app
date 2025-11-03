import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import type { Note, PaginatedApiResponse } from '@/types/api';

export const useGetStudentNotes = ({ page = 1, filters = '' }) =>
  useQuery({
    queryKey: ['student-notes', { page, filters }],
    queryFn: async () => {
      const response = await api.get<any, PaginatedApiResponse<Note[]>>(
        '/notes/my',
        {
          params: {
            page,
            limit: 10,
          },
        },
      );

      if (!response.data) {
        throw Error('Falha ao buscar anotações');
      }
      return response;
    },
  });
