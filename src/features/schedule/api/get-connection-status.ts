import { api } from '@/lib/api-client';

export type GetConnectionStatusResponse = {
  connected: boolean;
};

export const getConnectionStatus = async (
  studentId?: string
): Promise<GetConnectionStatusResponse> => {
  const response = await api.get<GetConnectionStatusResponse>(
    '/schedule/connection-status',
    {
      params: studentId ? { studentId } : undefined,
    }
  );
  return response as unknown as GetConnectionStatusResponse;
};
