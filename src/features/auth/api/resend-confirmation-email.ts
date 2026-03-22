import { useMutation } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';

export const resendConfirmationEmail = async ({
  email,
}: {
  email: string;
}): Promise<void> => {
  await api.post('/auth/resend-confirmation-email', { email });
};

type UseResendConfirmationEmailOptions = {
  mutationConfig?: MutationConfig<typeof resendConfirmationEmail>;
};

export const useResendConfirmationEmail = ({
  mutationConfig,
}: UseResendConfirmationEmailOptions = {}) => {
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (data, ...args) => {
      onSuccess?.(data, ...args);
    },
    ...restConfig,
    mutationFn: resendConfirmationEmail,
  });
};
