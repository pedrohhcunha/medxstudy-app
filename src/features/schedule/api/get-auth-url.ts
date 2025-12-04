import { api } from '@/lib/api-client';

export type GetAuthUrlResponse = {
  url: string;
};

export const getAuthUrl = async (
  studentId?: string
): Promise<GetAuthUrlResponse> => {
  const response = await api.get<GetAuthUrlResponse>('/schedule/auth-url', {
    params: studentId ? { studentId } : undefined,
  });
  return response as unknown as GetAuthUrlResponse;
};
