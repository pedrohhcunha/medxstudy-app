import { api } from '@/lib/api-client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteEvent = (eventId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await api.delete(`/schedule/events/${eventId}`);

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['student-events'],
      });
    },
  });
};
