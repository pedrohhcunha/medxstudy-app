import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { uploadApi } from '@/lib/upload';
import { Role, type User } from '@/types/api';

import { getUsersQueryOptions } from './get-users';

export const createUserInputSchema = z.object({
  fullName: z
    .string()
    .min(1, { message: 'Nome completo é obrigatório' })
    .max(100, { message: 'Nome completo deve ter no máximo 100 caracteres' }),
  email: z.string().min(1, { message: 'Email é obrigatório' }).email({
    message: 'Email inválido',
  }),
  role: z.nativeEnum(Role, {
    message: 'Cargo é obrigatório',
  }),
  avatarFile: z
    .instanceof(FileList)
    .optional()
    .transform((fileList) => fileList?.[0]),
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const createUser = async (data: CreateUserInput): Promise<User> => {
  const { avatarFile, ...userData } = data;
  let avatarUrl: string | undefined;

  if (avatarFile) {
    avatarUrl = await uploadApi.uploadFile({
      file: avatarFile,
    });
  }

  const response = await api.post('/users', {
    ...userData,
    ...(avatarUrl && { avatarUrl }),
  });
  return response.data;
};

type UseCreateUserOptions = {
  mutationConfig?: MutationConfig<typeof createUser>;
};

export const useCreateUser = ({ mutationConfig }: UseCreateUserOptions) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getUsersQueryOptions().queryKey,
      });

      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: (data: CreateUserInput) => createUser(data),
  });
};
