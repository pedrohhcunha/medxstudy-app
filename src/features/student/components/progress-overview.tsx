import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  ArrowUpRight01Icon as TrendingUp01Icon,
  Clock01Icon,
  BookOpen02Icon,
  Message01Icon,
} from 'hugeicons-react';

export function ProgressOverview() {
  const stats = [
    {
      label: 'Chats Iniciados',
      value: '142',
      icon: Message01Icon,
      color: 'text-primary',
    },
    {
      label: 'Resumos Criados',
      value: '87',
      icon: BookOpen02Icon,
      color: 'text-success',
    },
    {
      label: 'Horas de Estudo',
      value: '234h',
      icon: Clock01Icon,
      color: 'text-alert',
    },
    {
      label: 'Progresso Geral',
      value: '68%',
      icon: TrendingUp01Icon,
      color: 'text-primary',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold'>
          Visão Geral do Progresso
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
          {stats.map((stat, index) => (
            <div key={index} className='flex flex-col items-center text-center'>
              <stat.icon className={`h-6 w-6 mb-2 ${stat.color}`} />
              <p className='text-2xl font-bold'>{stat.value}</p>
              <p className='text-xs text-muted-foreground mt-1'>{stat.label}</p>
            </div>
          ))}
        </div>
        <div className='mt-6'>
          <div className='flex justify-between text-sm mb-2'>
            <span className='text-muted-foreground'>Progresso Geral</span>
            <span className='font-medium'>68%</span>
          </div>
          <Progress value={68} className='h-2' />
        </div>
      </CardContent>
    </Card>
  );
}
