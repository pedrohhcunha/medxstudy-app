import {
  useCallback,
  useRef,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router';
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
import { useDNXChatStore } from '../stores/dnx-chat-store';
import { useDNXMessageStore } from '../stores/dnx-message-store';
import { useDNXStreamingStore } from '../stores/dnx-streaming-store';
import {
  getChatSessionsQueryOptions as getMessagesQueryOptions,
  useMessages,
} from '../api/get-messages';
import { useChatSession } from '../api/get-chat-session';
import { useEditMessage } from '../api/use-edit-message';
import { useRemoveMessage } from '../api/use-remove-message';

type UseChatStreamProps = {
  currentSessionId?: string;
  currentMode?: ChatMode;
  shouldNavigate?: boolean;
  context?: 'main' | 'dnx';
  syncWithRouteSession?: boolean;
};

type SendMessageInput = {
  message: string;
  documents?: Document[];
  notes?: Note[];
};

type SendMessageResult = 'completed' | 'aborted' | 'error';

enum EventType {
  SESSION = 'session',
  TEXT = 'text',
  DONE = 'done',
  PAGE_REDIRECT = 'page_redirect',
  RESOURCE_INVALIDATED = 'resource-invalidated',
}

export type PageRedirectPayload = { path: string; label: string };

const TEMP_USER_ID_PREFIX = 'temp-user-';

const AUTO_SCROLL_THRESHOLD_PX = 96;
const TOOL_REDIRECT_PATTERN = /Tool\s+suggestPageRedirect:\s*(\{[\s\S]*?\})/;
const TOOL_RESULTS_PREFIX_PATTERN =
  /RESULTADOS DE FERRAMENTAS NESTA MENSAGEM:\s*/g;

type StreamEvent =
  | { type: EventType.SESSION; chatSessionId: string }
  | { type: EventType.TEXT; content: string }
  | { type: EventType.RESOURCE_INVALIDATED; resource: string }
  | {
      type: EventType.DONE;
      assistantMessage: Message;
      userMessageId: string;
      pageRedirect?: PageRedirectPayload;
      suggestedActions?: PageRedirectPayload[];
      suggestedReplies?: string[];
      invalidatedResources?: string[];
    };

const extractRedirectFromContent = (content: string) => {
  const redirectMatch = content.match(TOOL_REDIRECT_PATTERN);

  if (!redirectMatch) {
    return {
      cleanContent: content,
      redirect: undefined as PageRedirectPayload | undefined,
    };
  }

  let redirect: PageRedirectPayload | undefined;

  try {
    const parsed = JSON.parse(redirectMatch[1]) as Record<string, unknown>;
    if (typeof parsed.path === 'string' && typeof parsed.label === 'string') {
      redirect = { path: parsed.path, label: parsed.label };
    }
  } catch {
    redirect = undefined;
  }

  const cleanContent = content
    .replace(redirectMatch[0], '')
    .replace(TOOL_RESULTS_PREFIX_PATTERN, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return { cleanContent, redirect };
};

const sanitizeAssistantMessage = (
  message: Message,
  eventRedirect?: PageRedirectPayload,
  suggestedActions?: PageRedirectPayload[],
  suggestedReplies?: string[],
) => {
  if (message.role !== MessageRole.Assistant) {
    return message;
  }

  const { cleanContent, redirect } = extractRedirectFromContent(
    message.content,
  );

  const pageRedirect = eventRedirect ?? message.pageRedirect ?? redirect;
  const actions = suggestedActions ?? message.suggestedActions;
  const replies = suggestedReplies ?? message.suggestedReplies;

  return {
    ...message,
    content: cleanContent,
    pageRedirect,
    suggestedActions: actions,
    suggestedReplies: replies,
  };
};

export const useChatStream = ({
  currentSessionId,
  currentMode,
  shouldNavigate = true,
  context = 'main',
  syncWithRouteSession = true,
}: UseChatStreamProps = {}) => {
  // REFS
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);
  const pendingInitialScrollSessionRef = useRef<string | undefined>(undefined);
  const abortControllerRef = useRef<AbortController | null>(null);
  const routeSessionRef = useRef<string | undefined>(undefined);
  const [hasResponseError, setHasResponseError] = useState(false);
  const isMutatingHistoryRef = useRef(false);
  const isCreatingSessionRef = useRef(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const isNearBottom = useCallback((element: HTMLDivElement) => {
    const distanceFromBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight;

    return distanceFromBottom <= AUTO_SCROLL_THRESHOLD_PX;
  }, []);

  const scrollToBottom = useCallback(() => {
    const viewport = scrollViewportRef.current;

    if (!viewport) return;

    viewport.scrollTop = viewport.scrollHeight;
  }, []);

  const scheduleScrollToBottom = useCallback(
    (mode: 'force' | 'auto' = 'auto') => {
      let attempts = 0;

      const runScroll = () => {
        const viewport = scrollViewportRef.current;

        if (!viewport) {
          if (attempts < 4) {
            attempts += 1;
            requestAnimationFrame(runScroll);
          }

          return;
        }

        if (mode === 'force' || shouldAutoScrollRef.current) {
          scrollToBottom();
          requestAnimationFrame(() => {
            if (mode === 'force' || shouldAutoScrollRef.current) {
              scrollToBottom();
            }
          });
        }
      };

      requestAnimationFrame(runScroll);
    },
    [scrollToBottom],
  );

  const mainChatStore = useChatStore();
  const dnxChatStore = useDNXChatStore();
  const { chatMode, sessionId, setSessionId, setChatMode } =
    context === 'dnx' ? dnxChatStore : mainChatStore;

  const mainMessageStore = useMessageStore();
  const dnxMessageStore = useDNXMessageStore();
  const { messages, setMessages, addMessage, updateMessageId } =
    context === 'dnx' ? dnxMessageStore : mainMessageStore;

  const mainStreamingStore = useStreamingStore();
  const dnxStreamingStore = useDNXStreamingStore();
  const { setStreamingContent, setIsStreaming, streamingContent, isStreaming } =
    context === 'dnx' ? dnxStreamingStore : mainStreamingStore;
  const activeSessionId = syncWithRouteSession ? currentSessionId : sessionId;
  const [isSessionLoading, setIsSessionLoading] = useState(
    Boolean(currentSessionId),
  );

  useEffect(() => {
    shouldAutoScrollRef.current = true;
    pendingInitialScrollSessionRef.current = activeSessionId;

    if (!activeSessionId) {
      pendingInitialScrollSessionRef.current = undefined;
    }
  }, [activeSessionId]);

  // QUERIES
  const { data: user } = useUser();
  const {
    data: fetchedMessages,
    isLoading,
    isFetching,
    isFetched,
  } = useMessages({
    sessionId: activeSessionId,
  });

  const { data: sessionDetails } = useChatSession({
    chatSessionId: activeSessionId ?? '',
    queryConfig: {
      enabled: !!activeSessionId,
    },
  });

  const { mutateAsync: removeMessage } = useRemoveMessage(activeSessionId!);
  const { mutateAsync: editMessage } = useEditMessage();

  const syncMessagesFromServer = useCallback(
    async (targetSessionId?: string) => {
      if (!targetSessionId) return;

      await queryClient.invalidateQueries({
        queryKey: getMessagesQueryOptions({
          sessionId: targetSessionId,
        }).queryKey,
      });

      await queryClient.fetchQuery(
        getMessagesQueryOptions({
          sessionId: targetSessionId,
        }),
      );
    },
    [queryClient],
  );

  const refetchSchedule = useCallback(async () => {
    await queryClient.invalidateQueries({
      predicate: (query) => {
        const [rootKey] = query.queryKey;

        return (
          rootKey === 'student-events' ||
          rootKey === 'event' ||
          rootKey === 'google-calendar-status' ||
          rootKey === 'schedule'
        );
      },
    });
  }, [queryClient]);

  // EFFECTS
  useEffect(() => {
    if (syncWithRouteSession && !currentSessionId) {
      if (!isCreatingSessionRef.current) {
        setMessages([]);
      }
      setIsSessionLoading(false);
      return;
    }

    if (!activeSessionId) {
      setMessages([]);
      setIsSessionLoading(false);
      return;
    }

    if (fetchedMessages) {
      const sorted = [...fetchedMessages.data].sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );

      const sanitizedMessages = sorted.map((message) =>
        sanitizeAssistantMessage(message),
      );

      const localMessagesById = new Map(
        messages.map((message) => [message._id, message]),
      );

      const mergedMessages = sanitizedMessages.map((message) => {
        const localMessage = localMessagesById.get(message._id);

        if (
          !localMessage ||
          message.role !== MessageRole.Assistant ||
          localMessage.role !== MessageRole.Assistant
        ) {
          return message;
        }

        return {
          ...message,
          pageRedirect: message.pageRedirect ?? localMessage.pageRedirect,
          suggestedActions:
            (message.suggestedActions?.length
              ? message.suggestedActions
              : null) ?? localMessage.suggestedActions,
          suggestedReplies:
            (message.suggestedReplies?.length
              ? message.suggestedReplies
              : null) ?? localMessage.suggestedReplies,
        };
      });

      if (messages.length > sanitizedMessages.length) {
        setIsSessionLoading(false);
        return;
      }

      if (
        isMutatingHistoryRef.current &&
        sanitizedMessages.length > messages.length
      ) {
        setIsSessionLoading(false);
        return;
      }

      setMessages(mergedMessages);
      setIsSessionLoading(false);

      if (pendingInitialScrollSessionRef.current === activeSessionId) {
        pendingInitialScrollSessionRef.current = undefined;
        scheduleScrollToBottom('force');
      }

      return;
    }

    if (!isLoading && !isFetching && isFetched) {
      setMessages([]);
      setIsSessionLoading(false);
      pendingInitialScrollSessionRef.current = undefined;
    }
  }, [
    activeSessionId,
    currentSessionId,
    fetchedMessages,
    isFetched,
    isFetching,
    isLoading,
    messages.length,
    scheduleScrollToBottom,
    setMessages,
    syncWithRouteSession,
  ]);

  useEffect(() => {
    setChatMode(currentMode);
  }, [currentMode, setChatMode]);

  useLayoutEffect(() => {
    if (!syncWithRouteSession) return;

    shouldAutoScrollRef.current = true;

    if (!currentSessionId) {
      if (!isCreatingSessionRef.current) {
        routeSessionRef.current = undefined;
        setSessionId(undefined);
        setMessages([]);
        setIsSessionLoading(false);
        setIsStreaming(false);
        setStreamingContent('');
        setHasResponseError(false);
      }
    } else {
      const isSessionChanged = routeSessionRef.current !== currentSessionId;
      routeSessionRef.current = currentSessionId;

      setSessionId(currentSessionId);

      if (isSessionChanged) {
        abortControllerRef.current?.abort();
        abortControllerRef.current = null;
        setMessages([]);
        setHasResponseError(false);
        setIsSessionLoading(true);
      }

      setIsStreaming(false);
      setStreamingContent('');
    }
  }, [
    currentSessionId,
    setIsStreaming,
    setMessages,
    setSessionId,
    setStreamingContent,
    syncWithRouteSession,
  ]);

  useEffect(() => {
    const viewport = scrollViewportRef.current;

    if (!viewport) return;

    const handleScroll = () => {
      shouldAutoScrollRef.current = isNearBottom(viewport);
    };

    handleScroll();
    viewport.addEventListener('scroll', handleScroll);

    return () => viewport.removeEventListener('scroll', handleScroll);
  }, [activeSessionId, isNearBottom]);

  useEffect(() => {
    if (!activeSessionId || isSessionLoading) {
      return;
    }

    if (pendingInitialScrollSessionRef.current === activeSessionId) {
      return;
    }

    if (!messages.length && !streamingContent) {
      return;
    }

    scheduleScrollToBottom();
  }, [
    activeSessionId,
    isSessionLoading,
    messages.length,
    scheduleScrollToBottom,
    streamingContent,
  ]);

  // HANDLERS
  const handleSendMessage = useCallback(
    async ({ message, documents, notes }: SendMessageInput) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;
      shouldAutoScrollRef.current = true;

      const requestSessionId = syncWithRouteSession
        ? currentSessionId
        : sessionId;
      let streamSessionId: string | undefined = requestSessionId;

      if (!requestSessionId) {
        isCreatingSessionRef.current = true;
      }

      setIsStreaming(true);
      setStreamingContent('');
      setHasResponseError(false);

      const userMessage: Message = {
        _id: `temp-user-${Date.now()}`,
        content: message,
        role: MessageRole.User,
        createdAt: new Date().toISOString(),
        documentIds: documents,
        noteIds: notes,
      };
      addMessage(userMessage);
      requestAnimationFrame(() => {
        scrollToBottom();
      });
      let didReceiveDone = false;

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
            sessionId: requestSessionId,
            mode: chatMode,
            pathname,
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
                  streamSessionId = data.chatSessionId;

                  if (
                    !currentSessionId &&
                    newSessionId &&
                    user?.studentId?._id
                  ) {
                    setSessionId(newSessionId);
                  }
                } else if (data.type === EventType.TEXT) {
                  accumulatedContent += data.content;
                  setStreamingContent(accumulatedContent);
                } else if (data.type === EventType.RESOURCE_INVALIDATED) {
                  if (data.resource === 'schedule') {
                    void refetchSchedule();
                  }
                } else if (data.type === EventType.DONE) {
                  didReceiveDone = true;

                  if (data.invalidatedResources?.includes('schedule')) {
                    void refetchSchedule();
                  }

                  const assistantMessage = sanitizeAssistantMessage(
                    data.assistantMessage,
                    data.pageRedirect,
                    data.suggestedActions,
                    data.suggestedReplies,
                  );

                  if (
                    assistantMessage.content ||
                    assistantMessage.pageRedirect ||
                    assistantMessage.suggestedActions?.length ||
                    assistantMessage.suggestedReplies?.length
                  ) {
                    addMessage(assistantMessage);
                  }
                  updateMessageId(userMessage._id, data.userMessageId);
                  setStreamingContent('');
                  setHasResponseError(false);

                  queryClient.invalidateQueries({
                    queryKey: getChatSessionsQueryOptions().queryKey,
                  });

                  const targetSessionId = newSessionId ?? requestSessionId;
                  if (targetSessionId) {
                    if (!requestSessionId && newSessionId) {
                      queryClient.setQueryData(
                        getMessagesQueryOptions({ sessionId: newSessionId })
                          .queryKey,
                        {
                          data: [
                            { ...userMessage, _id: data.userMessageId },
                            assistantMessage,
                          ],
                          metadata: { page: '1', total: 2, limit: '100' },
                        },
                      );
                    } else {
                      queryClient.invalidateQueries({
                        queryKey: getMessagesQueryOptions({
                          sessionId: targetSessionId,
                        }).queryKey,
                      });
                    }
                  }

                  if (
                    shouldNavigate &&
                    !currentSessionId &&
                    newSessionId &&
                    user?.studentId?._id
                  ) {
                    routeSessionRef.current = newSessionId;
                    navigate(
                      paths.student.chat.getHref(
                        user.studentId._id,
                        currentMode,
                        newSessionId,
                      ),
                      { replace: true },
                    );
                  }

                  return 'completed' as SendMessageResult;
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
        if (!didReceiveDone) {
          await syncMessagesFromServer(streamSessionId);
          return 'aborted' as SendMessageResult;
        }
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Erro no streaming:', error);
          toast.error('Erro ao processar sua mensagem');
          setHasResponseError(true);
          return 'error' as SendMessageResult;
        }

        await syncMessagesFromServer(streamSessionId);

        return 'aborted' as SendMessageResult;
      } finally {
        setIsStreaming(false);
        isCreatingSessionRef.current = false;
        abortControllerRef.current = null;
      }

      return 'completed' as SendMessageResult;
    },
    [
      sessionId,
      syncWithRouteSession,
      currentSessionId,
      user?.studentId?._id,
      navigate,
      queryClient,
      pathname,
      chatMode,
      refetchSchedule,
      scrollToBottom,
      syncMessagesFromServer,
    ],
  );

  const handleRegenerate = useCallback(
    async (regenerateSessionId: string, details?: string) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;
      shouldAutoScrollRef.current = true;

      setIsStreaming(true);
      setStreamingContent('');
      setHasResponseError(false);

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
              } else if (data.type === EventType.RESOURCE_INVALIDATED) {
                if (data.resource === 'schedule') {
                  void refetchSchedule();
                }
              } else if (data.type === EventType.DONE) {
                if (data.invalidatedResources?.includes('schedule')) {
                  void refetchSchedule();
                }

                const assistantMessage = sanitizeAssistantMessage(
                  data.assistantMessage,
                  data.pageRedirect,
                  data.suggestedActions,
                  data.suggestedReplies,
                );

                if (
                  assistantMessage.content ||
                  assistantMessage.pageRedirect ||
                  assistantMessage.suggestedActions?.length ||
                  assistantMessage.suggestedReplies?.length
                ) {
                  addMessage(assistantMessage);
                }
                setStreamingContent('');
                setIsStreaming(false);
                setHasResponseError(false);

                queryClient.invalidateQueries({
                  queryKey: getChatSessionsQueryOptions().queryKey,
                });

                queryClient.invalidateQueries({
                  queryKey: getMessagesQueryOptions({
                    sessionId: regenerateSessionId,
                  }).queryKey,
                });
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
          setHasResponseError(true);
        }
        setIsStreaming(false);
      } finally {
        abortControllerRef.current = null;
      }
    },
    [queryClient, refetchSchedule],
  );

  const handleEditMessage = async (messageId: string, newContent: string) => {
    if (!sessionId) {
      toast.error('Sessão não encontrada');
      return;
    }
    try {
      let editableMessageId = messageId;

      if (messageId.startsWith(TEMP_USER_ID_PREFIX)) {
        const localMessage = messages.find((m) => m._id === messageId);

        await syncMessagesFromServer(sessionId);

        const latestMessages = await queryClient.fetchQuery(
          getMessagesQueryOptions({
            sessionId,
          }),
        );

        const sortedServerMessages = [...latestMessages.data].sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );

        const matchingCandidates = sortedServerMessages.filter(
          (message) =>
            message.role === MessageRole.User &&
            message.content === localMessage?.content,
        );

        if (matchingCandidates.length > 0) {
          if (matchingCandidates.length === 1 || !localMessage?.createdAt) {
            editableMessageId = matchingCandidates[0]._id;
          } else {
            const localTimestamp = new Date(localMessage.createdAt).getTime();
            const nearestMessage = matchingCandidates.reduce(
              (nearest, current) => {
                const nearestDistance = Math.abs(
                  new Date(nearest.createdAt).getTime() - localTimestamp,
                );
                const currentDistance = Math.abs(
                  new Date(current.createdAt).getTime() - localTimestamp,
                );

                return currentDistance < nearestDistance ? current : nearest;
              },
            );

            editableMessageId = nearestMessage._id;
          }

          updateMessageId(messageId, editableMessageId);
        }
      }

      if (editableMessageId.startsWith(TEMP_USER_ID_PREFIX)) {
        toast.error('A mensagem ainda está sincronizando. Tente novamente.');
        return;
      }

      await editMessage({
        chatSessionId: sessionId,
        messageId: editableMessageId,
        content: newContent,
      });

      const editedIndex = messages.findIndex(
        (m) => m._id === editableMessageId || m._id === messageId,
      );
      if (editedIndex === -1) return;

      isMutatingHistoryRef.current = true;

      const messagesUpToEdited = messages
        .slice(0, editedIndex + 1)
        .map((m) =>
          m._id === editableMessageId || m._id === messageId
            ? { ...m, _id: editableMessageId, content: newContent }
            : m,
        );

      queryClient.setQueryData(
        getMessagesQueryOptions({
          sessionId,
        }).queryKey,
        (previous: any) => {
          if (!previous) {
            return previous;
          }

          return {
            ...previous,
            data: messagesUpToEdited,
          };
        },
      );

      setMessages(messagesUpToEdited);

      try {
        await handleRegenerate(sessionId);
      } finally {
        isMutatingHistoryRef.current = false;
      }
    } catch {
      isMutatingHistoryRef.current = false;
      toast.error('Erro ao editar mensagem');
    }
  };

  const handleReloadMessage = useCallback(
    async (messageId: string, details: string) => {
      const editedIndex = messages.findIndex((m) => m._id === messageId);

      if (editedIndex === -1) return;

      isMutatingHistoryRef.current = true;

      await removeMessage({ messageId });

      const previousMessages = messages.slice(0, editedIndex);

      queryClient.setQueryData(
        getMessagesQueryOptions({
          sessionId,
        }).queryKey,
        (previous: any) => {
          if (!previous) {
            return previous;
          }

          return {
            ...previous,
            data: previousMessages,
          };
        },
      );

      setMessages(previousMessages);

      try {
        await handleRegenerate(sessionId!, details);
      } finally {
        isMutatingHistoryRef.current = false;
      }
    },
    [sessionId, messages, removeMessage, queryClient, handleRegenerate],
  );

  const clearChat = useCallback(() => {
    shouldAutoScrollRef.current = true;
    pendingInitialScrollSessionRef.current = undefined;
    setMessages([]);
    setStreamingContent('');
    setIsStreaming(false);
    abortControllerRef.current = null;
    setSessionId(undefined);
    setHasResponseError(false);
  }, [setIsStreaming, setMessages, setSessionId, setStreamingContent]);

  const handleStopGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsStreaming(false);
      setStreamingContent('');
    }
  }, [setIsStreaming, setStreamingContent]);

  return {
    sessionId,
    messages,
    setSessionId,
    isStreaming,
    streamingContent,
    hasResponseError,
    isSessionLoading,
    scrollViewportRef,
    handleSendMessage,
    handleEditMessage,
    handleReloadMessage,
    handleRegenerate,
    handleStopGeneration,
    sessionDetails,
    isLoading,
    clearChat,
  };
};
