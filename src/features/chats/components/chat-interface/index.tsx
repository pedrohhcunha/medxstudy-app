import { ScrollArea } from '@/components/ui/scroll-area';
import { useUser } from '@/lib/auth';
import { ChatBar, type ChatMessageInput } from './chat-bar';
import { MessageBubble, StreamingMessage } from './message-bubble';
import { RedirectBubble } from './redirect-bubble';
import { useChatStream } from '../../hooks/use-chat-stream';
import { useStreamingStore } from '../../stores/streaming-store';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { RewriteMessage } from './rewrite-message';
import type { ChatMode } from '@/types/api';

type ChatInterfaceProps = {
  currentSessionId?: string;
  chatMode?: ChatMode;
  initialNoteId?: string;
};

export const ChatInferface = ({
  currentSessionId,
  chatMode,
  initialNoteId,
}: ChatInterfaceProps) => {
  const { data: user } = useUser();
  const {
    scrollViewportRef,
    messages,
    handleSendMessage,
    handleEditMessage,
    handleReloadMessage,
    handleRegenerate,
  } = useChatStream({
    currentSessionId,
    currentMode: chatMode,
  });
  const { isStreaming, streamingContent } = useStreamingStore();

  if (!(messages.length > 0 || isStreaming)) {
    return (
      <EmptyState
        userName={user?.fullName?.split(' ')[0] || 'Usuário'}
        onSendMessage={handleSendMessage}
        initialNoteId={initialNoteId}
      />
    );
  }

  // TODO: SOMETIMES THE LOAD BLINKS
  // if (isLoading && !!sessionId && !streamingContent) {
  //   return <LoadingState />;
  // }

  const showRewriteMessage =
    messages[messages.length - 1]?.role === 'user' && !isStreaming;

  return (
    <div className='flex flex-col h-full w-full'>
      <ScrollArea
        viewportRef={scrollViewportRef}
        className='flex-1 min-h-0 w-full overflow-y-auto'
      >
        <div className='max-w-4xl mx-auto px-4 py-6 space-y-6 pb-39'>
          {messages.map((message) => (
            <MessageBubble
              key={message._id}
              {...message}
              layout='page'
              onEditMessage={handleEditMessage}
              reloadMessage={handleReloadMessage}
            />
          ))}
          {isStreaming && <StreamingMessage content={streamingContent} />}
          {!isStreaming && <RedirectBubble className='mt-2' />}
          {showRewriteMessage && (
            <RewriteMessage regenerateMessage={handleRegenerate} />
          )}
        </div>
      </ScrollArea>

      <div className='absolute bottom-0 pb-5 left-0 right-0 pointer-events-none bg-linear-to-t from-background via-background to-background/0'>
        <div className='max-w-4xl mx-auto px-4 pointer-events-auto'>
          <ChatBar
            handleSendMessage={handleSendMessage}
            disabled={isStreaming}
            initialNoteId={initialNoteId}
          />
        </div>
      </div>
    </div>
  );
};

type EmptyStateProps = {
  userName: string;
  onSendMessage: (values: ChatMessageInput) => void;
  initialNoteId?: string;
};

const EmptyState = ({
  userName,
  onSendMessage,
  initialNoteId,
}: EmptyStateProps) => (
  <div className='h-full flex flex-col flex-1 items-center justify-center px-4 relative'>
    <div className='w-full max-w-2xl'>
      <h1 className='text-4xl font-semibold text-center mb-6'>
        No que posso te ajudar hoje,{' '}
        <span className='text-primary'>{userName}</span>?
      </h1>

      <p className='text-xl text-muted-foreground text-center mb-10'>
        Escreva o que você precisa de ajuda e farei o possível para te ajudar.
      </p>

      <ChatBar
        handleSendMessage={onSendMessage}
        initialNoteId={initialNoteId}
      />
    </div>
  </div>
);

export const LoadingState = () => (
  <div className='flex flex-col h-full w-full'>
    <ScrollArea className='flex-1 w-full overflow-y-auto'>
      <div className='max-w-4xl mx-auto px-4 py-6 space-y-6 pb-32'>
        {[1, 2, 3, 4].map((message) => {
          const isUser = message % 2 === 1;
          return (
            <div
              className={cn(
                'flex gap-4',
                isUser ? 'justify-end' : 'justify-start',
              )}
            >
              <Skeleton
                className={cn(
                  'w-full rounded-md max-w-[75%]',
                  isUser ? 'h-20' : 'h-40',
                )}
              />
            </div>
          );
        })}
      </div>
    </ScrollArea>

    <div className='absolute bottom-0 pb-5 left-0 right-0 pointer-events-none bg-linear-to-t from-background via-background to-background/0'>
      <div className='max-w-4xl mx-auto px-4 pointer-events-auto'>
        <ChatBar handleSendMessage={() => {}} disabled={true} />
      </div>
    </div>
  </div>
);
