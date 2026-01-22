import { api } from '@/lib/api-client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export type DisconnectGoogleCalendarResponse = {
  message: string;
};

export const disconnectGoogleCalendar = async (
  studentId?: string,
): Promise<DisconnectGoogleCalendarResponse> => {
  const response = await api.delete<DisconnectGoogleCalendarResponse>(
    '/schedule/disconnect-google-calendar',
    {
      params: studentId ? { studentId } : undefined,
    },
  );
  return response as unknown as DisconnectGoogleCalendarResponse;
};

type UseDisconnectGoogleCalendarOptions = {
  mutationConfig?: {
    onSuccess?: (data: DisconnectGoogleCalendarResponse) => void;
    onError?: (error: Error) => void;
  };
};

export const useDisconnectGoogleCalendar = ({
  mutationConfig,
}: UseDisconnectGoogleCalendarOptions = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (studentId?: string) => disconnectGoogleCalendar(studentId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['google-calendar-status'] });
      mutationConfig?.onSuccess?.(data);
    },
    onError: (error: Error) => {
      mutationConfig?.onError?.(error);
    },
  });
};
