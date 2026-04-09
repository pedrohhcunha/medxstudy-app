import { queryOptions, useQuery } from '@tanstack/react-query';

import { documentApi } from '@/lib/document';
import type { QueryConfig } from '@/lib/react-query';
import { DocumentStatus, type Document } from '@/types/api';

export type DocumentsResponse = {
  data: Document[];
  metadata: {
    page: number;
    limit: number;
    total: number;
  };
};

export const getDocuments = async ({
  page = 1,
  search,
  filters,
  limit = 10,
}: {
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
}): Promise<DocumentsResponse> => {
  const response = await documentApi.listDocuments({
    page,
    limit,
    search,
    filters,
  });
  return {
    data: response.data,
    metadata: {
      page: Number(response.metadata?.page ?? page),
      limit: Number(response.metadata?.limit ?? limit),
      total: Number(response.metadata?.total ?? 0),
    },
  };
};

export const getDocumentsQueryOptions = (options?: {
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
  enableProcessingPolling?: boolean;
}) => {
  const {
    page = 1,
    search,
    filters,
    limit = 10,
    enableProcessingPolling = false,
  } = options || {};
  return queryOptions({
    queryKey: [
      'documents',
      {
        ...(page && { page }),
        ...(search && { search }),
        ...(filters && { filters }),
        ...(limit && { limit }),
      },
    ],
    queryFn: () => getDocuments({ page, search, filters, limit }),
    refetchInterval: enableProcessingPolling
      ? (query) => {
          const documents = query.state.data?.data ?? [];
          const hasProcessing = documents.some(
            (document) => document.status === DocumentStatus.PROCESSING,
          );

          return hasProcessing ? 5000 : false;
        }
      : false,
  });
};

type UseDocumentsOptions = {
  queryConfig?: QueryConfig<typeof getDocumentsQueryOptions>;
  page?: number;
  search?: string;
  filters?: string;
  limit?: number;
  enableProcessingPolling?: boolean;
};

export const useDocuments = ({
  queryConfig,
  page = 1,
  search,
  filters,
  limit = 10,
  enableProcessingPolling = false,
}: UseDocumentsOptions = {}) => {
  return useQuery({
    ...getDocumentsQueryOptions({
      page,
      search,
      filters,
      limit,
      enableProcessingPolling,
    }),
    ...queryConfig,
  });
};
