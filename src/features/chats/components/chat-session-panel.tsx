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
import { ScreenTitleChip } from '@/components/layouts/screen-title-chip';
import { Cancel01Icon, PlusSignIcon } from 'hugeicons-react';
import { getChatModeMeta } from '../chat-mode-config';
import { useSessionsPanelStore } from '../stores/sessions-panel-store';
import { useDNXChatStore } from '../stores/dnx-chat-store';
import { useDNXMessageStore } from '../stores/dnx-message-store';
import { useDNXStreamingStore } from '../stores/dnx-streaming-store';
import { useStreamingStore } from '../stores/streaming-store';

export default function ChatSessionsPanel() {
  const { data: user } = useUser();
  const navigate = useNavigate();
  const { search, setSearch, debouncedSearch } = useChatSearch();
  const { sessionId, mode } = useParams();
  const closePanel = useSessionsPanelStore((s) => s.close);
  const dnxSessionId = useDNXChatStore((s) => s.sessionId);
  const dnxSetSessionId = useDNXChatStore((s) => s.setSessionId);
  const dnxSetSuggestiveRedirect = useDNXChatStore(
    (s) => s.setSuggestiveRedirect,
  );
  const dnxClearMessages = useDNXMessageStore((s) => s.clearMessages);
  const dnxClearSessionStreaming = useDNXStreamingStore(
    (s) => s.clearSessionStreaming,
  );
  const dnxSessionStreaming = useDNXStreamingStore((s) => s.sessionStreaming);
  const mainSessionStreaming = useStreamingStore((s) => s.sessionStreaming);

  const config = getChatModeMeta(mode);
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
  const streamingSessionIds = useMemo(() => {
    const sourceStreaming =
      mode === ChatMode.DEFAULT ? dnxSessionStreaming : mainSessionStreaming;

    return new Set(
      Object.entries(sourceStreaming)
        .filter(([, streamingState]) => streamingState.isStreaming)
        .map(([sessionKey]) => sessionKey),
    );
  }, [dnxSessionStreaming, mainSessionStreaming, mode]);

  const handleNewChat = () => {
    if (mode === ChatMode.DEFAULT) {
      const activeDNXSessionKey = sessionId ?? dnxSessionId;

      if (activeDNXSessionKey) {
        dnxClearMessages(activeDNXSessionKey);
        dnxClearSessionStreaming(activeDNXSessionKey);
      }
      dnxSetSessionId(undefined);
      dnxSetSuggestiveRedirect(undefined);
    }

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
    <div className='flex flex-col h-full w-67.5 shrink-0'>
      <div className='flex items-center justify-between px-4 pt-4 pb-2'>
        <ScreenTitleChip
          label={config.label}
          icon={ModeIcon}
          iconClassName='bg-primary/10 text-primary'
        />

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

        {isError && (
          <EmptyState
            message='Erro ao carregar'
            description='Tente recarregar a página'
            variant='error'
          />
        )}

        {!sessions?.data?.length && !isLoading && !isError && (
          <EmptyState
            message='Nenhum chat'
            description='Inicie uma nova conversa com o botão +'
          />
        )}

        {sortedGroupKeys.map((dayKey) => (
          <ChatSessionGroup
            key={dayKey}
            dayKey={dayKey}
            sessions={groupedChats[dayKey]}
            onSessionClick={handleSessionClick}
            activeSessionId={sessionId}
            streamingSessionIds={streamingSessionIds}
          />
        ))}
      </div>
    </div>
  );
}
