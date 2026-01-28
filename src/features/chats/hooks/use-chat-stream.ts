import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { ChatMode, MessageRole, type Message } from '@/types/api';
import { toast } from '@/components/ui/sonner';
import { useUser } from '@/lib/auth';
import { paths } from '@/config/paths';
import { env } from '@/config/env';
import { tokenStorage } from '@/lib/token';
import { getChatSessionsQueryOptions } from '../api/get-chat-sessions';

type UseChatStreamProps = {
  currentSessionId?: string;
};

type SendMessageInput = {
  message: string;
  documentIds?: string[];
  noteIds?: string[];
};

enum EventType {
  SESSION = 'session',
  TEXT = 'text',
  CHAT_MODE = 'chatMode',
  DONE = 'done',
}

type StreamEvent =
  | { type: EventType.SESSION; chatSessionId: string }
  | { type: EventType.TEXT; content: string }
  | { type: EventType.CHAT_MODE; mode: ChatMode }
  | { type: EventType.DONE };

export const useChatStream = ({ currentSessionId }: UseChatStreamProps) => {
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const prevSessionIdRef = useRef<string | undefined>(currentSessionId);
  const abortControllerRef = useRef<AbortController | null>(null);

  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: user } = useUser();

  const [sessionId, setSessionId] = useState<string | undefined>(
    currentSessionId,
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [chatMode, setChatMode] = useState<ChatMode | undefined>(undefined);

  useEffect(() => {
    if (currentSessionId !== prevSessionIdRef.current) {
      if (!currentSessionId) {
        setSessionId(undefined);
        setMessages([]);
        setStreamingContent('');
      } else if (currentSessionId !== sessionId) {
        setSessionId(currentSessionId);
        setMessages([]);
        setStreamingContent('');
      }
      prevSessionIdRef.current = currentSessionId;
    }
  }, [currentSessionId, sessionId]);

  useEffect(() => {
    if (scrollViewportRef.current) {
      requestAnimationFrame(() => {
        if (scrollViewportRef.current) {
          scrollViewportRef.current.scrollTop =
            scrollViewportRef.current.scrollHeight;
        }
      });
    }
  }, [messages.length, streamingContent]);

  const handleSendMessage = useCallback(
    async ({ message, documentIds, noteIds }: SendMessageInput) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const userMessage: Message = {
        _id: `temp-user-${Date.now()}`,
        content: message,
        role: MessageRole.User,
        createdAt: new Date().toISOString(),
        documentIds,
        noteIds,
      };
      setMessages((prev) => [...prev, userMessage]);

      setIsStreaming(true);
      setStreamingContent('');

      try {
        const token = tokenStorage.getToken();
        const response = await fetch(`${env.API_URL}/messages/stream`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            prompt: message,
            sessionId: sessionId,
            mode: chatMode,
            documentIds,
            noteIds,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Falha ao enviar mensagem');
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error('Stream não disponível');
        }

        const decoder = new TextDecoder();
        let accumulatedContent = '';
        let newSessionId: string | undefined;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6)) as StreamEvent;

                if (data.type === EventType.SESSION) {
                  newSessionId = data.chatSessionId;

                  if (
                    !currentSessionId &&
                    newSessionId &&
                    user?.studentId?._id
                  ) {
                    setSessionId(newSessionId);
                    navigate(
                      paths.student.chat.getHref(
                        user.studentId._id,
                        newSessionId,
                      ),
                      { replace: true },
                    );
                  }
                } else if (data.type === EventType.TEXT) {
                  accumulatedContent += data.content;
                  setStreamingContent(accumulatedContent);
                } else if (data.type === EventType.DONE) {
                  // Adiciona a mensagem completa do assistente
                  const assistantMessage: Message = {
                    _id: `temp-assistant-${Date.now()}`,
                    content: accumulatedContent,
                    role: MessageRole.Assistant,
                    createdAt: new Date().toISOString(),
                  };
                  setMessages((prev) => [...prev, assistantMessage]);
                  setStreamingContent('');

                  // Invalida queries de sessões
                  queryClient.invalidateQueries({
                    queryKey: getChatSessionsQueryOptions().queryKey,
                  });
                } else if (data.type === EventType.CHAT_MODE) {
                  setChatMode(data.mode);
                }
              } catch (error) {
                console.error(
                  'Erro ao processar streaming de mensagem:',
                  error,
                );
              }
            }
          }
        }
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Erro no streaming:', error);
          toast.error('Erro ao processar sua mensagem');
        }
      } finally {
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [sessionId, currentSessionId, user?.studentId?._id, navigate, queryClient],
  );

  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsStreaming(false);
    }
  }, []);

  return {
    chatMode,
    messages,
    sessionId,
    isStreaming,
    streamingContent,
    scrollViewportRef,
    handleSendMessage,
    stopStreaming,
    setMessages,
    setChatMode,
  };
};
