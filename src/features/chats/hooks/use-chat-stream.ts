import { useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import {
  ChatMode,
  MessageRole,
  type Document,
  type Message,
  type Note,
} from '@/types/api';
import { toast } from '@/components/ui/sonner';
import { useUser } from '@/lib/auth';
import { paths } from '@/config/paths';
import { env } from '@/config/env';
import { tokenStorage } from '@/lib/token';
import { getChatSessionsQueryOptions } from '../api/get-chat-sessions';
import { useStreamingStore } from '../stores/streaming-store';
import { useChatStore } from '../stores/chat-store';
import { useMessageStore } from '../stores/message.store';
import { useUpdateChatMode } from '../api/update-chat-mode';
import { useMessages } from '../api/get-messages';
import { useChatSession } from '../api/get-chat-session';
import { useEditMessage } from '../api/use-edit-message';
import { useRemoveMessage } from '../api/use-remove-message';

type UseChatStreamProps = {
  currentSessionId?: string;
};

type SendMessageInput = {
  message: string;
  documents?: Document[];
  notes?: Note[];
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
  | { type: EventType.DONE; assistantMessage: Message; userMessageId: string };

export const useChatStream = ({ currentSessionId }: UseChatStreamProps) => {
  // REFS
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const prevSessionIdRef = useRef<string | undefined>(currentSessionId);
  const abortControllerRef = useRef<AbortController | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // STORES
  const { setChatMode, chatMode, sessionId, setSessionId } = useChatStore();
  const { messages, setMessages, addMessage, updateMessageId } =
    useMessageStore();
  const { setStreamingContent, setIsStreaming, streamingContent } =
    useStreamingStore();

  const activeSessionId = currentSessionId || sessionId;

  // QUERIES
  const { data: user } = useUser();
  const { data: fetchedMessages } = useMessages({
    sessionId: activeSessionId,
  });
  const { mutateAsync: updateChatMode } = useUpdateChatMode();
  const { mutateAsync: removeMessage } = useRemoveMessage(activeSessionId!);
  const { mutateAsync: editMessage } = useEditMessage();

  const { data: currentChatMode } = useChatSession({
    chatSessionId: activeSessionId!,
    queryConfig: {
      enabled: !!activeSessionId,
    },
  });

  // EFFECTS
  useEffect(() => {
    if (fetchedMessages?.data?.length) {
      const sorted = [...fetchedMessages.data].sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
      setMessages(sorted);
    }
  }, [fetchedMessages?.data, messages.length, setMessages]);

  useEffect(() => {
    if (currentChatMode?.mode) {
      setChatMode(currentChatMode.mode);
    } else if (!activeSessionId) {
      setChatMode(undefined);
    }
  }, [currentChatMode?.mode, activeSessionId]);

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

  // HANDLERS
  const handleSendMessage = useCallback(
    async ({ message, documents, notes }: SendMessageInput) => {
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
        documentIds: documents,
        noteIds: notes,
      };
      addMessage(userMessage);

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
            documentIds: documents?.map((d) => d._id),
            noteIds: notes?.map((n) => n._id),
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
                  addMessage(data.assistantMessage);
                  updateMessageId(userMessage._id, data.userMessageId);
                  setStreamingContent('');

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

  const handleRegenerate = useCallback(
    async (regenerateSessionId: string, details?: string) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsStreaming(true);
      setStreamingContent('');

      try {
        const token = tokenStorage.getToken();
        const response = await fetch(
          `${env.API_URL}/messages/stream-regenerate`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ sessionId: regenerateSessionId, details }),
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error('Falha ao regenerar resposta');
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error('Stream não disponível');
        }

        const decoder = new TextDecoder();
        let accumulatedContent = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            try {
              const data = JSON.parse(line.slice(6)) as StreamEvent;

              if (data.type === EventType.TEXT) {
                accumulatedContent += data.content;
                setStreamingContent(accumulatedContent);
              } else if (data.type === EventType.DONE) {
                addMessage(data.assistantMessage);
                setStreamingContent('');
                setIsStreaming(false);

                queryClient.invalidateQueries({
                  queryKey: getChatSessionsQueryOptions().queryKey,
                });
              } else if (data.type === EventType.CHAT_MODE) {
                setChatMode(data.mode);
              }
            } catch (error) {
              console.error(
                'Erro ao processar streaming de regeneração:',
                error,
              );
            }
          }
        }
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Erro ao regenerar:', error);
          toast.error('Erro ao regenerar resposta');
        }
        setIsStreaming(false);
      } finally {
        abortControllerRef.current = null;
      }
    },
    [queryClient, setChatMode],
  );

  const handleUpdateChatMode = useCallback(
    async (mode: ChatMode) => {
      if (!activeSessionId) return setChatMode(mode);

      try {
        await updateChatMode({
          chatSessionId: activeSessionId,
          mode,
        });
        setChatMode(mode);
        toast.success('Modo de chat atualizado');
      } catch (error) {
        toast.error('Erro ao atualizar modo de chat');
        console.error('Error updating chat mode:', error);
      }
    },
    [activeSessionId],
  );

  const handleEditMessage = async (messageId: string, newContent: string) => {
    if (!activeSessionId) {
      toast.error('Sessão não encontrada');
      return;
    }
    try {
      await editMessage({
        chatSessionId: activeSessionId,
        messageId,
        content: newContent,
      });
      const editedIndex = messages.findIndex((m) => m._id === messageId);
      if (editedIndex === -1) return;
      const messagesUpToEdited = messages
        .slice(0, editedIndex + 1)
        .map((m) => (m._id === messageId ? { ...m, content: newContent } : m));
      setMessages(messagesUpToEdited);
      await handleRegenerate(activeSessionId);
    } catch {
      toast.error('Erro ao editar mensagem');
    }
  };

  const handleReloadMessage = useCallback(
    async (messageId: string, details: string) => {
      const editedIndex = messages.findIndex((m) => m._id === messageId);

      if (editedIndex === -1) return;
      await removeMessage({ messageId });

      const previousMessages = messages.slice(0, editedIndex);
      setMessages(previousMessages);
      await handleRegenerate(activeSessionId!, details);
    },
    [activeSessionId, messages.length],
  );

  return {
    messages,
    scrollViewportRef,
    handleSendMessage,
    handleEditMessage,
    handleReloadMessage,
    setChatMode: handleUpdateChatMode,
  };
};
