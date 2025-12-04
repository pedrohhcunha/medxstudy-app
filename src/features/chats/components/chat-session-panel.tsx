import logo from '@/assets/images/medx.png';
import { Input } from '@/components/ui/input';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { cn } from '@/lib/utils';
import type { ChatSession } from '@/types/api';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useChatSessions } from '../api/get-chat-sessions';

type GroupedChats = {
  [key: string]: ChatSession[];
};

const formatDayLabel = (date: Date): string => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const dateToCheck = new Date(date);
  dateToCheck.setHours(0, 0, 0, 0);

  if (dateToCheck.getTime() === today.getTime()) {
    return 'Hoje';
  }

  if (dateToCheck.getTime() === yesterday.getTime()) {
    return 'Ontem';
  }

  const day = date.getDate();
  const month = date.toLocaleDateString('pt-BR', { month: 'long' });
  return `${day} de ${month.charAt(0).toUpperCase() + month.slice(1)}`;
};

const groupChatsByDay = (chats: ChatSession[]): GroupedChats => {
  const grouped: GroupedChats = {};

  chats.forEach((chat) => {
    const date = new Date(chat.createdAt);
    const dayKey = date.toDateString();

    if (!grouped[dayKey]) {
      grouped[dayKey] = [];
    }

    grouped[dayKey].push(chat);
  });

  // Sort chats within each day by creation date (newest first)
  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  });

  return grouped;
};

const sortGroupKeys = (keys: string[]): string[] => {
  return keys.sort((a, b) => {
    const dateA = new Date(a);
    const dateB = new Date(b);
    return dateB.getTime() - dateA.getTime();
  });
};

export default function ChatSessionsPanel() {
  const { data: user } = useUser();
  const [search, setSearch] = useState('');
  const {
    data: sessions,
    isLoading,
    isError,
  } = useChatSessions({
    search,
    page: 1,
    limit: 100, // Fetch more chats for the sidebar
  });
  const navigate = useNavigate();

  const filteredSessions = useMemo(() => {
    if (!sessions?.data) return [];

    if (!search.trim()) {
      return sessions.data;
    }

    const searchLower = search.toLowerCase();
    return sessions.data.filter((session) =>
      session.title.toLowerCase().includes(searchLower)
    );
  }, [sessions?.data, search]);

  const groupedChats = useMemo(() => {
    return groupChatsByDay(filteredSessions);
  }, [filteredSessions]);

  const sortedGroupKeys = useMemo(() => {
    return sortGroupKeys(Object.keys(groupedChats));
  }, [groupedChats]);

  return (
    <div className='flex flex-col h-full border-r p-4 gap-4 w-[270px]'>
      <h3>Chats</h3>
      <Input
        value={search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearch(e.target.value)
        }
        placeholder='Pesquisar'
        className='border rounded p-2 w-full'
      />

      <div className='flex-1 overflow-y-auto'>
        {isLoading && (
          <div className='p-4 text-sm text-muted-foreground text-center'>
            Carregando...
          </div>
        )}

        {isError && (
          <div className='p-4 text-sm text-destructive text-center'>
            Erro ao carregar
          </div>
        )}

        {!filteredSessions.length && !isLoading && (
          <div className='p-4 text-sm text-muted-foreground text-center'>
            Nenhum registro de chat
          </div>
        )}

        {sortedGroupKeys.map((dayKey) => {
          const chats = groupedChats[dayKey];
          const date = new Date(dayKey);
          const dayLabel = formatDayLabel(date);

          return (
            <div key={dayKey} className='mb-2 first:mt-0'>
              <div className='px-2 py-1 text-xs font-medium text-muted-foreground uppercase tracking-wide'>
                {dayLabel}
              </div>
              <div className='space-y-0'>
                {chats.map((session) => {
                  return (
                    <div
                      key={session._id}
                      onClick={() => {
                        navigate(
                          paths.student.chatSession.getHref(
                            user!.studentId!._id,
                            session._id
                          )
                        );
                      }}
                      className={cn(
                        'px-2 py-1 cursor-pointer hover:bg-muted/50 transition-colors',
                        'flex items-center gap-2 group'
                      )}
                    >
                      <div className='flex-shrink-0 w-7 h-7 rounded-md bg-gradient-to-r from-gray-600/40 to-gray-900/40 flex items-center justify-center overflow-hidden transition-all'>
                        <img
                          src={logo}
                          alt='MedX'
                          className='w-3 h-3 object-contain'
                          style={{
                            filter: 'brightness(20) saturate(20%)',
                            opacity: 0.4,
                          }}
                        />
                      </div>
                      <div className='flex-1 min-w-0'>
                        <p className='text-sm text-muted-foreground truncate leading-tight'>
                          {session.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
