import { useEffect } from 'react';
import { useMessages } from '../api/get-messages';
import { useChatStream } from './use-chat-stream';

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

  const handleSendMessage = async ({
    message,
    documentIds,
    noteIds,
  }: SendMessageInput) => {
    await sendStreamMessage({ message, documentIds, noteIds });
  };

  useEffect(() => {
    if (fetchedMessages?.data?.length && messages.length === 0) {
      const sorted = [...fetchedMessages.data].sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
      setMessages(sorted);
    }
  }, [fetchedMessages?.data, messages.length, setMessages]);

  return {
    messages,
    sessionId,
    isStreaming,
    streamingContent,
    scrollViewportRef,
    handleSendMessage,
    chatMode,
    setChatMode,
  };
};
