import { useEffect, useMemo, useState } from 'react';
import { ChatBar } from './chat-interface/chat-bar';
import {
  MessageBubble,
  StreamingMessage,
} from './chat-interface/message-bubble';
import { RedirectBubble } from './chat-interface/redirect-bubble';
import { useChatStream } from '../hooks/use-chat-stream';
import { useStreamingStore } from '../stores/streaming-store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import {
  ArrowDown01Icon,
  Cancel01Icon,
  Chat01Icon,
  File01Icon,
  Notebook01Icon,
} from 'hugeicons-react';
import { cn } from '@/lib/utils';
import { useChatSessions } from '../api/get-chat-sessions';
import { ChatMode } from '@/types/api';

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { useChatStore } from '../stores/chat-store';
import { Spinner } from '@/components/ui/spinner';
import { formatDayLabel, groupChatsByDay } from './chat-session-panel/utils';
import { sortGroupKeys } from '@/features/notes/components/note-session-panel/utils';
import { parseISO } from 'date-fns';
import {
  needsSubscriptionRedirect,
  useSubscriptionStatus,
} from '@/lib/subscription';
import { useUser } from '@/lib/auth';
import { useLocation } from 'react-router';

export const FloatingChat = () => {
  const { data: user } = useUser();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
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
    handleSendMessage,
    handleEditMessage,
    handleReloadMessage,
    clearChat,
  } = useChatStream({ shouldNavigate: false });
  const { sessionId, setSessionId } = useChatStore();
  const { isStreaming, streamingContent } = useStreamingStore();

  const groupedChats = useMemo(() => {
    if (!sessions?.data) return {};
    return groupChatsByDay(sessions.data);
  }, [sessions?.data]);

  const sortedGroupKeys = useMemo(() => {
    return sortGroupKeys(Object.keys(groupedChats));
  }, [groupedChats]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    clearChat();
  }, [open]);

  useEffect(() => {
    if (pathname.includes('chat') || pathname.includes('onboarding')) {
      setOpen(false);
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, [pathname]);

  if (!visible || needRedirect) return null;

  return (
    <div className='fixed right-6 bottom-6 z-50' aria-live='polite'>
      <div
        className={cn(
          'rounded-2xl border border-border/50 shadow-xl overflow-hidden transition-all duration-200 ease-in-out',
          open
            ? 'w-96 h-[520px] bg-popover'
            : 'w-14 h-14 bg-primary text-primary-foreground',
        )}
      >
        {!open ? (
          <div
            onClick={() => setOpen(true)}
            className='w-14 h-14 rounded-full flex items-center justify-center'
          >
            <Chat01Icon className='h-6 w-6 text-white' />
          </div>
        ) : (
          <div className='flex flex-col w-96 h-[520px] text-xs'>
            <div className='flex items-center justify-between px-3 py-2 border-b border-border/40 bg-primary/15'>
              <div className='flex items-center gap-2 min-w-0'>
                <Chat01Icon className='h-6 w-6 text-foreground' />
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className='bg-transparent text-[15px] gap-1 ml-1 truncate max-w-[12rem] flex flex-row items-start'
                    aria-label='Conversas'
                  >
                    <ArrowDown01Icon className='h-4 w-4' />
                    {sessions?.data?.find((c) => c._id === sessionId)?.title ||
                      'Conversas'}
                    {isLoading && <Spinner className='h-4 w-4' />}
                  </DropdownMenuTrigger>
                  <DropdownMenuContent sideOffset={6} className='w-[15rem]'>
                    {sortedGroupKeys.map((dayKey) => {
                      const date = parseISO(dayKey);
                      const dayLabel = formatDayLabel(date);
                      return (
                        <div key={dayKey}>
                          <DropdownMenuLabel
                            className='text-muted-foreground'
                            key={dayKey}
                          >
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

              <div className='flex items-center gap-2'>
                <Button
                  variant='ghost'
                  size='icon'
                  onClick={() => clearChat()}
                  className='h-8 w-8'
                >
                  <Notebook01Icon className='h-5 w-5' />
                </Button>

                <Button
                  variant='ghost'
                  size='icon'
                  onClick={() => setOpen(false)}
                  className='h-8 w-8'
                >
                  <Cancel01Icon className='h-5 w-5' />
                </Button>
              </div>
            </div>

            <ScrollArea
              viewportRef={scrollViewportRef}
              className='flex-1 overflow-y-auto h-full'
            >
              <div className='p-3 space-y-3'>
                {messages.length === 0 && !isStreaming && (
                  <EmptyChat handleSendMessage={handleSendMessage} />
                )}
                {messages.map((m) => (
                  <MessageBubble
                    key={m._id}
                    {...m}
                    onEditMessage={handleEditMessage}
                    reloadMessage={handleReloadMessage}
                  />
                ))}
                {isStreaming && <StreamingMessage content={streamingContent} />}
                {!isStreaming && <RedirectBubble className='mt-2' />}
              </div>
            </ScrollArea>

            <div className='border-t border-border/40 p-3 bg-primary/15'>
              <ChatBar
                placeholder='Converse com DNX'
                handleSendMessage={handleSendMessage}
                disabled={isStreaming}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const EmptyChat = ({ handleSendMessage }: { handleSendMessage: any }) => {
  const suggestions = [
    {
      id: 's1',
      icon: <File01Icon className='h-4 w-4 text-muted-foreground' />,
      label: 'Listar agenda',
      prompt: 'Quais meus compromissos esta semana',
    },
    {
      id: 's2',
      icon: <File01Icon className='h-4 w-4 text-muted-foreground' />,
      label: 'Informações sobre a página atual',
      prompt: 'Quais são as informações sobre a página atual?',
    },
    // {
    //   id: 's3',
    //   icon: <File01Icon className='h-4 w-4 text-muted-foreground' />,
    //   label: 'Analyze',
    //   prompt: 'Analise e extraia os principais pontos.',
    // },
  ];

  const onQuickSend = async (prompt: string) => {
    await handleSendMessage({ message: prompt, notes: [], documents: [] });
  };

  return (
    <div className='flex flex-col justify-center w-full h-full gap-3 p-2 mt-6'>
      <h3 className='text-lg font-semibold'>O que eu posso fazer por você?</h3>

      <div className='w-full'>
        <div className='flex flex-col items-start gap-2'>
          {suggestions.map((s) => (
            <button
              key={s.id}
              onClick={() => onQuickSend(s.prompt)}
              className='text-sm py-1 rounded-md transition-colors w-full'
            >
              <div className='flex items-center gap-2'>
                {s.icon}
                <span className='text-sm text-muted-foreground'>{s.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloatingChat;
