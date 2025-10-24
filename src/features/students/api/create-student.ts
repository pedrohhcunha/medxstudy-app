import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { type Student } from '@/types/api';

import { getStudentsQueryOptions } from './get-students';

export const createStudentInputSchema = z.object({
  fullName: z
    .string()
    .min(1, { message: 'Nome completo é obrigatório' })
    .min(3, { message: 'Nome completo deve ter no mínimo 3 caracteres' })
    .max(100, { message: 'Nome completo deve ter no máximo 100 caracteres' }),
  email: z.string().min(1, { message: 'Email é obrigatório' }).email({
    message: 'Email inválido',
  }),
  password: z
    .string()
    .min(8, { message: 'Senha deve ter no mínimo 8 caracteres' })
    .max(50, { message: 'Senha deve ter no máximo 50 caracteres' })
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, {
      message:
        'A senha deve conter pelo menos uma letra maiúscula, uma minúscula e um número',
    }),
  course: z
    .string()
    .min(1, { message: 'Curso é obrigatório' })
    .min(2, { message: 'Curso deve ter no mínimo 2 caracteres' })
    .max(100, { message: 'Curso deve ter no máximo 100 caracteres' }),
  semester: z
    .string()
    .min(1, { message: 'Semestre é obrigatório' })
    .min(1, { message: 'Semestre deve ter no mínimo 1 caractere' })
    .max(20, { message: 'Semestre deve ter no máximo 20 caracteres' }),
  state: z.enum(
    [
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
    ],
    {
      required_error: 'Estado é obrigatório',
    }
  ),
});

export type CreateStudentInput = z.infer<typeof createStudentInputSchema>;

export const createStudent = async (
  data: CreateStudentInput
): Promise<Student> => {
  const response = await api.post('/students', data);
  return response.data;
};

type UseCreateStudentOptions = {
  mutationConfig?: MutationConfig<typeof createStudent>;
};

export const useCreateStudent = ({
  mutationConfig,
}: UseCreateStudentOptions) => {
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
    mutationFn: (data: CreateStudentInput) => createStudent(data),
  });
};
