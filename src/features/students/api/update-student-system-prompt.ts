import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { type Student } from '@/types/api';

import { getStudentsQueryOptions } from './get-students';

export const updateStudentSystemPromptInputSchema = z.object({
  systemPrompt: z.string().min(1).max(5000).optional(),
});

export type UpdateStudentSystemPromptInput = z.infer<
  typeof updateStudentSystemPromptInputSchema
>;

export const updateStudentSystemPrompt = async ({
  studentId,
  data,
}: {
  studentId: string;
  data: UpdateStudentSystemPromptInput;
}): Promise<Student> => {
  const response = await api.patch(
    `/students/${studentId}/system-prompt`,
    data,
  );
  return response.data.data;
};

type UseUpdateStudentSystemPromptOptions = {
  mutationConfig?: MutationConfig<typeof updateStudentSystemPrompt>;
};

export const useUpdateStudentSystemPrompt = ({
  mutationConfig,
}: UseUpdateStudentSystemPromptOptions) => {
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
    mutationFn: updateStudentSystemPrompt,
  });
};
