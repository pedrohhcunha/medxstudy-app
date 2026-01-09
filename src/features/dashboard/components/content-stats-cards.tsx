'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AiChat02Icon,
  Note02Icon,
  Calendar03Icon,
  UserIcon,
} from 'hugeicons-react';
import type { ContentStats } from '../api/get-dashboard-stats';

interface ContentStatsCardsProps {
  data: ContentStats;
  isLoading?: boolean;
}

export function ContentStatsCards({ data, isLoading }: ContentStatsCardsProps) {
  if (isLoading) {
    return (
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {[1, 2, 3].map((i) => (
          <Card key={i} className='animate-pulse'>
            <CardHeader>
              <div className='h-5 w-32 bg-muted rounded' />
            </CardHeader>
            <CardContent>
              <div className='h-8 w-24 bg-muted rounded mb-4' />
              <div className='space-y-2'>
                <div className='h-3 w-full bg-muted rounded' />
                <div className='h-3 w-full bg-muted rounded' />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const stats = [
    {
      title: 'Chats Criados',
      total: data.totalChats,
      average: data.averageChatsPerUser,
      icon: AiChat02Icon,
      color: 'text-blue-600 dark:text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
    },
    {
      title: 'Notas Criadas',
      total: data.totalNotes,
      average: data.averageNotesPerUser,
      icon: Note02Icon,
      color: 'text-purple-600 dark:text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
    },
    {
      title: 'Itens de Agenda',
      total: data.totalAgendaItems,
      average: data.averageAgendaPerUser,
      icon: Calendar03Icon,
      color: 'text-emerald-600 dark:text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
    },
  ];

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.title}
            className={`border-none bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm hover:shadow-lg transition-all duration-300`}
          >
            <CardHeader className='pb-3'>
              <div className='flex items-center gap-3'>
                <div
                  className={`h-12 w-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}
                >
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <CardTitle className='text-base'>{stat.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                <div>
                  <div className='text-3xl font-bold mb-1'>
                    {stat.total.toLocaleString()}
                  </div>
                  <p className='text-xs text-muted-foreground'>
                    Total criado na plataforma
                  </p>
                </div>

                <div className={`pt-4 border-t ${stat.borderColor}`}>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                      <UserIcon className='h-4 w-4 text-muted-foreground' />
                      <span className='text-xs text-muted-foreground'>
                        Média por usuário
                      </span>
                    </div>
                    <span className={`text-lg font-bold ${stat.color}`}>
                      {stat.average.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
