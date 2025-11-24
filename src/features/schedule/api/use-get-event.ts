import { api } from '@/lib/api-client';
import type { DefaultApiResponse, ScheduleEvent } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetEvent = (eventId: number) =>
  useQuery({
    queryKey: ['event', eventId],
    queryFn: async () => {
      const response = await api.get<any, DefaultApiResponse<ScheduleEvent>>(
        `/schedule/${eventId}`
      );

      if (!response.data) {
        throw Error('Falha ao buscar evento');
      }
      return response.data;
    },
    enabled: !!eventId,
  });
