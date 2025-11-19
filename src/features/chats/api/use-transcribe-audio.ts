import { api } from '@/lib/api-client';
import { useMutation } from '@tanstack/react-query';

export function useTranscribeAudio() {
  return useMutation({
    mutationFn: async (audioBuffer: ArrayBuffer) => {
      const form = new FormData();
      form.append(
        'file',
        new Blob([audioBuffer], { type: 'audio/webm' }),
        'audio.mp3'
      );

      const response = await api.post<any, any>('/messages/transcribe', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      return response;
    },
  });
}
