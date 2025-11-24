import { api } from '@/lib/api-client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type UpdateEventData = {
  title?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  attendees?: string[];
  location?: string;
  createMeetLink?: boolean;
};

export const useUpdateEvent = (eventId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateEventData) => {
      const response = await api.patch(`/schedule/events/${eventId}`, data);

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['student-events'],
      });
    },
  });
};
