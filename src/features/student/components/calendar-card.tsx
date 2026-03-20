import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Calendar01Icon,
  Clock01Icon,
} from 'hugeicons-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { useGetStudentEvents } from '@/features/schedule/api/use-get-student-events';
import { format, isToday, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useState, useMemo } from 'react';

export function CalendarCard() {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const currentMonth = currentWeek.toLocaleString('pt-BR', { month: 'long' });

  const getWeekDays = () => {
    const days = [];
    // Calcular o domingo da semana atual
    const date = new Date(currentWeek);
    const dayOfWeek = date.getDay();
    const diff = date.getDate() - dayOfWeek; // Subtrair dias para chegar ao domingo
    const startOfWeek = new Date(date);
    startOfWeek.setDate(diff);
    startOfWeek.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(startOfWeek.getDate() + i);
      days.push({
        day: currentDate.getDate(),
        weekDay: currentDate.toLocaleString('pt-BR', { weekday: 'short' }),
        date: new Date(currentDate),
        isToday: isToday(currentDate),
      });
    }

    return days;
  };

  const weekDays = getWeekDays();

  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeek(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeek(newDate);
  };

  const goToToday = () => {
    setCurrentWeek(new Date());
  };

  // Calcular o início e fim da semana selecionada
  const weekStart = weekDays[0].date;
  const weekEnd = new Date(weekDays[6].date);
  weekEnd.setHours(23, 59, 59, 999);

  // Criar filtros para buscar eventos da semana
  const weekFilters = useMemo(() => {
    const filters = {
      startTime: {
        $gte: weekStart.toISOString(),
        $lte: weekEnd.toISOString(),
      },
    };
    return JSON.stringify(filters);
  }, [weekStart, weekEnd]);

  const {
    data: eventsData,
    isLoading,
    isError,
  } = useGetStudentEvents({
    page: 1,
    filters: weekFilters,
    limit: 1000,
    yearMonth: format(currentWeek, 'yyyy-MM'),
  });

  const weekEvents = useMemo(() => {
    return eventsData?.data || [];
  }, [eventsData?.data]);

  // Agrupar eventos por dia
  const eventsByDay = useMemo(() => {
    const grouped: Record<string, typeof weekEvents> = {};
    weekEvents.forEach((event) => {
      const eventDate = parseISO(event.startTime);
      const dateKey = format(eventDate, 'yyyy-MM-dd');
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(event);
    });
    return grouped;
  }, [weekEvents]);

  return (
    <Card className='h-full flex flex-col'>
      <CardHeader className='pb-3 flex-shrink-0'>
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
      <CardContent className='space-y-4 flex-1 flex flex-col min-h-0'>
        {/* Calendário Semanal */}
        <div className='flex items-center justify-between gap-1 flex-shrink-0'>
          <Button
            variant='ghost'
            size='icon'
            className='h-7 w-7'
            onClick={goToPreviousWeek}
          >
            <ArrowLeft01Icon className='h-3.5 w-3.5' />
          </Button>
          <div className='flex gap-1 flex-1 justify-center'>
            {weekDays.map((day, index) => (
              <div
                key={index}
                className={cn(
                  'flex flex-col items-center justify-center rounded-lg p-1.5 min-w-[38px] transition-colors cursor-pointer',
                  day.isToday
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted',
                )}
                onClick={goToToday}
              >
                <span className='text-[10px] font-medium uppercase leading-tight'>
                  {day.weekDay}
                </span>
                <span className='text-sm font-bold mt-0.5'>{day.day}</span>
              </div>
            ))}
          </div>
          <Button
            variant='ghost'
            size='icon'
            className='h-7 w-7'
            onClick={goToNextWeek}
          >
            <ArrowRight01Icon className='h-3.5 w-3.5' />
          </Button>
        </div>

        {/* Eventos da Semana */}
        <div className='flex-shrink-0 h-[250px] overflow-hidden'>
          <div className='h-full overflow-y-auto pr-1 space-y-3'>
            {isLoading ? (
              <div className='space-y-2'>
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className='h-16 w-full rounded-lg' />
                ))}
              </div>
            ) : isError ? (
              <div className='text-center py-4 text-sm text-muted-foreground'>
                Erro ao carregar eventos
              </div>
            ) : weekEvents.length > 0 ? (
              weekDays.map((day) => {
                const dateKey = format(day.date, 'yyyy-MM-dd');
                const dayEvents = eventsByDay[dateKey] || [];

                if (dayEvents.length === 0) return null;

                return (
                  <div key={dateKey} className='space-y-2'>
                    <div className='flex items-center gap-2'>
                      <span
                        className={cn(
                          'text-xs font-semibold',
                          day.isToday
                            ? 'text-primary'
                            : 'text-muted-foreground',
                        )}
                      >
                        {day.isToday
                          ? 'Hoje'
                          : format(day.date, 'dd/MM', { locale: ptBR })}
                      </span>
                      <div className='flex-1 h-px bg-border' />
                      <span className='text-xs text-muted-foreground'>
                        {dayEvents.length}
                      </span>
                    </div>
                    {dayEvents.map((event) => {
                      const startTime = format(
                        parseISO(event.startTime),
                        'HH:mm',
                        {
                          locale: ptBR,
                        },
                      );
                      const endTime = format(parseISO(event.endTime), 'HH:mm', {
                        locale: ptBR,
                      });
                      return (
                        <div
                          key={event._id}
                          className='p-2.5 rounded-lg border bg-card hover:bg-muted/50 transition-colors cursor-pointer'
                        >
                          <h4 className='font-medium text-sm mb-1 line-clamp-1'>
                            {event.title}
                          </h4>
                          <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
                            <Clock01Icon className='h-3 w-3 flex-shrink-0' />
                            <span>
                              {startTime} - {endTime}
                            </span>
                          </div>
                          {event.description && (
                            <p className='text-xs text-muted-foreground mt-1 line-clamp-1'>
                              {event.description}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })
            ) : (
              <div className='text-center py-6 text-sm text-muted-foreground'>
                Nenhum evento nesta semana
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
