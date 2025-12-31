import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Student } from '@/types/api';

export const getStudent = ({
  studentId,
}: {
  studentId: string;
}): Promise<Student> => {
  return api.get(`/students/${studentId}`);
};

export const getStudentQueryOptions = ({
  studentId,
}: {
  studentId: string;
}) => {
  return queryOptions({
    queryKey: ['students', studentId],
    queryFn: () => getStudent({ studentId }),
  });
};

type UseGetStudentOptions = {
  studentId: string;
  queryConfig?: QueryConfig<typeof getStudentQueryOptions>;
};

export const useGetStudent = ({
  studentId,
  queryConfig,
}: UseGetStudentOptions) => {
  return useQuery({
    ...getStudentQueryOptions({ studentId }),
    ...queryConfig,
  });
};
