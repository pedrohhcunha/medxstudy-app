'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { UserAdd01Icon } from 'hugeicons-react';
import type { RecentUser } from '../api/get-dashboard-stats';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface RecentUsersCardProps {
  users: RecentUser[];
  isLoading?: boolean;
}

export function RecentUsersCard({ users, isLoading }: RecentUsersCardProps) {
  if (isLoading) {
    return (
      <Card className='animate-pulse'>
        <CardHeader>
          <div className='h-5 w-40 bg-muted rounded' />
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className='flex items-center gap-3'>
                <div className='h-10 w-10 bg-muted rounded-full' />
                <div className='flex-1 space-y-2'>
                  <div className='h-4 w-32 bg-muted rounded' />
                  <div className='h-3 w-48 bg-muted rounded' />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const planColors: Record<string, string> = {
    Básico:
      'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20',
    Premium:
      'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
    Enterprise:
      'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20',
  };

  return (
    <Card className='border-none bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm'>
      <CardHeader className='pb-3'>
        <div className='flex items-center gap-2'>
          <div className='h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center'>
            <UserAdd01Icon className='h-5 w-5 text-primary' />
          </div>
          <CardTitle className='text-lg'>Usuários Recentes</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {users.map((user) => {
            const initials = user.fullName
              .split(' ')
              .map((n) => n[0])
              .join('')
              .toUpperCase()
              .slice(0, 2);

            return (
              <div
                key={user._id}
                className='flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors'
              >
                <Avatar className='h-10 w-10 border-2 border-background'>
                  <AvatarFallback className='bg-gradient-to-br from-primary/20 to-primary/5 text-primary font-semibold'>
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <div className='flex-1 min-w-0'>
                  <p className='text-sm font-medium truncate'>
                    {user.fullName}
                  </p>
                  <p className='text-xs text-muted-foreground truncate'>
                    {user.email}
                  </p>
                </div>

                <div className='flex flex-col items-end gap-1'>
                  {user.plan && (
                    <Badge
                      variant='outline'
                      className={`text-xs ${planColors[user.plan] || planColors['Básico']}`}
                    >
                      {user.plan}
                    </Badge>
                  )}
                  <span className='text-xs text-muted-foreground'>
                    {formatDistanceToNow(new Date(user.createdAt), {
                      addSuffix: true,
                      locale: ptBR,
                    })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
