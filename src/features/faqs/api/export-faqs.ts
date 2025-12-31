import { useQuery, queryOptions } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { type QueryConfig } from '@/lib/react-query';
import { type ExportParams, type ExportResponse } from '@/types/export';

export const getSelectableFields = async () => {
  return api.get('/admin/faqs/export/selectable-fields');
};

export const getSelectableFieldsQueryOptions = () => {
  return queryOptions({
    queryKey: ['faq-export-fields'],
    queryFn: getSelectableFields,
  });
};

type UseGetFaqExportFieldsOptions = {
  queryConfig?: QueryConfig<typeof getSelectableFieldsQueryOptions>;
};

export const useGetFaqExportFields = ({
  queryConfig,
}: UseGetFaqExportFieldsOptions = {}) => {
  return useQuery({
    ...getSelectableFieldsQueryOptions(),
    ...queryConfig,
  });
};

export const exportFaqs = async (
  params: ExportParams,
): Promise<ExportResponse> => {
  const queryParams = new URLSearchParams();

  if (params.selectedFields) {
    queryParams.append('selectedFields', params.selectedFields.join(','));
  }
  if (params.format) {
    queryParams.append('format', params.format);
  }
  if (params.search) {
    queryParams.append('search', params.search);
  }
  if (params.filters) {
    queryParams.append('filters', JSON.stringify(params.filters));
  }

  return api.get(`/admin/faqs/export?${queryParams.toString()}`);
};
