import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Message01Icon } from 'hugeicons-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useStudentDashboard } from '../api/get-student-dashboard';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useNavigate } from 'react-router';
import { useUser } from '@/lib/auth';
import { paths } from '@/config/paths';
import { ChatMode } from '@/types/api';

export function RecentChats() {
  const { data, isLoading, isError } = useStudentDashboard();
  const { data: user } = useUser();
  const navigate = useNavigate();

  const chats = data?.data?.recentChats ?? [];

  return (
    <Card className='h-full flex flex-col'>
      <CardHeader className='flex-shrink-0'>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <Message01Icon className='h-5 w-5' />
          Últimos Chats
        </CardTitle>
      </CardHeader>
      <CardContent className='flex-1 flex flex-col min-h-0'>
        {isLoading ? (
          <div className='space-y-3'>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className='flex items-start gap-3 p-3'>
                <Skeleton className='h-8 w-8 rounded-md' />
                <div className='flex-1 space-y-2'>
                  <Skeleton className='h-4 w-3/4' />
                  <Skeleton className='h-3 w-full' />
                  <Skeleton className='h-3 w-20' />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className='text-center py-6 text-muted-foreground'>
            <p className='text-sm'>Erro ao carregar chats</p>
          </div>
        ) : chats.length === 0 ? (
          <div className='flex-1 flex items-center justify-center text-center text-muted-foreground'>
            <p className='text-sm'>Nenhum chat iniciado ainda</p>
          </div>
        ) : (
          <div className='space-y-3 overflow-y-auto pr-1'>
            {chats.map((chat) => (
              <div
                key={chat._id}
                className='flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer'
                onClick={() => {
                  if (user?.studentId?._id) {
                    navigate(
                      paths.student.chat.getHref(
                        user.studentId._id,
                        ChatMode.DEFAULT,
                        chat._id,
                      ),
                    );
                  }
                }}
              >
                <div className='flex-shrink-0 p-2 rounded-md bg-primary/10 text-primary'>
                  <Message01Icon className='h-4 w-4' />
                </div>
                <div className='flex-1 min-w-0'>
                  <p className='text-sm font-medium truncate'>{chat.title}</p>
                  <p className='text-xs text-muted-foreground truncate'>
                    {chat.lastMessage || 'Sem mensagens'}
                  </p>
                  <p className='text-xs text-muted-foreground mt-1'>
                    {formatDistanceToNow(new Date(chat.updatedAt), {
                      addSuffix: true,
                      locale: ptBR,
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
