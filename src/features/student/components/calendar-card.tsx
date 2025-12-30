import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Calendar01Icon,
  Clock01Icon,
} from 'hugeicons-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ScheduleEvent = {
  title: string;
  time: string;
  description?: string;
};

export function CalendarCard() {
  // Obter dias da semana atual
  const today = new Date();
  const currentMonth = today.toLocaleString('pt-BR', { month: 'long' });

  const getWeekDays = () => {
    const days = [];
    const currentDayOfWeek = today.getDay();

    for (let i = -currentDayOfWeek; i < 7 - currentDayOfWeek; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        day: date.getDate(),
        weekDay: date.toLocaleString('pt-BR', { weekday: 'short' }),
        isToday: i === 0,
      });
    }

    return days;
  };

  const weekDays = getWeekDays();

  // Agendamentos do dia (mock data)
  const scheduleEvents: ScheduleEvent[] = [
    {
      title: 'Revisão de Cardiologia',
      time: 'Hoje • 10:00-11:00',
      description: 'Sessão de estudos programada',
    },
    {
      title: 'Chat sobre Farmacologia',
      time: 'Hoje • 14:00-15:30',
      description: 'Discussão de casos clínicos',
    },
  ];

  return (
    <Card>
      <CardHeader className='pb-3'>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-lg font-semibold flex items-center gap-2'>
            <Calendar01Icon className='h-5 w-5' />
            Agenda
          </CardTitle>
          <span className='text-sm text-muted-foreground capitalize'>
            {currentMonth}
          </span>
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* Calendário Semanal */}
        <div className='flex items-center justify-between gap-2'>
          <Button variant='ghost' size='icon' className='h-8 w-8'>
            <ArrowLeft01Icon className='h-4 w-4' />
          </Button>
          <div className='flex gap-2 flex-1 justify-center'>
            {weekDays.map((day, index) => (
              <div
                key={index}
                className={cn(
                  'flex flex-col items-center justify-center rounded-lg p-2 min-w-[45px] transition-colors',
                  day.isToday
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted',
                )}
              >
                <span className='text-xs font-medium capitalize'>
                  {day.weekDay}
                </span>
                <span className='text-lg font-bold mt-1'>{day.day}</span>
              </div>
            ))}
          </div>
          <Button variant='ghost' size='icon' className='h-8 w-8'>
            <ArrowRight01Icon className='h-4 w-4' />
          </Button>
        </div>

        {/* Eventos do Dia */}
        <div className='space-y-3'>
          {scheduleEvents.length > 0 ? (
            scheduleEvents.map((event, index) => (
              <div
                key={index}
                className='p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors cursor-pointer'
              >
                <h4 className='font-medium text-sm mb-1'>{event.title}</h4>
                <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                  <Clock01Icon className='h-3 w-3' />
                  <span>{event.time}</span>
                </div>
                {event.description && (
                  <p className='text-xs text-muted-foreground mt-1'>
                    {event.description}
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className='text-center py-8 text-sm text-muted-foreground'>
              Nenhum agendamento para hoje
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
