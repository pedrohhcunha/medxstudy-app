import { api } from '@/lib/api-client';
import type { PaginatedApiResponse, ScheduleEvent } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetStudentEvents = ({
  page = 1,
  filters = '',
  limit = 10,
  yearMonth = '',
}: {
  page?: number;
  filters?: string;
  limit?: number;
  yearMonth?: string;
}) =>
  useQuery({
    queryKey: ['student-events', { page, filters, limit, yearMonth }],
    queryFn: async () => {
      const response = await api.get<
        any,
        PaginatedApiResponse<ScheduleEvent[]>
      >('/schedule', {
        params: {
          page,
          limit,
          ...(filters && { filters }),
          ...(yearMonth && { yearMonth }),
        },
      });

      if (!response.data) {
        throw Error('Falha ao buscar eventos');
      }
      return response;
    },
  });
