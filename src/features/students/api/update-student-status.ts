import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { type Student } from '@/types/api';

import { getStudentsQueryOptions } from './get-students';

export const updateStudentStatusInputSchema = z.object({
  status: z.enum(['ONBOARDING', 'ACTIVE', 'INACTIVE'], {
    required_error: 'Status é obrigatório',
  }),
});

export type UpdateStudentStatusInput = z.infer<
  typeof updateStudentStatusInputSchema
>;

export const updateStudentStatus = async ({
  data,
  studentId,
}: {
  data: UpdateStudentStatusInput;
  studentId: number;
}): Promise<Student> => {
  const response = await api.patch(`/students/${studentId}/status`, data);
  return response.data;
};

type UseUpdateStudentStatusOptions = {
  mutationConfig?: MutationConfig<typeof updateStudentStatus>;
};

export const useUpdateStudentStatus = ({
  mutationConfig,
}: UseUpdateStudentStatusOptions) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getStudentsQueryOptions().queryKey,
      });

      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: updateStudentStatus,
  });
};
