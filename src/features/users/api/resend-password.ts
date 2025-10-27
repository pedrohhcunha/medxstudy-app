import { useMutation } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';

export const resendPassword = async ({
  userId,
}: {
  userId: number;
}): Promise<void> => {
  await api.post(`/users/${userId}/resend-password`);
};

type UseResendPasswordOptions = {
  mutationConfig?: MutationConfig<typeof resendPassword>;
};

export const useResendPassword = ({
  mutationConfig,
}: UseResendPasswordOptions) => {
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (data, ...args) => {
      onSuccess?.(data, ...args);
    },
    ...restConfig,
    mutationFn: resendPassword,
  });
};
