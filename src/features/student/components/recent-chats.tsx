import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Message01Icon } from 'hugeicons-react';

type Chat = {
  title: string;
  description: string;
  time: string;
};

export function RecentChats() {
  const chats: Chat[] = [
    {
      title: 'Sessão sobre Cardiologia',
      description: 'Discussão sobre arritmias cardíacas',
      time: 'Há 2 horas',
    },
    {
      title: 'Farmacologia Aplicada',
      description: 'Betabloqueadores e suas indicações',
      time: 'Ontem',
    },
    {
      title: 'Neurologia Clínica',
      description: 'Avaliação de reflexos neurológicos',
      time: 'Há 2 dias',
    },
    {
      title: 'Anatomia do Coração',
      description: 'Estruturas e funções cardíacas',
      time: 'Há 3 dias',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <Message01Icon className='h-5 w-5' />
          Últimos Chats
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {chats.map((chat, index) => (
            <div
              key={index}
              className='flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer'
            >
              <div className='p-2 rounded-md bg-primary/10 text-primary'>
                <Message01Icon className='h-4 w-4' />
              </div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-medium truncate'>{chat.title}</p>
                <p className='text-xs text-muted-foreground truncate'>
                  {chat.description}
                </p>
                <p className='text-xs text-muted-foreground mt-1'>
                  {chat.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
