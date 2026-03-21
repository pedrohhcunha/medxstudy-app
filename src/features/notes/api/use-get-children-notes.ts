import { api } from '@/lib/api-client';
import type { Note, DefaultApiResponse } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetChildrenNotes = (parentId: string | null) =>
  useQuery({
    queryKey: ['children-notes', parentId],
    queryFn: async () => {
      if (!parentId) return [];

      const response = await api.get<any, DefaultApiResponse<Note[]>>(
        `/notes/${parentId}/children`,
      );

      if (!response.data) {
        throw Error('Falha ao buscar resumos relacionados');
      }
      return response.data;
    },
    enabled: !!parentId,
  });
