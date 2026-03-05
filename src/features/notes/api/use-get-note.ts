import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import type { DefaultApiResponse, Note } from '@/types/api';

export const useGetNote = (noteId: string | undefined) =>
  useQuery({
    queryKey: ['student-notes', noteId],
    queryFn: async () => {
      const response = await api.get<any, DefaultApiResponse<Note>>(
        `/notes/${noteId}`,
      );

      if (!response.data) {
        throw Error('Não foi possivel buscar a anotação');
      }

      return response.data;
    },
    enabled: !!noteId,
  });
