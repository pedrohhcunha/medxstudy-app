import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { api } from '@/lib/api-client';

export const uploadStudyMatrixInputSchema = z.object({
  file: z.instanceof(File),
});

export type UploadStudyMatrixInput = z.infer<
  typeof uploadStudyMatrixInputSchema
>;

export const uploadStudyMatrix = async (
  data: UploadStudyMatrixInput,
): Promise<{ message?: string; payload?: Record<string, any> }> => {
  const form = new FormData();
  form.append('file', data.file);
  const response = await api.post(`/onboarding/upload-study-matrix`, form);
  return response as any;
};

export const useUploadStudyMatrix = () => {
  return useMutation({
    mutationFn: uploadStudyMatrix,
  });
};
