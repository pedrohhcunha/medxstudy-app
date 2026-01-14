import { api } from '@/lib/api-client';
import type { PaginatedApiResponse, ScheduleEvent } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetStudentEvents = ({ page = 1, filters = '', limit = 10 }) =>
  useQuery({
    queryKey: ['student-events', { page, filters, limit }],
    queryFn: async () => {
      const response = await api.get<
        any,
        PaginatedApiResponse<ScheduleEvent[]>
      >('/schedule', {
        params: {
          page,
          limit,
          ...(filters && { filters }),
        },
      });

      if (!response.data) {
        throw Error('Falha ao buscar eventos');
      }
      return response;
    },
  });
