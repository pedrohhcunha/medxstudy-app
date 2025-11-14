import { QueryClient } from '@tanstack/react-query';

import { ContentLayout } from '@/components/layouts';
import { CreateFaq, FaqsList, getFaqsQueryOptions } from '@/features/faqs';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ request }: { request: Request }) => {
    try {
      const url = new URL(request.url);
      const page = Number(url.searchParams.get('page')) || 1;

      const query = getFaqsQueryOptions({ page });

      const data =
        queryClient.getQueryData(query.queryKey) ??
        (await queryClient.fetchQuery(query));

      if (!data) {
        throw new Error('Failed to fetch FAQs data');
      }

      return data;
    } catch (error) {
      console.error('Error in FAQs loader:', error);
      throw error;
    }
  };

const FaqsRoute = () => {
  return (
    <ContentLayout
      title='Perguntas Frequentes'
      rightContent={
        <>
          <CreateFaq />
        </>
      }
    >
      <FaqsList />
    </ContentLayout>
  );
};

export default FaqsRoute;
