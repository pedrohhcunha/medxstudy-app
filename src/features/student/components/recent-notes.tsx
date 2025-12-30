import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { File02Icon } from 'hugeicons-react';

type Note = {
  title: string;
  description: string;
  time: string;
};

export function RecentNotes() {
  const notes: Note[] = [
    {
      title: 'Fisiopatologia do IAM',
      description: 'Revisão dos conceitos fundamentais',
      time: 'Há 5 horas',
    },
    {
      title: 'Protocolo de Atendimento',
      description: 'Emergências cardiovasculares',
      time: 'Há 2 dias',
    },
    {
      title: 'Farmacologia Básica',
      description: 'Mecanismos de ação dos betabloqueadores',
      time: 'Há 3 dias',
    },
    {
      title: 'Semiologia Cardiológica',
      description: 'Ausculta cardíaca e sopros',
      time: 'Há 4 dias',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg font-semibold flex items-center gap-2'>
          <File02Icon className='h-5 w-5' />
          Últimas Notas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {notes.map((note, index) => (
            <div
              key={index}
              className='flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer'
            >
              <div className='p-2 rounded-md bg-success/10 text-success'>
                <File02Icon className='h-4 w-4' />
              </div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-medium truncate'>{note.title}</p>
                <p className='text-xs text-muted-foreground truncate'>
                  {note.description}
                </p>
                <p className='text-xs text-muted-foreground mt-1'>
                  {note.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
