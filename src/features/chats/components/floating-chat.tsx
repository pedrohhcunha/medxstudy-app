import { useCallback, useEffect, useMemo, useRef } from 'react';
import { ChatBar, type ChatMessageInput } from './chat-interface/chat-bar';
import {
  MessageBubble,
  StreamingMessage,
} from './chat-interface/message-bubble';
import { useChatStream } from '../hooks/use-chat-stream';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import {
  ArrowDown01Icon,
  BubbleChatSpark01Icon,
  SparklesIcon,
  Calendar01Icon,
  Cancel01Icon,
  PlusSignIcon,
  Activity01Icon,
  HelpSquareIcon,
} from 'hugeicons-react';
import { cn } from '@/lib/utils';
import { useChatSessions } from '../api/get-chat-sessions';
import { ChatMode, UserStatus, type Message } from '@/types/api';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Spinner } from '@/components/ui/spinner';
import { formatDayLabel, groupChatsByDay } from './chat-session-panel/utils';
import { sortGroupKeys } from '@/features/notes/components/note-session-panel/utils';
import { parseISO } from 'date-fns';
import {
  needsSubscriptionRedirect,
  useSubscriptionStatus,
} from '@/lib/subscription';
import { useUser } from '@/lib/auth';
import { useLocation, useParams } from 'react-router';
import { useAISidebarStore } from '../stores/ai-sidebar-store';
import { useGetNote } from '@/features/notes/api/use-get-note';

const SUGGESTIONS = [
  {
    id: 's1',
    icon: Activity01Icon,
    label: 'Check-up de evolução',
    description: 'Veja sua evolução recente e o que revisar',
    prompt: 'Faça um check-up da minha evolução no estudo.',
  },
  {
    id: 's2',
    icon: SparklesIcon,
    label: 'Próximo passo',
    description: 'O que o DNX recomenda estudar agora',
    prompt: 'Com base no meu progresso, qual é o próximo passo de estudo?',
  },
  {
    id: 's3',
    icon: Calendar01Icon,
    label: 'Minha agenda',
    description: 'Veja seus compromissos da semana',
    prompt: 'Quais meus compromissos esta semana?',
  },
  {
    id: 's4',
    icon: HelpSquareIcon,
    label: 'Ajuda com a plataforma',
    description: 'Tire dúvidas sobre o MedXStudy',
    prompt: 'Tenho uma dúvida sobre como usar a plataforma.',
  },
];

type PageContext = {
  label: string;
  colorClass: string;
};

const ContextBanner = () => {
  const { pathname } = useLocation();
  const { noteId, sessionId: urlSessionId } = useParams<{
    noteId?: string;
    sessionId?: string;
    mode?: string;
    studentId?: string;
  }>();

  const pageContext = useMemo((): PageContext | null => {
    if (pathname.includes('/chat/think'))
      return { label: 'Think', colorClass: 'bg-purple-500/15 text-purple-400' };
    if (pathname.includes('/chat/test'))
      return { label: 'Test', colorClass: 'bg-amber-500/15 text-amber-400' };
    if (pathname.includes('/chat/sim'))
      return { label: 'Sim', colorClass: 'bg-green-500/15 text-green-400' };
    if (pathname.includes('/notes'))
      return { label: 'Resumos', colorClass: 'bg-primary/10 text-primary' };
    if (pathname.includes('/schedule'))
      return { label: 'Agenda', colorClass: 'bg-primary/10 text-primary' };
    if (pathname.includes('/support'))
      return {
        label: 'Suporte',
        colorClass: 'bg-muted/60 text-muted-foreground',
      };
    if (pathname.includes('/settings'))
      return {
        label: 'Configurações',
        colorClass: 'bg-muted/60 text-muted-foreground',
      };
    return null;
  }, [pathname]);

  const studyChatMode = useMemo(() => {
    if (pathname.includes('/chat/think')) return ChatMode.THINK;
    if (pathname.includes('/chat/test')) return ChatMode.TEST;
    if (pathname.includes('/chat/sim')) return ChatMode.SIM;
    return null;
  }, [pathname]);

  const { data: note } = useGetNote(noteId);

  const { data: studySessions } = useChatSessions({
    mode: studyChatMode ?? ChatMode.DEFAULT,
    page: 1,
    limit: 50,
    queryConfig: { enabled: !!studyChatMode && !!urlSessionId },
  });

  const activeStudySessionTitle = useMemo(() => {
    if (!studySessions?.data || !urlSessionId) return null;
    return (
      studySessions.data.find((s) => s._id === urlSessionId)?.title ?? null
    );
  }, [studySessions?.data, urlSessionId]);

  if (!pageContext) return null;

  const itemLabel = note?.title ?? activeStudySessionTitle;

  return (
    <div className='px-3 pt-2 pb-1.5 flex items-center overflow-hidden shrink-0'>
      <span
        className={cn(
          'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium max-w-full overflow-hidden',
          pageContext.colorClass,
        )}
      >
        <span className='shrink-0'>{pageContext.label}</span>
        {itemLabel && (
          <>
            <span className='opacity-50 shrink-0'>›</span>
            <span className='truncate min-w-0'>{itemLabel}</span>
          </>
        )}
      </span>
    </div>
  );
};

const EmptyChat = ({
  handleSendMessage,
}: {
  handleSendMessage: (values: ChatMessageInput) => void;
}) => {
  const onQuickSend = (prompt: string) => {
    handleSendMessage({ message: prompt, notes: [], documents: [] });
  };

  return (
    <div className='flex flex-col items-center justify-center h-full px-4 pt-12 pb-4'>
      <div className='flex items-center justify-center h-12 w-12 rounded-2xl bg-primary/10 mb-5'>
        <BubbleChatSpark01Icon
          className='h-6 w-6 text-primary-lighter'
          strokeWidth={1.5}
        />
      </div>
      <h3 className='text-base font-semibold text-foreground mb-1'>
        Como posso ajudar?
      </h3>
      <p className='text-sm text-muted-foreground mb-8'>
        Pergunte qualquer coisa ao DNX
      </p>
      <div className='w-full space-y-2'>
        {SUGGESTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => onQuickSend(s.prompt)}
            className={cn(
              'cursor-pointer flex items-start gap-3 w-full text-left',
              'rounded-xl border border-border/40 bg-background/50',
              'px-4 py-3.5 min-h-[56px]',
              'transition-all duration-150',
              'hover:bg-background/80 hover:border-border/60',
              'active:scale-[0.98]',
            )}
          >
            <div className='flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 shrink-0 mt-0.5'>
              <s.icon className='h-4 w-4 text-primary-lighter' />
            </div>
            <div className='min-w-0'>
              <span className='text-sm font-medium text-foreground block'>
                {s.label}
              </span>
              <span className='text-xs text-muted-foreground block mt-0.5'>
                {s.description}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

type SidebarInnerProps = {
  sessions: ReturnType<typeof useChatSessions>['data'];
  isLoading: boolean;
  sessionId: string | undefined;
  setSessionId: (id: string) => void;
  sortedGroupKeys: string[];
  groupedChats: Record<string, { _id: string; title: string }[]>;
  clearChat: () => void;
  close: () => void;
  scrollViewportRef: React.RefObject<HTMLDivElement | null>;
  messages: Message[];
  handleSendMessage: (values: ChatMessageInput) => void;
  handleStopGeneration: () => void;
  handleEditMessage: (id: string, content: string) => void;
  handleReloadMessage: (id: string, details: string) => void;
  isStreaming: boolean;
  streamingContent: string | undefined;
};

const SidebarInner = ({
  sessions,
  isLoading,
  sessionId,
  setSessionId,
  sortedGroupKeys,
  groupedChats,
  clearChat,
  close,
  scrollViewportRef,
  messages,
  handleSendMessage,
  handleStopGeneration,
  handleEditMessage,
  handleReloadMessage,
  isStreaming,
  streamingContent,
}: SidebarInnerProps) => (
  <>
    {/* Header */}
    <div className='flex items-center justify-between px-4 py-3 border-b border-border/40 shrink-0'>
      <div className='flex items-center gap-3 min-w-0'>
        <div className='flex items-center justify-center h-7 w-7 rounded-lg bg-primary/15 shrink-0'>
          <SparklesIcon
            className='h-4 w-4 text-primary-lighter'
            strokeWidth={2}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            className='cursor-pointer bg-transparent text-sm gap-1.5 truncate max-w-[10rem] flex flex-row items-center text-foreground/80 hover:text-foreground transition-colors'
            aria-label='Conversas'
          >
            <span className='truncate font-medium'>
              {sessions?.data?.find((c) => c._id === sessionId)?.title ||
                'Nova conversa'}
            </span>
            <ArrowDown01Icon className='h-3.5 w-3.5 shrink-0 text-muted-foreground' />
            {isLoading && <Spinner className='h-3 w-3' />}
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={6} className='w-[15rem]'>
            {sortedGroupKeys.map((dayKey) => {
              const date = parseISO(dayKey);
              const dayLabel = formatDayLabel(date);
              return (
                <div key={dayKey}>
                  <DropdownMenuLabel className='text-muted-foreground'>
                    {dayLabel}
                  </DropdownMenuLabel>
                  <div className='space-y-0'>
                    {groupedChats[dayKey].map((session) => (
                      <DropdownMenuItem
                        key={session._id}
                        className='text-xs truncate'
                        onClick={() => setSessionId(session._id)}
                      >
                        {session.title}
                      </DropdownMenuItem>
                    ))}
                  </div>
                </div>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className='flex items-center gap-0.5'>
        <Button
          variant='ghost'
          size='icon'
          onClick={() => clearChat()}
          className='h-8 w-8 text-muted-foreground hover:text-foreground'
          title='Nova conversa'
        >
          <PlusSignIcon className='h-4 w-4' />
        </Button>
        <Button
          variant='ghost'
          size='icon'
          onClick={close}
          className='h-8 w-8 text-muted-foreground hover:text-foreground'
          title='Fechar'
        >
          <Cancel01Icon className='h-4 w-4' />
        </Button>
      </div>
    </div>

    {/* Messages */}
    <ScrollArea
      viewportRef={scrollViewportRef}
      className='flex-1 min-h-0'
      viewportClassName='overflow-y-auto overscroll-contain [&>div]:!block [&>div]:!w-full [&>div]:!min-w-0'
    >
      <div className='w-full min-w-0 p-4 space-y-3'>
        {messages.length === 0 && !isStreaming && (
          <EmptyChat handleSendMessage={handleSendMessage} />
        )}
        {messages.map((m, index) => (
          <MessageBubble
            key={m._id}
            {...m}
            layout='floating'
            onEditMessage={handleEditMessage}
            reloadMessage={handleReloadMessage}
            sendMessage={handleSendMessage}
            isLast={index === messages.length - 1}
          />
        ))}
        {isStreaming && <StreamingMessage content={streamingContent} />}
      </div>
    </ScrollArea>

    {/* Context banner + Input bar */}
    <div className='border-t border-border/40 shrink-0'>
      <ContextBanner />
      <div className='px-3 pt-2 pb-safe'>
        <ChatBar
          placeholder='Pergunte algo...'
          handleSendMessage={handleSendMessage}
          disabled={isStreaming}
          isStreaming={isStreaming}
          onStopGeneration={handleStopGeneration}
        />
      </div>
    </div>
  </>
);

export const AISidebar = () => {
  const { data: user } = useUser();
  const { pathname } = useLocation();
  const { isOpen, close, pendingPrompt, clearPendingPrompt } =
    useAISidebarStore();
  const touchStartX = useRef<number | null>(null);

  const { data: sessions, isLoading } = useChatSessions({
    mode: ChatMode.DEFAULT,
    page: 1,
    limit: 10,
  });
  const subscription = useSubscriptionStatus(user ?? undefined);
  const needRedirect = needsSubscriptionRedirect(subscription);

  const {
    scrollViewportRef,
    messages,
    sessionId,
    setSessionId,
    isStreaming,
    streamingContent,
    handleSendMessage,
    handleStopGeneration,
    handleEditMessage,
    handleReloadMessage,
    clearChat,
  } = useChatStream({
    shouldNavigate: false,
    context: 'dnx',
    syncWithRouteSession: false,
    currentMode: ChatMode.DEFAULT,
  });

  const groupedChats = useMemo(() => {
    if (!sessions?.data) return {};
    return groupChatsByDay(sessions.data);
  }, [sessions?.data]);

  const sortedGroupKeys = useMemo(() => {
    return sortGroupKeys(Object.keys(groupedChats));
  }, [groupedChats]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) close();
      if ((e.metaKey || e.ctrlKey) && e.key === 'j') {
        e.preventDefault();
        useAISidebarStore.getState().toggle();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, close]);

  useEffect(() => {
    if (pathname.includes('onboarding') || pathname.includes('chat/default')) {
      close();
    }
  }, [pathname, close]);

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      const timer = setTimeout(() => {
        handleSendMessage({ message: pendingPrompt, notes: [], documents: [] });
        clearPendingPrompt();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, pendingPrompt, handleSendMessage, clearPendingPrompt]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isOpen && isMobile) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX.current === null) return;
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      if (deltaX > 80) close();
      touchStartX.current = null;
    },
    [close],
  );

  const shouldHide =
    pathname.includes('onboarding') ||
    needRedirect ||
    user?.status === UserStatus.ONBOARDING_STARTED;

  if (shouldHide) return null;

  const innerProps: SidebarInnerProps = {
    sessions,
    isLoading,
    sessionId,
    setSessionId,
    sortedGroupKeys,
    groupedChats: groupedChats as Record<
      string,
      { _id: string; title: string }[]
    >,
    clearChat,
    close,
    scrollViewportRef,
    messages,
    handleSendMessage,
    handleStopGeneration,
    handleEditMessage,
    handleReloadMessage,
    isStreaming,
    streamingContent,
  };

  return (
    <>
      {/* ── MOBILE: full-screen fixed overlay ── */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/50 md:hidden transition-opacity duration-300',
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none',
        )}
        onClick={close}
      />
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={cn(
          'fixed inset-0 z-50 flex flex-col md:hidden',
          'bg-background',
          'transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        aria-live='polite'
      >
        <SidebarInner {...innerProps} />
      </div>

      {/* ── DESKTOP: in-flow flex column, pushes content ── */}
      <div
        className={cn(
          'hidden md:flex flex-col shrink-0 overflow-hidden h-full',
          'bg-background',
          'transition-[width] duration-300 ease-in-out',
          isOpen ? 'w-[400px] border-l border-border/40' : 'w-0',
        )}
        aria-live='polite'
      >
        <div className='w-[400px] flex flex-col h-full'>
          <SidebarInner {...innerProps} />
        </div>
      </div>
    </>
  );
};

export default AISidebar;
