import { useSearchParams, useNavigate, useLocation } from 'react-router';
import { File01Icon, Search01Icon } from 'hugeicons-react';

import { EmptyState } from '@/components/ui/empty-state';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatFileSize } from '@/lib/utils';

import { useDocuments } from '../api/get-documents';
import { DocumentActions } from './document-actions';
import type { BaseEntity } from '@/types/api';
import { DocumentStatus } from '@/types/api';
import {
  getDocumentSubjectsLabel,
  getDocumentTypeLabel,
} from '../lib/constants';

export const DocumentsList = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const createHref = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    return `${pathname}?${params.toString()}`;
  };

  const handleItemsPerPageChange = (newLimit: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    params.set('limit', newLimit.toString());
    navigate(`?${params.toString()}`);
  };

  const documentsQuery = useDocuments({
    page: Number(searchParams.get('page') ?? 1),
    search: searchParams.get('search') || undefined,
    filters: searchParams.get('filters') || undefined,
    limit: Number(searchParams.get('limit') ?? 10),
    enableProcessingPolling: true,
  });

  if (documentsQuery.isLoading) {
    return (
      <div className='flex items-center justify-center min-h-96'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (documentsQuery.isError) {
    return (
      <div className='flex items-center justify-center min-h-96'>
        <div className='text-center space-y-2'>
          <p className='text-lg font-semibold text-destructive'>
            Erro ao carregar documentos
          </p>
          <p className='text-sm text-muted-foreground'>
            Tente novamente mais tarde
          </p>
        </div>
      </div>
    );
  }

  const documents = documentsQuery.data?.data ?? [];
  const meta = documentsQuery.data?.metadata;
  const hasSearch = searchParams.get('search');

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={
          hasSearch ? (
            <Search01Icon className='size-12' />
          ) : (
            <File01Icon className='size-12' />
          )
        }
        title={
          hasSearch
            ? 'Nenhum documento encontrado'
            : 'Nenhum documento cadastrado'
        }
        description={
          hasSearch
            ? 'Tente ajustar os termos de busca para encontrar o que procura.'
            : 'Envie o primeiro documento para começar.'
        }
      />
    );
  }

  return (
    <div className='space-y-4'>
      <Table
        data={documents}
        columns={[
          {
            title: 'Arquivo',
            field: 'fileName',
            Cell: ({ entry: { fileName, metadata } }) => (
              <div className='flex items-center gap-3'>
                <div className='size-9 rounded-lg bg-muted flex items-center justify-center shrink-0'>
                  <File01Icon className='size-4 text-muted-foreground' />
                </div>
                <div className='flex flex-col min-w-0'>
                  <span className='text-sm font-medium truncate'>
                    {metadata?.title}
                  </span>
                  <span className='text-xs text-muted-foreground'>
                    {fileName}
                  </span>
                </div>
              </div>
            ),
          },
          {
            title: 'Assuntos',
            field: 'subjects' as unknown as keyof BaseEntity,
            Cell: ({ entry: { metadata } }) => (
              <span className='text-sm text-muted-foreground'>
                {getDocumentSubjectsLabel(
                  metadata?.subjects ??
                    (metadata?.topic ? [String(metadata.topic)] : undefined),
                )}
              </span>
            ),
          },
          {
            title: 'Tipo',
            field: 'type' as unknown as keyof BaseEntity,
            Cell: ({ entry: { metadata } }) => (
              <span className='text-sm text-muted-foreground'>
                {getDocumentTypeLabel(
                  metadata?.type ??
                    (metadata?.contentType
                      ? String(metadata.contentType)
                      : undefined),
                )}
              </span>
            ),
          },
          {
            title: 'Status',
            field: 'status' as unknown as keyof BaseEntity,
            Cell: ({ entry }) => {
              const status = entry.status;

              if (status === DocumentStatus.FAILED) {
                return (
                  <div className='flex flex-col gap-1'>
                    <Badge variant='destructive' dot>
                      Falhou
                    </Badge>
                    <span className='text-xs text-destructive'>
                      Falha na vetorizacao
                    </span>
                  </div>
                );
              }

              if (status === DocumentStatus.PROCESSING) {
                return (
                  <div className='flex flex-col gap-1'>
                    <Badge variant='warning' dot>
                      Processando
                    </Badge>
                    <span className='text-xs text-muted-foreground'>
                      Extraindo texto...
                    </span>
                  </div>
                );
              }

              return (
                <Badge variant='success' dot>
                  Pronto
                </Badge>
              );
            },
          },
          {
            title: 'Tamanho',
            field: 'fileSize',
            breakpoint: 'sm',
            Cell: ({ entry: { fileSize } }) => (
              <span className='text-sm text-muted-foreground'>
                {formatFileSize(fileSize)}
              </span>
            ),
          },
          {
            title: 'Data de upload',
            field: 'uploadDate',
            breakpoint: 'md',
            Cell: ({ entry: { uploadDate } }) => (
              <span className='text-sm text-muted-foreground'>
                {formatDate(
                  typeof uploadDate === 'string'
                    ? uploadDate
                    : (uploadDate as Date).toISOString(),
                )}
              </span>
            ),
          },
          {
            title: '',
            field: '_id',
            Cell: ({ entry }) => (
              <div className='flex gap-0 justify-end items-center'>
                <DocumentActions document={entry} />
              </div>
            ),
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
          rootUrl: pathname,
          createHref,
        }}
      />
    </div>
  );
};
