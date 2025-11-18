import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Faq } from './get-faqs';

export const getFaq = async ({
  faqId,
}: {
  faqId: string;
}): Promise<Faq> => {
  const response = await api.get(`/faqs/${faqId}`);
  return response.data;
};

export const getFaqQueryOptions = (faqId: string) => {
  return queryOptions({
    queryKey: ['faqs', faqId],
    queryFn: () => getFaq({ faqId }),
    enabled: !!faqId,
  });
};

type UseFaqOptions = {
  queryConfig?: QueryConfig<typeof getFaqQueryOptions>;
  faqId: string;
};

export const useFaq = ({ queryConfig, faqId }: UseFaqOptions) => {
  return useQuery({
    ...getFaqQueryOptions(faqId),
    ...queryConfig,
  });
};

