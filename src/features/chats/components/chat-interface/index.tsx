import { ScrollArea } from '@/components/ui/scroll-area';
import { useUser } from '@/lib/auth';
import { ChatBar, type ChatMessageInput } from './chat-bar';
import { MessageBubble, StreamingMessage } from './message-bubble';
import type { ChatMode } from '@/types/api';
import { useChatStream } from '../../hooks/use-chat-stream';
import { useStreamingStore } from '../../stores/streaming-store';

type ChatInterfaceProps = {
  currentSessionId?: string;
};

export const ChatInferface = ({ currentSessionId }: ChatInterfaceProps) => {
  const { data: user } = useUser();
  const {
    scrollViewportRef,
    setChatMode,
    messages,
    handleSendMessage,
    handleEditMessage,
    handleReloadMessage,
  } = useChatStream({
    currentSessionId,
  });
  const { isStreaming, streamingContent } = useStreamingStore();

  if (!(messages.length > 0 || isStreaming)) {
    return (
      <EmptyState
        userName={user?.fullName?.split(' ')[0] || 'Usuário'}
        onSendMessage={handleSendMessage}
        setChatMode={setChatMode}
      />
    );
  }

  return (
    <div className='flex flex-col h-full w-full'>
      <ScrollArea
        viewportRef={scrollViewportRef}
        className='flex-1 w-full overflow-y-auto'
      >
        <div className='max-w-4xl mx-auto px-4 py-6 space-y-6 pb-39'>
          {messages.map((message) => (
            <MessageBubble
              key={message._id}
              {...message}
              onEditMessage={handleEditMessage}
              reloadMessage={handleReloadMessage}
            />
          ))}
          {isStreaming && <StreamingMessage content={streamingContent} />}
        </div>
      </ScrollArea>

      <div className='absolute bottom-0 pb-5 left-0 right-0 pointer-events-none bg-linear-to-t from-background via-background to-background/0'>
        <div className='max-w-4xl mx-auto px-4 pointer-events-auto'>
          <ChatBar
            handleSendMessage={handleSendMessage}
            disabled={isStreaming}
            setChatMode={setChatMode}
          />
        </div>
      </div>
    </div>
  );
};

type EmptyStateProps = {
  userName: string;
  onSendMessage: (values: ChatMessageInput) => void;
  setChatMode: (mode: ChatMode) => void;
};

const EmptyState = ({
  userName,
  onSendMessage,
  setChatMode,
}: EmptyStateProps) => (
  <div className='h-full flex flex-col flex-1 items-center justify-center px-4 relative'>
    <div className='w-full max-w-2xl'>
      <h1 className='text-4xl font-semibold text-center mb-6'>
        No que posso te ajudar hoje,{' '}
        <span className='text-[#6B828F]'>{userName}</span>?
      </h1>

      <p className='text-xl text-muted-foreground text-center mb-10'>
        Escreva o que você precisa de ajuda e farei o possível para te ajudar.
      </p>

      <ChatBar handleSendMessage={onSendMessage} setChatMode={setChatMode} />
    </div>
  </div>
);
