import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

type UpdateNoteData = {
  content?: string;
  title?: string;
};

export const useUpdateNote = (noteId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ content, title }: UpdateNoteData) => {
      const response = await api.patch(`/notes/${noteId}`, {
        content,
        title,
      });

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['student-notes'],
      });
    },
  });
};
