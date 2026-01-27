import { api } from '@/lib/api-client';
import type { Memory, PaginatedApiResponse } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetMemories = ({
  page = 1,
  limit = 10,
}: {
  page?: number;
  limit?: number;
} = {}) => {
  return useQuery({
    queryKey: ['memories', { page, limit }],
    queryFn: async () => {
      const response = await api.get<any, PaginatedApiResponse<Memory[]>>(
        '/memory',
        {
          params: {
            page,
            limit,
          },
        },
      );

      if (!response.data) {
        throw Error('Falha ao buscar memórias');
      }
      return response;
    },
  });
};
