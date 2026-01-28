import { useEffect, useCallback } from 'react';
import { useMessages } from '../api/get-messages';
import { useChatStream } from './use-chat-stream';
import { useChatSession } from '../api/get-chat-session';
import { useUpdateChatMode } from '../api/update-chat-mode';
import { ChatMode } from '@/types/api';
import { toast } from '@/components/ui/sonner';

type UseChatMessagesProps = {
  currentSessionId?: string;
};

type SendMessageInput = {
  message: string;
  documentIds?: string[];
  noteIds?: string[];
};

export const useChatMessages = ({ currentSessionId }: UseChatMessagesProps) => {
  const {
    messages,
    sessionId,
    isStreaming,
    streamingContent,
    chatMode,
    scrollViewportRef,
    handleSendMessage: sendStreamMessage,
    setMessages,
    setChatMode,
  } = useChatStream({ currentSessionId });

  const { data: fetchedMessages } = useMessages({
    sessionId: currentSessionId || sessionId,
  });

  const activeSessionId = currentSessionId || sessionId;
  const { data: currentChatMode } = useChatSession({
    chatSessionId: activeSessionId!,
    queryConfig: {
      enabled: !!activeSessionId,
    },
  });

  const updateChatModeMutation = useUpdateChatMode();

  const handleSendMessage = async ({
    message,
    documentIds,
    noteIds,
  }: SendMessageInput) => {
    await sendStreamMessage({ message, documentIds, noteIds });
  };

  const handleUpdateChatMode = useCallback(
    async (mode: ChatMode) => {
      if (!activeSessionId) {
        // If no session, just update local state
        setChatMode(mode);
        return;
      }

      try {
        await updateChatModeMutation.mutateAsync({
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
    [activeSessionId, updateChatModeMutation, setChatMode],
  );

  useEffect(() => {
    if (fetchedMessages?.data?.length && messages.length === 0) {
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
      // Reset mode when there's no active session
      setChatMode(undefined);
    }
  }, [currentChatMode?.mode, activeSessionId, setChatMode]);

  return {
    messages,
    sessionId,
    isStreaming,
    streamingContent,
    scrollViewportRef,
    handleSendMessage,
    chatMode,
    setChatMode: handleUpdateChatMode,
  };
};
