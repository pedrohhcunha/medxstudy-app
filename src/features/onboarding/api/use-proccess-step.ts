import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { api } from '@/lib/api-client';

export enum OnboardStep {
  PersonalInfo = 'personal-info',
  AcademicInfo = 'academic-info',
  GoogleCalendar = 'google-calendar',
  StudyMatrix = 'study-matrix',
  Context = 'context',
  Finalize = 'finalize',
}

export const processMessageInputSchema = z.object({
  message: z.string().min(1).max(1000),
  step: z.nativeEnum(OnboardStep),
});

export type ProcessMessageInput = z.infer<typeof processMessageInputSchema>;

export const processMessage = async (
  data: ProcessMessageInput,
): Promise<{ message?: string; payload?: Record<string, any> }> => {
  const response = await api.post(`/onboarding/process-message`, data);
  return response as any;
};

export const useProcessMessage = () => {
  return useMutation({
    mutationFn: processMessage,
  });
};
