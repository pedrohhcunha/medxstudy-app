import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/lib/api-client';
import { uploadApi } from '@/lib/upload';

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const submitOnboardingInputSchema = z.object({
  preferredName: z
    .string()
    .min(1, 'Como gostaria de ser chamado é obrigatório'),
  birthDate: z
    .string()
    .regex(isoDateRegex, 'Data de nascimento deve estar no formato YYYY-MM-DD'),
  objective: z.string().min(1, 'Objetivo é obrigatório'),
  difficulties: z.string().min(1, 'Dificuldades é obrigatório'),
  googleCalendarRefreshToken: z.string().optional(),
  studyMatrixFile: z.instanceof(File).optional(),
  studyMatrixFileUrl: z.string().url().optional(),
  studyMatrixFileName: z.string().optional(),
  studyMatrixFileType: z.string().optional(),
  studyMatrixFileSize: z.number().optional(),
});

export type SubmitOnboardingInput = z.infer<typeof submitOnboardingInputSchema>;

type SubmitOnboardingPayload = {
  preferredName: string;
  birthDate: string;
  objective: string;
  difficulties: string;
  googleCalendarRefreshToken?: string;
  studyMatrixFileUrl: string;
  studyMatrixFileName: string;
  studyMatrixFileType: string;
  studyMatrixFileSize: number;
};

export const submitOnboarding = async (
  data: SubmitOnboardingInput,
): Promise<{ success: boolean }> => {
  const parsed = submitOnboardingInputSchema.parse(data);

  let studyMatrixFileUrl = parsed.studyMatrixFileUrl;
  let studyMatrixFileName = parsed.studyMatrixFileName;
  let studyMatrixFileType = parsed.studyMatrixFileType;
  let studyMatrixFileSize = parsed.studyMatrixFileSize;

  if (
    !studyMatrixFileUrl ||
    !studyMatrixFileName ||
    !studyMatrixFileType ||
    !studyMatrixFileSize
  ) {
    if (!parsed.studyMatrixFile) {
      throw new Error('Arquivo da matriz curricular é obrigatório');
    }

    const fileUrl = await uploadApi.uploadFile({
      file: parsed.studyMatrixFile,
    });

    studyMatrixFileUrl = fileUrl;
    studyMatrixFileName = parsed.studyMatrixFile.name;
    studyMatrixFileType =
      parsed.studyMatrixFile.type || 'application/octet-stream';
    studyMatrixFileSize = parsed.studyMatrixFile.size;
  }

  const payload: SubmitOnboardingPayload = {
    preferredName: parsed.preferredName,
    birthDate: parsed.birthDate,
    objective: parsed.objective,
    difficulties: parsed.difficulties,
    googleCalendarRefreshToken: parsed.googleCalendarRefreshToken,
    studyMatrixFileUrl,
    studyMatrixFileName,
    studyMatrixFileType,
    studyMatrixFileSize,
  };

  return api.post('/onboarding', payload);
};

export const useSubmitOnboarding = () => {
  return useMutation({
    mutationFn: submitOnboarding,
  });
};
