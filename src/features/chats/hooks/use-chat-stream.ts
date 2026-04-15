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
const DRAFT_SESSION_PREFIX = 'draft';
const MAX_CONCURRENT_STREAMS = 3;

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

const createDraftSessionKey = () =>
  `${DRAFT_SESSION_PREFIX}:${Date.now()}:${crypto.randomUUID()}`;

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
  const isUserScrollLockedRef = useRef(false);
  const lastUserScrollTopRef = useRef(0);
  const pendingInitialScrollSessionRef = useRef<string | undefined>(undefined);
  const streamControllersRef = useRef(new Map<string, AbortController>());
  const routeSessionRef = useRef<string | undefined>(undefined);
  const draftSessionKeyRef = useRef<string>(createDraftSessionKey());
  const [hasResponseError, setHasResponseError] = useState(false);
  const isMutatingHistoryRef = useRef(false);
  const isCreatingSessionRef = useRef(false);
  const activeSendCountRef = useRef(0);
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

        if (
          mode === 'force' ||
          (shouldAutoScrollRef.current && !isUserScrollLockedRef.current)
        ) {
          scrollToBottom();
          requestAnimationFrame(() => {
            if (
              mode === 'force' ||
              (shouldAutoScrollRef.current && !isUserScrollLockedRef.current)
            ) {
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
  const {
    getMessages,
    setMessages,
    addMessage,
    updateMessageId,
    clearMessages,
    moveMessages,
  } = context === 'dnx' ? dnxMessageStore : mainMessageStore;

  const mainStreamingStore = useStreamingStore();
  const dnxStreamingStore = useDNXStreamingStore();
  const {
    sessionStreaming,
    getSessionStreaming,
    setStreamingContent,
    setIsStreaming,
    setPendingRequestId,
    clearSessionStreaming,
    moveSessionStreaming,
  } = context === 'dnx' ? dnxStreamingStore : mainStreamingStore;
  const activeSessionId = syncWithRouteSession ? currentSessionId : sessionId;
  const activeSessionKey = activeSessionId ?? draftSessionKeyRef.current;
  const messages = getMessages(activeSessionKey);
  const { streamingContent, isStreaming } =
    getSessionStreaming(activeSessionKey);
  const hasPendingOptimisticUserMessage = messages.some(
    (message) =>
      message.role === MessageRole.User &&
      message._id.startsWith(TEMP_USER_ID_PREFIX),
  );
  const shouldPreserveOptimisticMessages =
    activeSendCountRef.current > 0 || hasPendingOptimisticUserMessage;
  const [isSessionLoading, setIsSessionLoading] = useState(
    Boolean(currentSessionId),
  );
  const activeStreamingCount = Object.values(sessionStreaming).filter(
    (stream) => stream.isStreaming,
  ).length;

  const setStreamController = useCallback(
    (sessionKey: string, controller: AbortController) => {
      streamControllersRef.current.set(sessionKey, controller);
    },
    [],
  );

  const getStreamController = useCallback((sessionKey: string) => {
    return streamControllersRef.current.get(sessionKey);
  }, []);

  const clearStreamController = useCallback((sessionKey: string) => {
    streamControllersRef.current.delete(sessionKey);
  }, []);

  const moveStreamController = useCallback(
    (fromSessionKey: string, toSessionKey: string) => {
      if (fromSessionKey === toSessionKey) {
        return;
      }

      const controller = getStreamController(fromSessionKey);
      if (!controller) {
        return;
      }

      clearStreamController(fromSessionKey);
      setStreamController(toSessionKey, controller);
    },
    [clearStreamController, getStreamController, setStreamController],
  );

  useEffect(() => {
    return () => {
      streamControllersRef.current.forEach((controller) => {
        controller.abort();
      });
      streamControllersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    shouldAutoScrollRef.current = true;
    isUserScrollLockedRef.current = false;
    lastUserScrollTopRef.current = 0;
    pendingInitialScrollSessionRef.current = activeSessionKey;
  }, [activeSessionKey]);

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
      if (!isCreatingSessionRef.current && !shouldPreserveOptimisticMessages) {
        clearMessages(activeSessionKey);
        clearSessionStreaming(activeSessionKey);
      }
      setIsSessionLoading(false);
      return;
    }

    if (!activeSessionId) {
      if (!shouldPreserveOptimisticMessages) {
        clearMessages(activeSessionKey);
        clearSessionStreaming(activeSessionKey);
      }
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

      setMessages(activeSessionKey, mergedMessages);
      setIsSessionLoading(false);

      if (pendingInitialScrollSessionRef.current === activeSessionKey) {
        pendingInitialScrollSessionRef.current = undefined;
        scheduleScrollToBottom('force');
      }

      return;
    }

    if (
      !isLoading &&
      !isFetching &&
      isFetched &&
      !shouldPreserveOptimisticMessages
    ) {
      clearMessages(activeSessionKey);
      clearSessionStreaming(activeSessionKey);
      setIsSessionLoading(false);
      pendingInitialScrollSessionRef.current = undefined;
    }
  }, [
    activeSessionId,
    activeSessionKey,
    clearMessages,
    clearSessionStreaming,
    currentSessionId,
    fetchedMessages,
    isFetched,
    isFetching,
    isLoading,
    messages.length,
    shouldPreserveOptimisticMessages,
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
      if (!isCreatingSessionRef.current && !shouldPreserveOptimisticMessages) {
        routeSessionRef.current = undefined;
        setSessionId(undefined);
        clearMessages(activeSessionKey);
        clearSessionStreaming(activeSessionKey);
        setIsSessionLoading(false);
        setHasResponseError(false);
      }
    } else {
      const isSessionChanged = routeSessionRef.current !== currentSessionId;
      routeSessionRef.current = currentSessionId;

      setSessionId(currentSessionId);

      if (isSessionChanged) {
        setHasResponseError(false);
        setIsSessionLoading(true);
      }
    }
  }, [
    activeSessionKey,
    clearMessages,
    clearSessionStreaming,
    currentSessionId,
    setSessionId,
    shouldPreserveOptimisticMessages,
    syncWithRouteSession,
  ]);

  useEffect(() => {
    const viewport = scrollViewportRef.current;

    if (!viewport) return;

    const handleScroll = () => {
      const nearBottom = isNearBottom(viewport);
      const currentScrollTop = viewport.scrollTop;
      const isScrollingUp = currentScrollTop < lastUserScrollTopRef.current - 2;

      if (nearBottom) {
        shouldAutoScrollRef.current = true;
        isUserScrollLockedRef.current = false;
      } else {
        shouldAutoScrollRef.current = false;

        if (isStreaming && isScrollingUp) {
          isUserScrollLockedRef.current = true;
        }
      }

      lastUserScrollTopRef.current = currentScrollTop;
    };

    handleScroll();
    viewport.addEventListener('scroll', handleScroll);

    return () => viewport.removeEventListener('scroll', handleScroll);
  }, [activeSessionKey, isNearBottom, isStreaming]);

  useEffect(() => {
    if (isSessionLoading) {
      return;
    }

    if (pendingInitialScrollSessionRef.current === activeSessionKey) {
      return;
    }

    if (!messages.length && !streamingContent) {
      return;
    }

    scheduleScrollToBottom();
  }, [
    activeSessionKey,
    isSessionLoading,
    messages.length,
    scheduleScrollToBottom,
    streamingContent,
  ]);

  // HANDLERS
  const handleSendMessage = useCallback(
    async ({ message, documents, notes }: SendMessageInput) => {
      const requestSessionId = syncWithRouteSession
        ? currentSessionId
        : sessionId;
      let streamSessionId: string | undefined = requestSessionId;
      const requestId = `request:${Date.now()}:${crypto.randomUUID()}`;
      let requestSessionKey = requestSessionId ?? activeSessionKey;
      const isSessionAlreadyStreaming =
        getSessionStreaming(requestSessionKey).isStreaming;

      if (
        !isSessionAlreadyStreaming &&
        activeStreamingCount >= MAX_CONCURRENT_STREAMS
      ) {
        toast.error(
          `Você já possui ${MAX_CONCURRENT_STREAMS} conversas gerando resposta.`,
        );
        return 'error' as SendMessageResult;
      }

      const existingController = getStreamController(requestSessionKey);
      existingController?.abort();
      clearStreamController(requestSessionKey);

      const controller = new AbortController();
      setStreamController(requestSessionKey, controller);
      shouldAutoScrollRef.current = true;
      isUserScrollLockedRef.current = false;
      activeSendCountRef.current += 1;
      const shouldDelaySessionMigration =
        !requestSessionId && syncWithRouteSession;
      let hasMigratedToResolvedSession = false;
      let resolvedSessionId: string | undefined;

      if (!requestSessionId) {
        isCreatingSessionRef.current = true;
        draftSessionKeyRef.current = requestSessionKey;
      }

      const userMessage: Message = {
        _id: `temp-user-${Date.now()}`,
        content: message,
        role: MessageRole.User,
        createdAt: new Date().toISOString(),
        documentIds: documents,
        noteIds: notes,
      };
      addMessage(requestSessionKey, userMessage);

      setPendingRequestId(requestSessionKey, requestId);
      setIsStreaming(requestSessionKey, true);
      setStreamingContent(requestSessionKey, '');
      setHasResponseError(false);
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
        const isCurrentRequest = () =>
          getSessionStreaming(requestSessionKey).pendingRequestId === requestId;
        const migrateToResolvedSession = () => {
          if (
            !shouldDelaySessionMigration ||
            hasMigratedToResolvedSession ||
            !resolvedSessionId
          ) {
            return;
          }

          if (requestSessionKey !== resolvedSessionId) {
            moveMessages(requestSessionKey, resolvedSessionId);
            moveSessionStreaming(requestSessionKey, resolvedSessionId);
            moveStreamController(requestSessionKey, resolvedSessionId);
            requestSessionKey = resolvedSessionId;
            setPendingRequestId(requestSessionKey, requestId);
          }

          hasMigratedToResolvedSession = true;
        };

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
                  resolvedSessionId = data.chatSessionId;
                  streamSessionId = data.chatSessionId;

                  if (
                    requestSessionKey !== data.chatSessionId &&
                    !shouldDelaySessionMigration
                  ) {
                    moveMessages(requestSessionKey, data.chatSessionId);
                    moveSessionStreaming(requestSessionKey, data.chatSessionId);
                    moveStreamController(requestSessionKey, data.chatSessionId);
                    requestSessionKey = data.chatSessionId;
                    setPendingRequestId(requestSessionKey, requestId);
                  }

                  if (
                    !currentSessionId &&
                    newSessionId &&
                    user?.studentId?._id
                  ) {
                    setSessionId(newSessionId);
                  }
                } else if (data.type === EventType.TEXT) {
                  if (!isCurrentRequest()) {
                    continue;
                  }

                  accumulatedContent += data.content;
                  setStreamingContent(requestSessionKey, accumulatedContent);
                } else if (data.type === EventType.RESOURCE_INVALIDATED) {
                  if (data.resource === 'schedule') {
                    void refetchSchedule();
                  }
                } else if (data.type === EventType.DONE) {
                  if (!isCurrentRequest()) {
                    return 'aborted' as SendMessageResult;
                  }

                  migrateToResolvedSession();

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
                    addMessage(requestSessionKey, assistantMessage);
                  }
                  updateMessageId(
                    requestSessionKey,
                    userMessage._id,
                    data.userMessageId,
                  );
                  setStreamingContent(requestSessionKey, '');
                  setPendingRequestId(requestSessionKey, undefined);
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
        if (!hasMigratedToResolvedSession) {
          if (resolvedSessionId && requestSessionKey !== resolvedSessionId) {
            moveMessages(requestSessionKey, resolvedSessionId);
            moveSessionStreaming(requestSessionKey, resolvedSessionId);
            moveStreamController(requestSessionKey, resolvedSessionId);
            requestSessionKey = resolvedSessionId;
          }
          hasMigratedToResolvedSession = true;
        }

        setPendingRequestId(requestSessionKey, undefined);
        setIsStreaming(requestSessionKey, false);
        isCreatingSessionRef.current = false;
        activeSendCountRef.current = Math.max(
          0,
          activeSendCountRef.current - 1,
        );
        clearStreamController(requestSessionKey);
      }

      return 'completed' as SendMessageResult;
    },
    [
      sessionId,
      syncWithRouteSession,
      currentSessionId,
      activeSessionKey,
      activeStreamingCount,
      user?.studentId?._id,
      navigate,
      queryClient,
      pathname,
      chatMode,
      refetchSchedule,
      scrollToBottom,
      syncMessagesFromServer,
      clearStreamController,
      addMessage,
      getStreamController,
      getSessionStreaming,
      moveMessages,
      moveStreamController,
      moveSessionStreaming,
      setStreamController,
      setIsStreaming,
      setPendingRequestId,
      setStreamingContent,
      updateMessageId,
    ],
  );

  const handleRegenerate = useCallback(
    async (regenerateSessionId: string, details?: string) => {
      const regenerateSessionKey = regenerateSessionId;
      const isSessionAlreadyStreaming =
        getSessionStreaming(regenerateSessionKey).isStreaming;

      if (
        !isSessionAlreadyStreaming &&
        activeStreamingCount >= MAX_CONCURRENT_STREAMS
      ) {
        toast.error(
          `Você já possui ${MAX_CONCURRENT_STREAMS} conversas gerando resposta.`,
        );
        return;
      }

      const existingController = getStreamController(regenerateSessionKey);
      existingController?.abort();
      clearStreamController(regenerateSessionKey);

      const controller = new AbortController();
      setStreamController(regenerateSessionKey, controller);
      shouldAutoScrollRef.current = true;
      isUserScrollLockedRef.current = false;
      const requestId = `request:${Date.now()}:${crypto.randomUUID()}`;

      setPendingRequestId(regenerateSessionKey, requestId);
      setIsStreaming(regenerateSessionKey, true);
      setStreamingContent(regenerateSessionKey, '');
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
        const isCurrentRequest = () =>
          getSessionStreaming(regenerateSessionKey).pendingRequestId ===
          requestId;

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
                if (!isCurrentRequest()) {
                  continue;
                }

                accumulatedContent += data.content;
                setStreamingContent(regenerateSessionKey, accumulatedContent);
              } else if (data.type === EventType.RESOURCE_INVALIDATED) {
                if (data.resource === 'schedule') {
                  void refetchSchedule();
                }
              } else if (data.type === EventType.DONE) {
                if (!isCurrentRequest()) {
                  return;
                }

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
                  addMessage(regenerateSessionKey, assistantMessage);
                }
                setStreamingContent(regenerateSessionKey, '');
                setPendingRequestId(regenerateSessionKey, undefined);
                setIsStreaming(regenerateSessionKey, false);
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
        setPendingRequestId(regenerateSessionKey, undefined);
        setIsStreaming(regenerateSessionKey, false);
      } finally {
        clearStreamController(regenerateSessionKey);
      }
    },
    [
      addMessage,
      activeStreamingCount,
      clearStreamController,
      getStreamController,
      getSessionStreaming,
      queryClient,
      refetchSchedule,
      setStreamController,
      setIsStreaming,
      setPendingRequestId,
      setStreamingContent,
    ],
  );

  const handleEditMessage = async (messageId: string, newContent: string) => {
    if (!activeSessionId) {
      toast.error('Sessão não encontrada');
      return;
    }
    const targetSessionId = activeSessionId;
    try {
      let editableMessageId = messageId;

      if (messageId.startsWith(TEMP_USER_ID_PREFIX)) {
        const localMessage = messages.find((m) => m._id === messageId);

        await syncMessagesFromServer(targetSessionId);

        const latestMessages = await queryClient.fetchQuery(
          getMessagesQueryOptions({
            sessionId: targetSessionId,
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

          updateMessageId(targetSessionId, messageId, editableMessageId);
        }
      }

      if (editableMessageId.startsWith(TEMP_USER_ID_PREFIX)) {
        toast.error('A mensagem ainda está sincronizando. Tente novamente.');
        return;
      }

      await editMessage({
        chatSessionId: targetSessionId,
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
          sessionId: targetSessionId,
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

      setMessages(targetSessionId, messagesUpToEdited);

      try {
        await handleRegenerate(targetSessionId);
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
      if (!activeSessionId) return;

      const editedIndex = messages.findIndex((m) => m._id === messageId);

      if (editedIndex === -1) return;

      isMutatingHistoryRef.current = true;

      await removeMessage({ messageId });

      const previousMessages = messages.slice(0, editedIndex);

      queryClient.setQueryData(
        getMessagesQueryOptions({
          sessionId: activeSessionId,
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

      setMessages(activeSessionId, previousMessages);

      try {
        await handleRegenerate(activeSessionId, details);
      } finally {
        isMutatingHistoryRef.current = false;
      }
    },
    [
      activeSessionId,
      messages,
      removeMessage,
      queryClient,
      handleRegenerate,
      setMessages,
    ],
  );

  const clearChat = useCallback(() => {
    shouldAutoScrollRef.current = true;
    isUserScrollLockedRef.current = false;
    lastUserScrollTopRef.current = 0;
    pendingInitialScrollSessionRef.current = undefined;
    clearMessages(activeSessionKey);
    clearSessionStreaming(activeSessionKey);
    const activeController = getStreamController(activeSessionKey);
    activeController?.abort();
    clearStreamController(activeSessionKey);
    draftSessionKeyRef.current = createDraftSessionKey();
    setSessionId(undefined);
    setHasResponseError(false);
  }, [
    activeSessionKey,
    clearMessages,
    clearSessionStreaming,
    clearStreamController,
    getStreamController,
    setSessionId,
  ]);

  const handleStopGeneration = useCallback(() => {
    const activeController = getStreamController(activeSessionKey);
    if (activeController) {
      activeController.abort();
      clearStreamController(activeSessionKey);
      setPendingRequestId(activeSessionKey, undefined);
      setIsStreaming(activeSessionKey, false);
      setStreamingContent(activeSessionKey, '');
    }
  }, [
    activeSessionKey,
    clearStreamController,
    getStreamController,
    setIsStreaming,
    setPendingRequestId,
    setStreamingContent,
  ]);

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
