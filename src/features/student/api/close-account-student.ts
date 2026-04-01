import { useMutation } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { type MutationConfig } from '@/lib/react-query';

export const accountClosureStudent = async () => {
  return api.post('/students/request-account-closure');
};

type UseAccountClosureStudentOptions = {
  mutationConfig?: MutationConfig<typeof accountClosureStudent>;
};

export const useAccountClosureStudent = ({
  mutationConfig,
}: UseAccountClosureStudentOptions = {}) => {
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: accountClosureStudent,
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    ...restConfig,
  });
};
