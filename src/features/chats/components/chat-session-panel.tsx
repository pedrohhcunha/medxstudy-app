import logo from '@/assets/images/medx.png';
import { Input } from '@/components/ui/input';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { cn } from '@/lib/utils';
import type { ChatSession } from '@/types/api';
import {
  compareDesc,
  format,
  isToday,
  isYesterday,
  parse,
  parseISO,
  startOfDay,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useChatSessions } from '../api/get-chat-sessions';

type GroupedChats = {
  [key: string]: ChatSession[];
};

const formatDayLabel = (date: Date): string => {
  const dateToCheck = startOfDay(date);

  if (isToday(dateToCheck)) {
    return 'Hoje';
  }

  if (isYesterday(dateToCheck)) {
    return 'Ontem';
  }

  return format(dateToCheck, "d 'de' MMMM", { locale: ptBR });
};

const groupChatsByDay = (chats: ChatSession[]): GroupedChats => {
  const grouped: GroupedChats = {};

  chats.forEach((chat) => {
    const date = parseISO(chat.createdAt);
    const dayKey = format(startOfDay(date), 'yyyy-MM-dd');

    if (!grouped[dayKey]) {
      grouped[dayKey] = [];
    }

    grouped[dayKey].push(chat);
  });

  // Sort chats within each day by creation date (newest first)
  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => {
      return compareDesc(parseISO(a.createdAt), parseISO(b.createdAt));
    });
  });

  return grouped;
};

const sortGroupKeys = (keys: string[]): string[] => {
  return keys.sort((a, b) => {
    return compareDesc(
      parse(a, 'yyyy-MM-dd', new Date()),
      parse(b, 'yyyy-MM-dd', new Date())
    );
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

  const groupedChats = useMemo(() => {
    if (!sessions?.data) return {};
    return groupChatsByDay(sessions.data);
  }, [sessions?.data]);

  const sortedGroupKeys = useMemo(() => {
    return sortGroupKeys(Object.keys(groupedChats));
  }, [groupedChats]);

  return (
    <div className='flex flex-col h-full border-r p-4 gap-4 w-[270px] flex-shrink-0'>
      <h3 className='text-base font-semibold'>Chats</h3>
      <Input
        value={search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearch(e.target.value)
        }
        placeholder='Pesquisar'
        className='border rounded p-2 w-full h-9 flex-shrink-0'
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

        {!sessions?.data?.length && !isLoading && (
          <div className='p-4 text-sm text-muted-foreground text-center'>
            Nenhum registro de chat
          </div>
        )}

        {sortedGroupKeys.map((dayKey) => {
          const chats = groupedChats[dayKey];
          const date = parseISO(dayKey);
          const dayLabel = formatDayLabel(date);

          return (
            <div key={dayKey} className='mb-2 first:mt-0'>
              <div className='px-2 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide h-6 flex items-center flex-shrink-0'>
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
                        'px-2 py-1.5 cursor-pointer hover:bg-muted/50 transition-colors',
                        'flex items-center gap-2 group h-10 flex-shrink-0'
                      )}
                    >
                      <div className='flex-shrink-0 w-7 h-7 rounded-md bg-gradient-to-r from-gray-200/40 to-gray-300/40 dark:from-gray-600/40 dark:to-gray-900/40 flex items-center justify-center overflow-hidden transition-all'>
                        <img
                          src={logo}
                          alt='MedX'
                          className='w-3 h-3 object-contain chat-logo-filter opacity-40'
                        />
                      </div>
                      <div className='flex-1 min-w-0 max-w-[200px]'>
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
