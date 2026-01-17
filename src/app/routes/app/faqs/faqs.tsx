import { QueryClient } from '@tanstack/react-query';
import { Search01Icon, CancelCircleIcon } from 'hugeicons-react';

import { ContentLayout } from '@/components/layouts';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  CreateFaq,
  FaqsList,
  getFaqsQueryOptions,
  FaqFilters,
  ExportFaqs,
} from '@/features/faqs';
import { useFaqSearch } from '@/features/faqs/hooks/use-faq-search';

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
  const { search, setSearch } = useFaqSearch();

  const handleClearSearch = () => {
    setSearch('');
  };

  return (
    <ContentLayout
      title='Gerenciamento de Perguntas Frequentes'
      rightContent={
        <div className='flex items-center gap-2'>
          <div className='relative'>
            <Search01Icon className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
            <Input
              type='text'
              placeholder='Buscar perguntas ou respostas...'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className='pl-9 pr-9 w-80'
            />
            {search && (
              <Button
                variant='ghost'
                size='icon-xs'
                onClick={handleClearSearch}
                className='absolute right-1 top-1/2 -translate-y-1/2'
              >
                <CancelCircleIcon className='size-4' />
              </Button>
            )}
          </div>
          <FaqFilters />
          <ExportFaqs />
          <CreateFaq />
        </div>
      }
    >
      <div className='p-4'>
        <FaqsList />
      </div>
    </ContentLayout>
  );
};

export default FaqsRoute;
