import { useSearchParams } from 'react-router';
import { useNavigate } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { EmptyState } from '@/components/ui/empty-state';
import { formatDate } from '@/lib/utils';
import { useFilterParams } from '@/hooks/use-filter-params';

import { useFaqs } from '../api/get-faqs';
import { FaqActions } from './faq-actions';
import { InformationCircleIcon, Search01Icon } from 'hugeicons-react';

export const FaqsList = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentFilters } = useFilterParams();

  let parsedFilters = {};
  try {
    parsedFilters = currentFilters ? JSON.parse(currentFilters) : {};
  } catch (error) {
    parsedFilters = {};
  }

  const handleItemsPerPageChange = (newLimit: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    params.set('limit', newLimit.toString());
    navigate(`?${params.toString()}`);
  };

  const faqsQuery = useFaqs({
    page: Number(searchParams.get('page') ?? 1),
    limit: Number(searchParams.get('limit') ?? 10),
    search: searchParams.get('search') || undefined,
    filters: JSON.stringify(parsedFilters),
  });

  if (faqsQuery.isLoading) {
    return (
      <div className='flex items-center justify-center min-h-96'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (faqsQuery.isError) {
    console.error(faqsQuery.error);
    return (
      <div className='flex items-center justify-center min-h-96'>
        <div className='text-center space-y-2'>
          <p className='text-lg font-semibold text-destructive'>
            Erro ao carregar FAQs
          </p>
          <p className='text-sm text-muted-foreground'>
            Tente novamente mais tarde
          </p>
        </div>
      </div>
    );
  }

  const faqs = faqsQuery.data?.data;
  const meta = faqsQuery.data?.metadata;
  const hasSearch = searchParams.get('search');

  // Empty state when no FAQs found
  if (faqs && faqs.length === 0) {
    return (
      <EmptyState
        icon={
          hasSearch ? (
            <Search01Icon className='size-12' />
          ) : (
            <InformationCircleIcon className='size-12' />
          )
        }
        title={hasSearch ? 'Nenhuma FAQ encontrada' : 'Nenhuma FAQ cadastrada'}
        description={
          hasSearch
            ? 'Tente ajustar os termos de busca para encontrar o que procura.'
            : 'Ainda não há perguntas frequentes cadastradas. Crie a primeira FAQ para começar.'
        }
      />
    );
  }

  return (
    <div className='space-y-4'>
      <Table
        data={faqs || []}
        columns={[
          {
            title: 'Pergunta',
            field: 'question',
            Cell: ({ entry: { question } }) => {
              return (
                <div className='flex items-center gap-2'>
                  <span className='text-sm font-medium line-clamp-2'>
                    {question}
                  </span>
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
                <span className='text-sm text-muted-foreground line-clamp-2'>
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
              return (
                <span className='text-sm text-muted-foreground'>
                  {formatDate(createdAt)}
                </span>
              );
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
            Number(meta?.total ?? 0) / Number(meta?.limit ?? 10),
          ),
          totalItems: Number(meta?.total ?? 0),
          itemsPerPage: Number(meta?.limit ?? 10),
          onItemsPerPageChange: handleItemsPerPageChange,
          rootUrl: '',
        }}
      />
    </div>
  );
};
