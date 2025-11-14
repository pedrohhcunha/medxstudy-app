import { useSearchParams } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { formatDate } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useFaqs, type Faq } from '../api/get-faqs';

import { FaqActions } from './faq-actions';

export const FaqsList = () => {
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();
  let parsedFilters = {};
  try {
    parsedFilters = currentFilters ? JSON.parse(currentFilters) : {};
  } catch (error) {
    parsedFilters = {};
  }
  const faqsQuery = useFaqs({
    page: Number(searchParams.get('page') ?? 1),
    filters: JSON.stringify(parsedFilters),
  });

  if (faqsQuery.isLoading) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  if (faqsQuery.isError) {
    console.error(faqsQuery.error);
    return (
      <>
        <div>Houve um erro ao carregar as FAQs.</div>
      </>
    );
  }

  const faqs = faqsQuery.data?.data;
  const meta = faqsQuery.data?.metadata;

  return (
    <>
      <Table
        data={faqs || []}
        columns={[
          {
            title: 'Pergunta',
            field: 'question',
            Cell: ({ entry: { question } }) => {
              return (
                <div className='flex items-center gap-2'>
                  <span className='line-clamp-2'>{question}</span>
                </div>
              );
            },
          },
          {
            title: 'Resposta',
            field: 'answer',
            breakpoint: 'md',
            Cell: ({ entry: { answer } }) => {
              return (
                <span className='line-clamp-2 text-muted-foreground'>
                  {answer}
                </span>
              );
            },
          },
          {
            title: 'Criado em',
            field: 'createdAt',
            breakpoint: 'lg',
            Cell: ({ entry: { createdAt } }) => {
              return <span>{formatDate(createdAt)}</span>;
            },
          },
          {
            title: '',
            field: '_id',
            Cell: ({ entry: faq }) => {
              return (
                <div className='flex gap-0 justify-end items-center'>
                  <FaqActions faq={faq} />
                </div>
              );
            },
          },
        ]}
        pagination={{
          currentPage: Number(meta?.page ?? 1),
          totalPages: Math.ceil(
            Number(meta?.total ?? 0) / Number(meta?.limit ?? 10)
          ),
          rootUrl: '',
        }}
      />
    </>
  );
};

