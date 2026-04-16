import { ScrollArea } from '@/components/ui/scroll-area';
import { useUser } from '@/lib/auth';
import { ChatBar, type ChatMessageInput } from './chat-bar';
import { MessageBubble, StreamingMessage } from './message-bubble';
import { useChatStream } from '../../hooks/use-chat-stream';
import { cn } from '@/lib/utils';
import { RewriteMessage } from './rewrite-message';
import { ChatMode, MessageRole } from '@/types/api';
import { useNavigate } from 'react-router';
import { useEffect, useRef } from 'react';
import { paths } from '@/config/paths';
import { ChatHomeActions } from './chat-home-actions';
import { getChatModePlaceholder } from '../../chat-mode-config';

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
  const navigate = useNavigate();
  const isDNXContext = chatMode === ChatMode.DEFAULT;
  const chatPlaceholder = getChatModePlaceholder(chatMode);
  const {
    scrollViewportRef,
    messages,
    sessionId,
    isStreaming,
    isSessionLoading,
    streamingContent,
    hasResponseError,
    handleSendMessage,
    handleEditMessage,
    handleReloadMessage,
    handleRegenerate,
    handleStopGeneration,
  } = useChatStream({
    currentSessionId,
    currentMode: chatMode,
    context: isDNXContext ? 'dnx' : 'main',
    syncWithRouteSession: true,
  });
  const hasStreamingPreview = Boolean(streamingContent?.trim());
  const shouldRenderEmptyByRoute =
    !currentSessionId &&
    !isStreaming &&
    !hasStreamingPreview &&
    messages.length === 0;

  const autoFiredRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      !isStreaming &&
      !isSessionLoading &&
      messages.length === 1 &&
      messages[0].role === MessageRole.Assistant &&
      sessionId &&
      sessionId === currentSessionId &&
      autoFiredRef.current !== sessionId
    ) {
      autoFiredRef.current = sessionId;
    }
  }, [isStreaming, isSessionLoading, messages, sessionId, currentSessionId]);

  if (isSessionLoading && currentSessionId && !isStreaming) {
    return <LoadingState />;
  }

  if (
    shouldRenderEmptyByRoute ||
    !(messages.length > 0 || isStreaming || hasStreamingPreview)
  ) {
    return (
      <EmptyState
        userName={user?.fullName?.split(' ')[0] || 'Usuário'}
        onSendMessage={handleSendMessage}
        chatPlaceholder={chatPlaceholder}
        initialNoteId={initialNoteId}
        showSuggestions={chatMode === ChatMode.DEFAULT}
        studentId={user?.studentId?._id}
        onOpenNotes={(studentId) =>
          navigate(paths.student.notes.getHref(studentId))
        }
        onOpenSchedule={(studentId) =>
          navigate(paths.student.schedule.getHref(studentId))
        }
        onOpenGenome={(studentId) =>
          navigate(paths.student.settings.getHref(studentId))
        }
        onOpenSupport={(studentId) =>
          navigate(paths.student.support.getHref(studentId))
        }
      />
    );
  }

  const showRewriteMessage = hasResponseError && !isStreaming;

  return (
    <div className='flex flex-col h-full w-full'>
      <ScrollArea
        viewportRef={scrollViewportRef}
        className='flex-1 min-h-0 w-full'
        viewportClassName='overflow-y-auto [&>div]:!block [&>div]:!w-full [&>div]:!min-w-0'
      >
        <div className='w-full min-w-0 max-w-4xl mx-auto px-4 py-6 space-y-6 pb-52 sm:pb-48'>
          {messages.map((message, index) => (
            <MessageBubble
              key={message._id}
              {...message}
              layout='page'
              onEditMessage={handleEditMessage}
              reloadMessage={handleReloadMessage}
              sendMessage={handleSendMessage}
              isLast={index === messages.length - 1}
            />
          ))}
          {isStreaming && <StreamingMessage content={streamingContent} />}
          {showRewriteMessage && (
            <RewriteMessage
              sessionId={sessionId}
              regenerateMessage={handleRegenerate}
            />
          )}
        </div>
      </ScrollArea>

      <div
        className='absolute bottom-0 left-0 right-0 pointer-events-none bg-linear-to-t from-background via-background to-background/0'
        style={{
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)',
        }}
      >
        <div className='max-w-4xl mx-auto px-4 pointer-events-auto'>
          <ChatBar
            handleSendMessage={handleSendMessage}
            disabled={isStreaming}
            isStreaming={isStreaming}
            onStopGeneration={handleStopGeneration}
            initialNoteId={initialNoteId}
            placeholder={chatPlaceholder}
          />
        </div>
      </div>
    </div>
  );
};

type EmptyStateProps = {
  userName: string;
  onSendMessage: (values: ChatMessageInput) => void;
  chatPlaceholder: string;
  initialNoteId?: string;
  showSuggestions: boolean;
  studentId?: string;
  onOpenNotes: (studentId: string) => void;
  onOpenSchedule: (studentId: string) => void;
  onOpenGenome: (studentId: string) => void;
  onOpenSupport: (studentId: string) => void;
};

const EmptyState = ({
  userName,
  onSendMessage,
  chatPlaceholder,
  initialNoteId,
  showSuggestions,
  studentId,
  onOpenNotes,
  onOpenSchedule,
  onOpenGenome,
  onOpenSupport,
}: EmptyStateProps) => (
  <div className='flex h-full min-h-0 flex-1 flex-col overflow-y-auto'>
    <div className='mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12'>
      <div className='mx-auto w-full max-w-2xl text-center'>
        <h1 className='mb-2 text-2xl font-semibold text-center sm:text-3xl'>
          No que posso te ajudar hoje,{' '}
          <span className='text-primary'>{userName}</span>?
        </h1>

        <p className='text-sm text-muted-foreground text-center sm:text-[15px]'>
          {showSuggestions
            ? 'Escolha uma sugestão ou escreva sua própria pergunta.'
            : 'Escreva sua pergunta para começar.'}
        </p>
      </div>

      <div className='mx-auto mt-10 flex w-full max-w-3xl flex-col gap-5 pb-4 sm:mt-14 sm:gap-6 sm:pb-0'>
        <div className='w-full'>
          <ChatBar
            handleSendMessage={onSendMessage}
            initialNoteId={initialNoteId}
            placeholder={chatPlaceholder}
          />
        </div>

        {showSuggestions && (
          <div className='w-full'>
            <ChatHomeActions
              onCheckup={() =>
                onSendMessage({
                  message: 'Gere meu check-up de evolução.',
                  notes: [],
                  documents: [],
                })
              }
              onPlanOfDay={() =>
                onSendMessage({
                  message:
                    'Monte meu plano de estudos de hoje considerando foco, tempo disponivel e revisoes prioritarias.',
                  notes: [],
                  documents: [],
                })
              }
              onOpenNotes={() => {
                if (studentId) {
                  onOpenNotes(studentId);
                }
              }}
              onOpenSchedule={() => {
                if (studentId) {
                  onOpenSchedule(studentId);
                }
              }}
              onOpenGenome={() => {
                if (studentId) {
                  onOpenGenome(studentId);
                }
              }}
              onOpenSupport={() => {
                if (studentId) {
                  onOpenSupport(studentId);
                }
              }}
              disabled={!studentId}
            />
          </div>
        )}
      </div>
    </div>
  </div>
);

export const LoadingState = () => (
  <div className='flex flex-col h-full w-full'>
    <ScrollArea
      className='flex-1 w-full min-h-0'
      viewportClassName='overflow-y-auto [&>div]:!block [&>div]:!w-full [&>div]:!min-w-0'
    >
      <div className='w-full min-w-0 max-w-4xl mx-auto px-4 py-6 space-y-6 pb-40'>
        {[1, 2, 3, 4].map((message) => {
          const isUser = message % 2 === 1;
          return (
            <div
              key={message}
              className={cn(
                'flex gap-4',
                isUser ? 'justify-end' : 'justify-start',
              )}
            >
              <div
                className={cn(
                  'w-full max-w-[75%] rounded-2xl border shadow-lg backdrop-blur-sm px-4 py-4 animate-pulse',
                  isUser
                    ? 'bg-muted/50 border-border/50'
                    : 'bg-white/5 border-border/50',
                )}
              >
                <div className='space-y-3'>
                  <div
                    className={cn(
                      'h-3 rounded-full bg-foreground/10',
                      isUser ? 'w-24 ml-auto' : 'w-32',
                    )}
                  />
                  <div className='space-y-2'>
                    <div className='h-3 w-full rounded-full bg-foreground/8' />
                    <div className='h-3 w-[92%] rounded-full bg-foreground/8' />
                    <div
                      className={cn(
                        'h-3 rounded-full bg-foreground/8',
                        isUser ? 'w-[68%] ml-auto' : 'w-[74%]',
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>

    <div
      className='absolute bottom-0 left-0 right-0 pointer-events-none bg-linear-to-t from-background via-background to-background/0'
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}
    >
      <div className='max-w-4xl mx-auto px-4 pointer-events-auto'>
        <ChatBar handleSendMessage={() => {}} disabled={true} />
      </div>
    </div>
  </div>
);
