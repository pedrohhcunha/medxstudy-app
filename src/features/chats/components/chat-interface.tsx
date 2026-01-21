import { ScrollArea } from '@/components/ui/scroll-area';
import { useUser } from '@/lib/auth';
import { useChatMessages } from '../hooks/use-chat-messages';
import { ChatBar, type ChatMessageInput } from './chat-bar';
import { MessageBubble, StreamingMessage } from './message-bubble';

type ChatInterfaceProps = {
  currentSessionId?: string;
};

export const ChatInferface = ({ currentSessionId }: ChatInterfaceProps) => {
  const { data: user } = useUser();
  const {
    messages,
    isStreaming,
    streamingContent,
    scrollViewportRef,
    handleSendMessage,
  } = useChatMessages({ currentSessionId });

  const userName = user?.fullName?.split(' ')[0] || 'Usuário';

  const onSendMessage = async (values: ChatMessageInput) => {
    await handleSendMessage(values);
  };

  const showConversation = messages.length > 0 || isStreaming;

  if (!showConversation) {
    return <EmptyState userName={userName} onSendMessage={onSendMessage} />;
  }

  // Renderizar conversa com mensagens
  return (
    <ChatConversation
      messages={messages}
      isStreaming={isStreaming}
      streamingContent={streamingContent}
      scrollViewportRef={scrollViewportRef}
      onSendMessage={onSendMessage}
    />
  );
};

// Estado vazio - primeira interação
type EmptyStateProps = {
  userName: string;
  onSendMessage: (values: ChatMessageInput) => void;
};

const EmptyState = ({ userName, onSendMessage }: EmptyStateProps) => (
  <div className='h-full flex flex-col flex-1 items-center justify-center px-4 relative'>
    <div className='w-full max-w-2xl'>
      <h1 className='text-4xl font-semibold text-center mb-6'>
        No que posso te ajudar hoje,{' '}
        <span className='text-[#6B828F]'>{userName}</span>?
      </h1>

      <p className='text-xl text-muted-foreground text-center mb-10'>
        Escreva o que você precisa de ajuda e farei o possível para te ajudar.
      </p>

      <ChatBar handleSendMessage={onSendMessage} />
    </div>
  </div>
);

// Conversa com mensagens
type ChatConversationProps = {
  messages: any[];
  isStreaming: boolean;
  streamingContent: string;
  scrollViewportRef: React.RefObject<HTMLDivElement | null>;
  onSendMessage: (values: ChatMessageInput) => void;
};

const ChatConversation = ({
  messages,
  isStreaming,
  streamingContent,
  scrollViewportRef,
  onSendMessage,
}: ChatConversationProps) => (
  <div className='flex flex-col h-full w-full'>
    <ScrollArea
      ref={scrollViewportRef}
      className='flex-1 w-full overflow-y-auto'
    >
      <div className='max-w-4xl mx-auto px-4 py-6 space-y-6 pb-32'>
        {messages.map((message) => (
          <MessageBubble key={message._id} {...message} />
        ))}
        {isStreaming && <StreamingMessage content={streamingContent} />}
      </div>
    </ScrollArea>

    <div className='absolute bottom-0 pb-5 left-0 right-0 pointer-events-none bg-linear-to-t from-background via-background to-background/0'>
      <div className='max-w-4xl mx-auto px-4 pointer-events-auto'>
        <ChatBar handleSendMessage={onSendMessage} disabled={isStreaming} />
      </div>
    </div>
  </div>
);
