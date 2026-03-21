import { useCompletion } from '@ai-sdk/react';
import { useCallback } from 'react';
import { env } from '@/config/env';
import { tokenStorage } from '@/lib/token';

const COMPLETION_API = `${env.API_URL}/notes/complete`;

export function useNoteCompletion() {
  const token = tokenStorage.getToken();

  const completion = useCompletion({
    api: COMPLETION_API,
    streamProtocol: 'text',
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    onError: (error) => {
      console.error('Note completion error:', error);
    },
  });

  const requestCompletion = useCallback(
    (prompt: string, cursorPosition: number) => {
      if (!prompt?.trim() || prompt.length < 10) return;
      completion.complete(prompt, {
        body: { cursorPosition },
      });
    },
    [completion.complete],
  );

  const clearCompletion = useCallback(() => {
    completion.setCompletion('');
  }, [completion.setCompletion]);

  return {
    completion: completion.completion,
    isLoading: completion.isLoading,
    error: completion.error,
    requestCompletion,
    clearCompletion,
    stopCompletion: completion.stop,
  };
}
