import { useQuery, queryOptions } from '@tanstack/react-query';

import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type QueryConfig } from '@/lib/react-query';

import { type ExportParams, type ExportResponse } from '@/types/export';

export const getSelectableFields = async () => {
  return api.get('/students/export/selectable-fields');
};

export const getSelectableFieldsQueryOptions = () => {
  return queryOptions({
    queryKey: ['student-export-fields'],
    queryFn: getSelectableFields,
  });
};

type UseGetStudentExportFieldsOptions = {
  queryConfig?: QueryConfig<typeof getSelectableFieldsQueryOptions>;
};

export const useGetStudentExportFields = ({
  queryConfig,
}: UseGetStudentExportFieldsOptions) => {
  return useQuery({
    ...getSelectableFieldsQueryOptions(),
    ...queryConfig,
  });
};

export const exportStudentsInputSchema = z.object({
  selectedFields: z.array(z.string()).optional(),
  format: z.enum(['csv', 'xlsx']).optional(),
  search: z.string().optional(),
  filters: z.record(z.any()).optional(),
});

export type ExportStudentsInput = z.infer<typeof exportStudentsInputSchema>;

export const exportStudents = async (
  params: ExportParams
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

  return api.get(`/students/export?${queryParams.toString()}`);
};
