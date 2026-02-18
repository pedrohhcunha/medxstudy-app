import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useChatSessions } from '../api/get-chat-sessions';
import { ChatSessionGroup } from './chat-session-panel/chat-session-group';
import { ChatSessionsLoading } from './chat-session-panel/chat-sessions-loading';
import { EmptyState } from './chat-session-panel/empty-state';
import { NewChatButton } from './chat-session-panel/new-chat-button';
import { SearchInput } from './chat-session-panel/search-input';
import { useChatSearch } from './chat-session-panel/use-chat-search';
import { groupChatsByDay, sortGroupKeys } from './chat-session-panel/utils';
import type { ChatMode, ChatSession } from '@/types/api';

export default function ChatSessionsPanel() {
  const { data: user } = useUser();
  const navigate = useNavigate();
  const { search, setSearch, debouncedSearch } = useChatSearch();
  const { sessionId, mode } = useParams();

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
    <div className='flex flex-col h-full border-r border-border/40 p-4 gap-4 w-67.5 shrink-0'>
      <div className='flex gap-2'>
        <SearchInput value={search} onChange={setSearch} />
        <NewChatButton onClick={handleNewChat} />
      </div>

      <div className='flex-1 overflow-y-auto'>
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
