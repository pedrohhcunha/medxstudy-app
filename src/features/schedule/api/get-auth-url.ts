import { api } from '@/lib/api-client';

export type GetAuthUrlResponse = {
  url: string;
};

export const getAuthUrl = async (
  studentId?: string,
  returnTo?: string,
): Promise<GetAuthUrlResponse> => {
  const response = await api.get<GetAuthUrlResponse>('/schedule/auth-url', {
    params: {
      ...(studentId ? { studentId } : {}),
      ...(returnTo ? { returnTo } : {}),
    },
  });
  return response as unknown as GetAuthUrlResponse;
};
