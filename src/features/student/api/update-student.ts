import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { type Student } from '@/types/api';
import { type BrazilianStateCode } from '@/lib/states';

import { getStudentsQueryOptions } from '@/features/students/api/get-students';

export const updateStudentInputSchema = z.object({
  fullName: z
    .string()
    .min(3, { message: 'Nome completo deve ter no mínimo 3 caracteres' })
    .max(100, { message: 'Nome completo deve ter no máximo 100 caracteres' })
    .optional(),
  university: z
    .string()
    .min(2, { message: 'Universidade deve ter no mínimo 2 caracteres' })
    .max(100, { message: 'Universidade deve ter no máximo 100 caracteres' })
    .optional(),
  preferredName: z.string().min(1).max(100).optional(),
  birthDate: z.string().optional(),
  semester: z.string().optional(),
  study: z
    .object({
      difficulties: z.string().optional(),
      objective: z.string().optional(),
      routine: z.string().optional(),
    })
    .optional(),
  phone: z
    .string()
    .min(1, { message: 'Telefone deve ter no mínimo 1 caractere' })
    .max(20, { message: 'Telefone deve ter no máximo 20 caracteres' })
    .optional(),
  state: z
    .enum([
      'AC',
      'AL',
      'AP',
      'AM',
      'BA',
      'CE',
      'DF',
      'ES',
      'GO',
      'MA',
      'MT',
      'MS',
      'MG',
      'PA',
      'PB',
      'PR',
      'PE',
      'PI',
      'RJ',
      'RN',
      'RS',
      'RO',
      'RR',
      'SC',
      'SP',
      'SE',
      'TO',
    ] as [BrazilianStateCode, ...BrazilianStateCode[]])
    .optional(),
});

export type UpdateStudentInput = z.infer<typeof updateStudentInputSchema>;

export const updateStudent = async ({
  data,
}: {
  data: UpdateStudentInput;
}): Promise<Student> => {
  const response = await api.patch(`/students/profile`, data);
  return response.data;
};

type UseUpdateStudentOptions = {
  mutationConfig?: MutationConfig<typeof updateStudent>;
};

export const useUpdateStudent = ({
  mutationConfig,
}: UseUpdateStudentOptions) => {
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
    mutationFn: updateStudent,
  });
};
