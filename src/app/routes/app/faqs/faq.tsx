import { QueryClient } from '@tanstack/react-query';
import { Link, useParams, type LoaderFunctionArgs } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { FaqView } from '@/features/faqs/components/faq-view';
import { getFaqQueryOptions } from '@/features/faqs/api/get-faq';
import { Button } from '@/components/ui/button';
import { ArrowLeft01Icon as ChevronLeft } from 'hugeicons-react';
import { paths } from '@/config/paths';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ params }: LoaderFunctionArgs) => {
    const faqId = params.faqId;

    const faqQuery = getFaqQueryOptions(faqId || '');

    const promises = [
      queryClient.getQueryData(faqQuery.queryKey) ??
        (await queryClient.fetchQuery(faqQuery)),
    ] as const;

    const [faq] = await Promise.all(promises);

    return {
      faq,
    };
  };

const FaqRoute = () => {
  const params = useParams();
  const faqId = params.faqId || '';

  return (
    <>
      <ContentLayout title='FAQ'>
        <Button variant='secondary' size='sm' className='mb-6' asChild>
          <Link
            to={paths.app.faqs.getHref()}
            className='flex items-center gap-2'
          >
            <ChevronLeft className='h-4 w-4' />
            Voltar para lista de FAQs
          </Link>
        </Button>
        <FaqView faqId={faqId} />
      </ContentLayout>
    </>
  );
};

export default FaqRoute;
