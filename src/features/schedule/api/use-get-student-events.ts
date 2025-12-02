import { api } from '@/lib/api-client';
import type { PaginatedApiResponse, ScheduleEvent } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetStudentEvents = ({ page = 1, filters = '' }) =>
  useQuery({
    queryKey: ['student-events', { page, filters }],
    queryFn: async () => {
      const response = await api.get<
        any,
        PaginatedApiResponse<ScheduleEvent[]>
      >('/schedule', {
        params: {
          page,
          limit: 10,
          ...(filters && { filters }),
        },
      });

      if (!response.data) {
        throw Error('Falha ao buscar eventos');
      }
      return response;
    },
  });
