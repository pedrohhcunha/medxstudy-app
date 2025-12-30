import {
  addMonths,
  format,
  getDaysInMonth,
  isSameDay,
  isSameMonth,
  startOfMonth,
  subMonths,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ArrowLeft01Icon, ArrowRight01Icon } from 'hugeicons-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useFilterParams } from '@/hooks/use-filter-params';
import { cn } from '@/lib/utils';
import type { ScheduleEvent } from '@/types/api';
import { useSearchParams } from 'react-router';
import { useGetStudentEvents } from '../api/use-get-student-events';
import { EventViewDialog } from './event-view-dialog';

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getEventStatus = (event: ScheduleEvent) => {
  const now = new Date();
  const startTime = new Date(event.startTime);
  const endTime = new Date(event.endTime);

  if (event.deletedAt) {
    return {
      label: 'Cancelada',
      color: 'destructive' as const,
      bgClass: 'bg-red-50 dark:bg-red-950/20 border-l-red-500',
      textClass: 'text-red-700 dark:text-red-400',
    };
  }

  if (now > endTime) {
    return {
      label: 'Realizada',
      color: 'default' as const,
      bgClass: 'bg-green-50 dark:bg-green-950/20 border-l-green-500',
      textClass: 'text-green-700 dark:text-green-400',
    };
  }

  if (now >= startTime && now <= endTime) {
    return {
      label: 'Em andamento',
      color: 'secondary' as const,
      bgClass: 'bg-yellow-50 dark:bg-yellow-950/20 border-l-yellow-500',
      textClass: 'text-yellow-700 dark:text-yellow-400',
    };
  }

  return {
    label: 'Agendada',
    color: 'outline' as const,
    bgClass: 'bg-blue-50 dark:bg-blue-950/20 border-l-blue-500',
    textClass: 'text-blue-700 dark:text-blue-400',
  };
};

export const ScheduleCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(
    null,
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();

  const handleEventClick = (event: ScheduleEvent) => {
    setSelectedEvent(event);
    setIsDialogOpen(true);
  };

  const { data, isError, isLoading } = useGetStudentEvents({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
  });

  const goToPreviousMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-32'>
        <Spinner />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className='flex justify-center items-center h-32'>
        <div>Houve um erro ao carregar os eventos</div>
      </div>
    );
  }

  const events = data.data || [];
  const today = new Date();

  // Agrupar eventos por dia
  const eventsByDay: Record<string, ScheduleEvent[]> = {};
  events.forEach((event) => {
    const eventDate = new Date(event.startTime);
    const dateKey = format(eventDate, 'yyyy-MM-dd');
    if (!eventsByDay[dateKey]) {
      eventsByDay[dateKey] = [];
    }
    eventsByDay[dateKey].push(event);
  });

  // Ordenar eventos dentro de cada dia
  Object.keys(eventsByDay).forEach((key) => {
    eventsByDay[key].sort((a, b) => {
      return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
    });
  });

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDayOfMonth = startOfMonth(currentMonth);
  const firstDayOfWeek = firstDayOfMonth.getDay();

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const days: (Date | null)[] = [];

  // Adicionar dias vazios no início
  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }

  // Adicionar dias do mês
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
    );
    days.push(date);
  }

  const monthName = format(currentMonth, 'MMMM yyyy', { locale: ptBR });

  return (
    <div className='space-y-4'>
      {/* Header do calendário */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            size='icon'
            onClick={goToPreviousMonth}
            className='h-9 w-9'
          >
            <ArrowLeft01Icon className='h-4 w-4' />
          </Button>

          <h2 className='text-lg font-semibold capitalize min-w-[180px] text-center'>
            {monthName}
          </h2>

          <Button
            variant='outline'
            size='icon'
            onClick={goToNextMonth}
            className='h-9 w-9'
          >
            <ArrowRight01Icon className='h-4 w-4' />
          </Button>
        </div>
      </div>

      {/* Grid do calendário */}
      <div className='border rounded-lg overflow-hidden bg-card shadow-sm'>
        {/* Cabeçalho dos dias da semana */}
        <div className='grid grid-cols-7 border-b bg-muted/30'>
          {weekDays.map((day) => (
            <div
              key={day}
              className='py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'
            >
              {day}
            </div>
          ))}
        </div>

        {/* Dias do mês */}
        <div className='grid grid-cols-7 divide-x divide-y'>
          {days.map((day, index) => {
            if (!day) {
              return (
                <div
                  key={`empty-${index}`}
                  className='min-h-[130px] bg-muted/10'
                />
              );
            }

            const dateKey = format(day, 'yyyy-MM-dd');
            const dayEvents = eventsByDay[dateKey] || [];
            const isToday = isSameDay(day, today);
            const isCurrentMonth = isSameMonth(day, currentMonth);

            return (
              <div
                key={dateKey}
                className={cn(
                  'min-h-[130px] p-2 transition-colors relative group hover:bg-accent/5',
                  !isCurrentMonth && 'bg-muted/10 text-muted-foreground',
                  isToday && 'bg-primary/5',
                )}
              >
                {/* Número do dia */}
                <div className='flex items-center justify-between mb-2'>
                  <div
                    className={cn(
                      'flex items-center justify-center w-7 h-7 text-sm font-medium rounded-full transition-colors',
                      isToday && 'bg-primary text-primary-foreground',
                      !isToday && !isCurrentMonth && 'text-muted-foreground/60',
                    )}
                  >
                    {day.getDate()}
                  </div>

                  {/* Badge com contador de eventos */}
                  {dayEvents.length > 0 && (
                    <Badge
                      variant='secondary'
                      className='h-5 px-1.5 text-[10px] font-semibold'
                    >
                      {dayEvents.length}
                    </Badge>
                  )}
                </div>

                {/* Lista de eventos */}
                <div className='space-y-1'>
                  {dayEvents.slice(0, 3).map((event) => {
                    const status = getEventStatus(event);
                    return (
                      <div
                        key={event._id}
                        onClick={() => handleEventClick(event)}
                        className={cn(
                          'text-xs px-2 py-1.5 rounded-md cursor-pointer transition-all border-l-2',
                          'hover:shadow-sm hover:scale-[1.02]',
                          status.bgClass,
                          event.deletedAt && 'opacity-60',
                        )}
                      >
                        <div className='flex flex-col gap-0.5'>
                          <span
                            className={cn(
                              'font-semibold text-[10px]',
                              status.textClass,
                            )}
                          >
                            {formatTime(event.startTime)}
                          </span>
                          <span className='truncate font-medium text-[11px] leading-tight'>
                            {event.title}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Indicador de mais eventos */}
                  {dayEvents.length > 3 && (
                    <button
                      onClick={() => {
                        // Poderia abrir um modal mostrando todos os eventos do dia
                        console.log('Mostrar mais eventos');
                      }}
                      className='w-full text-[10px] text-muted-foreground hover:text-foreground font-medium px-2 py-1 rounded-md hover:bg-muted/50 transition-colors text-center'
                    >
                      +{dayEvents.length - 3} mais
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedEvent && (
        <EventViewDialog
          event={selectedEvent}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        />
      )}
    </div>
  );
};
