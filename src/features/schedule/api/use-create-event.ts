import { toast } from '@/components/ui/sonner';
import { api } from '@/lib/api-client';
import type { DefaultApiResponse, ScheduleEvent } from '@/types/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type CreateEventData = {
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  attendees?: string[];
  location?: string;
  createMeetLink?: boolean;
};

export const useCreateEvent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateEventData) => {
      const response = await api.post<any, DefaultApiResponse<ScheduleEvent>>(
        '/schedule/events',
        data
      );

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['student-events'],
      });
      toast.success('Evento criado com sucesso');
    },
    onError: (err: any) => {
      toast.error('Falha ao criar evento', {
        description:
          err?.message || 'Ocorreu um erro ao tentar criar o evento.',
      });
    },
  });
};
