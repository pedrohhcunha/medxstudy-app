import { toast } from '@/components/ui/sonner';
import { api } from '@/lib/api-client';
import type { DefaultApiResponse, ScheduleEvent } from '@/types/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type CreateEventData = {
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  attendees?: string[];
  location?: string;
  createMeetLink?: boolean;
};

type UseCreateEventOptions = {
  mutationConfig?: {
    onSuccess?: () => void;
    onError?: (error: unknown) => void;
  };
};

export const useCreateEvent = ({
  mutationConfig,
}: UseCreateEventOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, onError } = mutationConfig || {};

  return useMutation({
    mutationFn: async (data: CreateEventData) => {
      const response = await api.post<any, DefaultApiResponse<ScheduleEvent>>(
        '/schedule/events',
        data
      );

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['student-events'],
      });
      toast.success('Evento criado com sucesso');
      onSuccess?.();
    },
    onError: (err: any) => {
      if (onError) {
        onError(err);
        // Se o erro não for de autenticação do Google Calendar, mostrar toast
        const errorMessage =
          err?.response?.data?.message ||
          (err?.response?.data as any)?.message ||
          err?.message ||
          '';
        const isGoogleCalendarAuthError =
          err?.response?.status === 401 &&
          (errorMessage.includes('Google Calendar') ||
            errorMessage.includes('não conectou') ||
            errorMessage.includes('não conectado'));

        if (!isGoogleCalendarAuthError) {
          toast.error('Falha ao criar evento', {
            description:
              errorMessage || 'Ocorreu um erro ao tentar criar o evento.',
          });
        }
      } else {
        toast.error('Falha ao criar evento', {
          description:
            err?.message || 'Ocorreu um erro ao tentar criar o evento.',
        });
      }
    },
  });
};
