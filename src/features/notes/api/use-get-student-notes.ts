import { api } from '@/lib/api-client';
import type { Note, PaginatedApiResponse } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetStudentNotes = ({
  page = 1,
  search = '',
  filters = '',
  limit = 10,
}) =>
  useQuery({
    queryKey: ['student-notes', { page, search, filters, limit }],
    queryFn: async () => {
      const response = await api.get<any, PaginatedApiResponse<Note[]>>(
        '/notes/my',
        {
          params: {
            page,
            limit,
            ...(search && { search }),
            ...(filters && { filters }),
          },
        },
      );

      if (!response.data) {
        throw Error('Falha ao buscar resumos');
      }
      return response;
    },
  });
