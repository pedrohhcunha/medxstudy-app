import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

type UpdateNoteData = {
  content?: string;
  title?: string;
  parentId?: string;
};

export const useUpdateNote = (noteId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ content, title, parentId }: UpdateNoteData) => {
      const response = await api.patch(`/notes/${noteId}`, {
        ...(content !== undefined && { content }),
        ...(title !== undefined && { title }),
        ...(parentId !== undefined && { parentId }),
      });

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['student-notes'],
      });
      queryClient.invalidateQueries({
        queryKey: ['root-notes'],
      });
      queryClient.invalidateQueries({
        queryKey: ['children-notes'],
      });
    },
  });
};
