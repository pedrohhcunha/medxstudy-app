import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export const useDeleteNote = (noteId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await api.delete(`/notes/${noteId}`);

      return response.data;
    },
    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: ['student-notes', noteId],
      });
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
