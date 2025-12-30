import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, MessageSquare, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

type ActivityItem = {
  type: 'chat' | 'note';
  title: string;
  description: string;
  time: string;
};

export function RecentActivity() {
  const activities: ActivityItem[] = [
    {
      type: 'chat',
      title: 'Sessão de Chat sobre Cardiologia',
      description: 'Discussão sobre arritmias cardíacas',
      time: 'Há 2 horas',
    },
    {
      type: 'note',
      title: 'Nota: Fisiopatologia do IAM',
      description: 'Revisão dos conceitos fundamentais',
      time: 'Há 5 horas',
    },
    {
      type: 'chat',
      title: 'Chat sobre Farmacologia',
      description: 'Betabloqueadores e suas indicações',
      time: 'Ontem',
    },
    {
      type: 'note',
      title: 'Nota: Protocolo de Atendimento',
      description: 'Emergências cardiovasculares',
      time: 'Há 2 dias',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <Activity className='h-5 w-5' />
          Atividade Recente
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {activities.map((activity, index) => (
            <div
              key={index}
              className='flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors'
            >
              <div
                className={cn(
                  'p-2 rounded-md',
                  activity.type === 'chat'
                    ? 'bg-primary/10 text-primary'
                    : 'bg-success/10 text-success',
                )}
              >
                {activity.type === 'chat' ? (
                  <MessageSquare className='h-4 w-4' />
                ) : (
                  <FileText className='h-4 w-4' />
                )}
              </div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-medium truncate'>{activity.title}</p>
                <p className='text-xs text-muted-foreground truncate'>
                  {activity.description}
                </p>
                <p className='text-xs text-muted-foreground mt-1'>
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
