import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';

export type MotivationalQuoteResponse = {
  message: string;
  data: {
    quote: string;
  };
};

export const getMotivationalQuote =
  async (): Promise<MotivationalQuoteResponse> => {
    const response = await api.get<any, MotivationalQuoteResponse>(
      '/motivational-quote'
    );
    return response;
  };

export const getMotivationalQuoteQueryOptions = () => {
  return queryOptions({
    queryKey: ['motivational-quote'],
    queryFn: () => getMotivationalQuote(),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    gcTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};

type UseMotivationalQuoteOptions = {
  queryConfig?: QueryConfig<typeof getMotivationalQuoteQueryOptions>;
  enabled?: boolean;
};

export const useMotivationalQuote = ({
  queryConfig,
  enabled = true,
}: UseMotivationalQuoteOptions = {}) => {
  return useQuery({
    ...getMotivationalQuoteQueryOptions(),
    ...queryConfig,
    enabled,
  });
};
