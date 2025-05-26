import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { Role, type User } from '@/types/api';

import { getUsersQueryOptions } from './get-users';

export const updateUserInputSchema = z.object({
  fullName: z.string().min(1, { message: 'Nome completo é obrigatório' }),
  email: z.string().min(1, { message: 'Email é obrigatório' }).email({
    message: 'Email inválido',
  }),
  role: z.nativeEnum(Role, {
    message: 'Cargo é obrigatório',
  }),
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

export const updateUser = async ({
  data,
  userId,
}: {
  data: UpdateUserInput;
  userId: number;
}): Promise<User> => {
  return api.patch(`/users/${userId}`, data);
};

type UseUpdateUserOptions = {
  mutationConfig?: MutationConfig<typeof updateUser>;
};

export const useUpdateUser = ({ mutationConfig }: UseUpdateUserOptions) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (data, ...args) => {
      queryClient.invalidateQueries({
        queryKey: getUsersQueryOptions().queryKey,
      });
      onSuccess?.(data, ...args);
    },
    ...restConfig,
    mutationFn: updateUser,
  });
};
