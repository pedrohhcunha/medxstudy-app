import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import type { MutationConfig } from '@/lib/react-query';

export const createWaitlistInputSchema = z.object({
  fullName: z
    .string()
    .min(3, 'O nome deve ter pelo menos 3 caracteres')
    .max(200, 'O nome deve ter no máximo 200 caracteres'),
  email: z.string().email('E-mail inválido'),
  whatsapp: z
    .string()
    .min(10, 'WhatsApp inválido')
    .max(20, 'WhatsApp inválido'),
  university: z
    .string()
    .min(2, 'A universidade deve ter pelo menos 2 caracteres')
    .max(200, 'A universidade deve ter no máximo 200 caracteres'),
  currentPeriod: z.string().min(1, 'Selecione o período atual'),
  biggestChallenge: z
    .string()
    .max(1000, 'O texto deve ter no máximo 1000 caracteres')
    .optional(),
  interestedInBetaTesting: z.boolean().optional(),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'Você deve aceitar os termos de uso e política de privacidade',
  }),
});

export type CreateWaitlistInput = z.infer<typeof createWaitlistInputSchema>;

export type CreateWaitlistOutput = {
  message: string;
  data: {
    id: string;
    email: string;
  };
};

export const createWaitlist = async (
  data: CreateWaitlistInput,
): Promise<CreateWaitlistOutput> => {
  const response = await api.post<CreateWaitlistInput, CreateWaitlistOutput>(
    '/waitlist',
    data,
  );
  return response;
};

type UseCreateWaitlistOptions = {
  mutationConfig?: MutationConfig<typeof createWaitlist>;
};

export const useCreateWaitlist = ({
  mutationConfig,
}: UseCreateWaitlistOptions = {}) => {
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: (data: CreateWaitlistInput) => createWaitlist(data),
  });
};
