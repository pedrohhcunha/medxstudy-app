import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';
import { uploadApi } from '@/lib/upload';
import { type User } from '@/types/api';

export const updateProfileInputSchema = z.object({
  fullName: z
    .string()
    .min(1, { message: 'Nome completo é obrigatório' })
    .max(100, { message: 'Nome completo deve ter no máximo 100 caracteres' }),
  avatarFile: z
    .instanceof(FileList)
    .optional()
    .transform((fileList) => fileList?.[0]),
  avatarUrl: z.string().optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileInputSchema>;

export const updateProfile = async ({
  data,
}: {
  data: UpdateProfileInput;
}): Promise<User> => {
  const { avatarFile, avatarUrl, ...userData } = data;
  let newAvatarUrl = avatarUrl;

  if (avatarFile) {
    newAvatarUrl = await uploadApi.uploadFile({
      file: avatarFile,
    });
  }

  const response = await api.patch('/auth/profile', {
    ...userData,
    ...(newAvatarUrl && { avatarUrl: newAvatarUrl }),
  });
  return response.data;
};

type UseUpdateProfileOptions = {
  mutationConfig?: MutationConfig<typeof updateProfile>;
};

export const useUpdateProfile = ({
  mutationConfig,
}: UseUpdateProfileOptions) => {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (data, ...args) => {
      queryClient.invalidateQueries({
        queryKey: ['authenticated-user'],
      });

      onSuccess?.(data, ...args);
    },
    ...restConfig,
    mutationFn: updateProfile,
  });
};
