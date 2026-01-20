import { useEffect, useRef, useState } from 'react';
import { MessageRole, type Message } from '@/types/api';
import { useCreateMessage } from '../api/use-create-message';
import { useMessages } from '../api/get-messages';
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
  const [sessionId, setSessionId] = useState(currentSessionId);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollViewportRef = useRef<HTMLDivElement>(null);

  const { mutateAsync: sendMessage, isPending: pendingMessage } =
    useCreateMessage();
  const { data: fetchedMessages } = useMessages({ sessionId });

  // Sincronizar sessionId quando muda na URL
  useEffect(() => {
    if (currentSessionId) {
      setSessionId(currentSessionId);
      setMessages([]);
    }
  }, [currentSessionId]);

  // Sincronizar mensagens do servidor com estado local
  useEffect(() => {
    if (fetchedMessages?.data?.length) {
      setMessages(
        fetchedMessages.data.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        ),
      );
    } else if (sessionId && !fetchedMessages?.data?.length) {
      setMessages([]);
    }
  }, [fetchedMessages?.data, sessionId]);

  // Auto-scroll para a última mensagem
  useEffect(() => {
    if (scrollViewportRef.current) {
      scrollViewportRef.current.scrollTo({
        top: scrollViewportRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages.length, pendingMessage]);

  const addMessage = (content: string, role: MessageRole) => {
    const randomId = `${Math.floor(Math.random() * 10000) + 1}`;
    const newMessage: Message = {
      content,
      role,
      _id: randomId,
      createdAt: Date.now().toString(),
    };
    setMessages((prevState) => [...prevState, newMessage]);
  };

  const handleSendMessage = async ({
    message,
    documentIds,
    noteIds,
  }: SendMessageInput) => {
    try {
      addMessage(message, MessageRole.User);
      const response = await sendMessage({
        prompt: message,
        sessionId,
        documentIds,
        noteIds,
      });

      if (!currentSessionId && response.chatSessionId) {
        setSessionId(response.chatSessionId);
      }

      addMessage(response.message, MessageRole.Assistant);
    } catch (err) {
      console.error('Erro ao processar mensagem:', err);
      toast.error('Erro ao processar sua mensagem');
    }
  };

  return {
    messages,
    sessionId,
    pendingMessage,
    scrollViewportRef,
    handleSendMessage,
  };
};
