import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { MessageRole } from '@/types/api';
import { useCreateMessage } from '../api/use-create-message';
import { useMessages } from '../api/get-messages';
import { toast } from '@/components/ui/sonner';
import { useUser } from '@/lib/auth';
import { paths } from '@/config/paths';
import { useChatStore } from '../stores/chat-store';

type UseChatMessagesProps = {
  currentSessionId?: string;
};

type SendMessageInput = {
  message: string;
  documentIds?: string[];
  noteIds?: string[];
};

export const useChatMessages = ({ currentSessionId }: UseChatMessagesProps) => {
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const prevSessionIdRef = useRef<string | undefined>(currentSessionId);

  const navigate = useNavigate();
  const { data: user } = useUser();

  const {
    sessionId,
    messages,
    isConversationStarted,
    setSessionId,
    addMessage,
    startConversation,
    resetChat,
    syncFromServer,
  } = useChatStore();

  const { mutateAsync: sendMessage, isPending: pendingMessage } =
    useCreateMessage();
  const { data: fetchedMessages } = useMessages({ sessionId });

  useEffect(() => {
    if (!currentSessionId && prevSessionIdRef.current !== currentSessionId) {
      resetChat();
      prevSessionIdRef.current = currentSessionId;
      return;
    }

    if (currentSessionId && currentSessionId !== prevSessionIdRef.current) {
      if (currentSessionId !== sessionId) {
        setSessionId(currentSessionId);
        useChatStore.setState({
          messages: [],
          isConversationStarted: true,
        });
      }
      prevSessionIdRef.current = currentSessionId;
    }
  }, [currentSessionId, sessionId, resetChat, setSessionId]);

  useEffect(() => {
    if (fetchedMessages?.data?.length) {
      syncFromServer(fetchedMessages.data);
    }
  }, [fetchedMessages?.data, syncFromServer]);

  useEffect(() => {
    if (scrollViewportRef.current) {
      scrollViewportRef.current.scrollTo({
        top: scrollViewportRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages.length, pendingMessage]);

  const handleSendMessage = async ({
    message,
    documentIds,
    noteIds,
  }: SendMessageInput) => {
    try {
      startConversation();
      addMessage(message, MessageRole.User);

      const response = await sendMessage({
        prompt: message,
        sessionId,
        documentIds,
        noteIds,
      });

      if (!currentSessionId && response.chatSessionId) {
        setSessionId(response.chatSessionId);

        if (user?.studentId?._id) {
          navigate(
            paths.student.chat.getHref(
              user.studentId._id,
              response.chatSessionId,
            ),
            { replace: true },
          );
        }
      }

      addMessage(response.message, MessageRole.Assistant);

      useChatStore.setState({ isConversationStarted: false });
    } catch (err) {
      console.error('Erro ao processar mensagem:', err);
      toast.error('Erro ao processar sua mensagem');
      useChatStore.setState({ isConversationStarted: false });
    }
  };

  return {
    messages,
    sessionId,
    pendingMessage,
    scrollViewportRef,
    handleSendMessage,
    isConversationStarted,
  };
};
