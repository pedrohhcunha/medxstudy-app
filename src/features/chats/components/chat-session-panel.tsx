import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useChatSessions } from '../api/get-chat-sessions';
import { ChatSessionGroup } from './chat-session-panel/chat-session-group';
import { ChatSessionsLoading } from './chat-session-panel/chat-sessions-loading';
import { EmptyState } from './chat-session-panel/empty-state';
import { SearchInput } from './chat-session-panel/search-input';
import { useChatSearch } from './chat-session-panel/use-chat-search';
import { groupChatsByDay, sortGroupKeys } from './chat-session-panel/utils';
import { ChatMode, type ChatSession } from '@/types/api';
import { Button } from '@/components/ui/button';
import {
  BrainIcon,
  Cancel01Icon,
  Message01Icon,
  PlusSignIcon,
  TestTube01Icon,
  TextCheckIcon,
} from 'hugeicons-react';
import { useSessionsPanelStore } from '../stores/sessions-panel-store';

const MODE_CONFIG: Record<
  string,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  [ChatMode.THINK]: { label: 'Think', icon: BrainIcon },
  [ChatMode.TEST]: { label: 'Test', icon: TextCheckIcon },
  [ChatMode.SIM]: { label: 'Sim', icon: TestTube01Icon },
  [ChatMode.DEFAULT]: { label: 'DNX', icon: Message01Icon },
};

export default function ChatSessionsPanel() {
  const { data: user } = useUser();
  const navigate = useNavigate();
  const { search, setSearch, debouncedSearch } = useChatSearch();
  const { sessionId, mode } = useParams();
  const closePanel = useSessionsPanelStore((s) => s.close);

  const config = MODE_CONFIG[mode as string] ?? MODE_CONFIG[ChatMode.DEFAULT];
  const ModeIcon = config.icon;

  const {
    data: sessions,
    isLoading,
    isError,
  } = useChatSessions({
    search: debouncedSearch,
    mode: mode as ChatMode,
    page: 1,
    limit: 100,
  });

  const groupedChats = useMemo(() => {
    if (!sessions?.data) return {};
    return groupChatsByDay(sessions.data);
  }, [sessions?.data]);

  const sortedGroupKeys = useMemo(() => {
    return sortGroupKeys(Object.keys(groupedChats));
  }, [groupedChats]);

  const handleNewChat = () => {
    if (user?.role === 'STUDENT') {
      navigate(
        paths.student.chat.getHref(user!.studentId!._id, mode as ChatMode),
      );
    }
  };

  const handleSessionClick = (session: ChatSession) => {
    if (user?.studentId?._id) {
      navigate(
        paths.student.chat.getHref(
          user.studentId._id,
          session.mode,
          session._id,
        ),
      );
    }
  };

  return (
    <div className='flex flex-col h-full border-r border-border/40 w-67.5 shrink-0'>
      <div className='flex items-center justify-between px-4 pt-4 pb-2'>
        <div className='flex items-center gap-2 min-w-0'>
          <div className='flex items-center justify-center h-7 w-7 rounded-lg bg-primary/10 shrink-0'>
            <ModeIcon className='h-4 w-4 text-primary' />
          </div>
          <span className='text-sm font-semibold text-foreground truncate'>
            {config.label}
          </span>
        </div>

        <div className='flex items-center gap-0.5'>
          <Button
            variant='ghost'
            size='icon'
            onClick={handleNewChat}
            className='h-7 w-7 text-muted-foreground hover:text-foreground'
            title='Novo chat'
          >
            <PlusSignIcon className='h-4 w-4' />
          </Button>
          <Button
            variant='ghost'
            size='icon'
            onClick={closePanel}
            className='h-7 w-7 text-muted-foreground hover:text-foreground'
            title='Fechar painel'
          >
            <Cancel01Icon className='h-3.5 w-3.5' />
          </Button>
        </div>
      </div>

      <div className='px-4 pb-3 pt-1'>
        <SearchInput value={search} onChange={setSearch} />
      </div>

      <div className='flex-1 overflow-y-auto px-2 pb-4'>
        {isLoading && <ChatSessionsLoading />}

        {isError && <EmptyState message='Erro ao carregar' variant='error' />}

        {!sessions?.data?.length && !isLoading && (
          <EmptyState message='Nenhum registro de chat' />
        )}

        {sortedGroupKeys.map((dayKey) => (
          <ChatSessionGroup
            key={dayKey}
            dayKey={dayKey}
            sessions={groupedChats[dayKey]}
            onSessionClick={handleSessionClick}
            activeSessionId={sessionId}
          />
        ))}
      </div>
    </div>
  );
}
