import {
  addMonths,
  addYears,
  format,
  getDaysInMonth,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfYear,
  subMonths,
  subYears,
  addDays,
  eachMonthOfInterval,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addWeeks,
  subWeeks,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
} from 'hugeicons-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useFilterParams } from '@/hooks/use-filter-params';
import { cn } from '@/lib/utils';
import type { ScheduleEvent } from '@/types/api';
import { useSearchParams } from 'react-router';
import { useGetStudentEvents } from '../api/use-get-student-events';
import { EventViewDialog } from './event-view-dialog';
import type { CalendarViewMode } from '@/app/routes/student/schedule/schedule-page';

type ScheduleCalendarProps = {
  viewMode: CalendarViewMode;
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, 'HH:mm');
};

export const ScheduleCalendar = ({ viewMode }: ScheduleCalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(
    null,
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedDayEvents, setSelectedDayEvents] = useState<{
    date: Date;
    events: ScheduleEvent[];
  } | null>(null);
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();

  const { data, isError, isLoading } = useGetStudentEvents({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
    limit: 1000,
    yearMonth: format(currentDate, 'yyyy-MM'),
  });

  const goToPrevious = () => {
    if (viewMode === 'day') {
      setCurrentDate(addDays(currentDate, -1));
    } else if (viewMode === 'week') {
      setCurrentDate(subWeeks(currentDate, 1));
    } else if (viewMode === 'month') {
      setCurrentDate(subMonths(currentDate, 1));
    } else {
      setCurrentDate(subYears(currentDate, 1));
    }
  };

  const goToNext = () => {
    if (viewMode === 'day') {
      setCurrentDate(addDays(currentDate, 1));
    } else if (viewMode === 'week') {
      setCurrentDate(addWeeks(currentDate, 1));
    } else if (viewMode === 'month') {
      setCurrentDate(addMonths(currentDate, 1));
    } else {
      setCurrentDate(addYears(currentDate, 1));
    }
  };

  const handleEventClick = (event: ScheduleEvent) => {
    setSelectedEvent(event);
    setIsDialogOpen(true);
  };

  const handleDayClick = (date: Date, events: ScheduleEvent[]) => {
    setSelectedDayEvents({ date, events });
  };

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-96'>
        <Spinner />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className='flex justify-center items-center h-96 text-muted-foreground'>
        Erro ao carregar eventos
      </div>
    );
  }

  const events = data.data || [];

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

  // Ordenar eventos
  Object.keys(eventsByDay).forEach((key) => {
    eventsByDay[key].sort(
      (a, b) =>
        new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
    );
  });

  const getHeaderTitle = () => {
    if (viewMode === 'day') {
      return format(currentDate, "d 'de' MMMM 'de' yyyy", { locale: ptBR });
    } else if (viewMode === 'week') {
      const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
      const weekEnd = endOfWeek(currentDate, { weekStartsOn: 0 });
      return `${format(weekStart, 'd MMM', { locale: ptBR })} - ${format(weekEnd, 'd MMM yyyy', { locale: ptBR })}`;
    } else if (viewMode === 'month') {
      return format(currentDate, 'MMMM yyyy', { locale: ptBR });
    } else {
      return format(currentDate, 'yyyy');
    }
  };

  return (
    <div className='flex flex-col h-[calc(100vh-120px)] px-4'>
      {/* Header */}
      <div className='flex items-center justify-between mb-6 pb-4'>
        <div className='flex items-center gap-3'>
          <Button
            variant='ghost'
            size='icon'
            onClick={goToPrevious}
            className='h-9 w-9'
          >
            <ArrowLeft01Icon className='h-4 w-4' />
          </Button>

          <h2 className='text-lg font-normal capitalize min-w-52 text-center'>
            {getHeaderTitle()}
          </h2>

          <Button
            variant='ghost'
            size='icon'
            onClick={goToNext}
            className='h-9 w-9'
          >
            <ArrowRight01Icon className='h-4 w-4' />
          </Button>
        </div>
      </div>

      {/* Calendar Content */}
      <div className='flex-1 overflow-auto pb-6'>
        {viewMode === 'day' && (
          <DayView
            currentDate={currentDate}
            events={eventsByDay[format(currentDate, 'yyyy-MM-dd')] || []}
            onEventClick={handleEventClick}
          />
        )}
        {viewMode === 'week' && (
          <WeekView
            currentDate={currentDate}
            eventsByDay={eventsByDay}
            onEventClick={handleEventClick}
          />
        )}
        {viewMode === 'month' && (
          <MonthView
            currentDate={currentDate}
            eventsByDay={eventsByDay}
            onEventClick={handleEventClick}
            onDayClick={handleDayClick}
          />
        )}
      </div>

      {selectedEvent && (
        <EventViewDialog
          event={selectedEvent}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        />
      )}

      <DayEventsDialog
        selectedDay={selectedDayEvents}
        onClose={() => setSelectedDayEvents(null)}
        onEventClick={(event) => {
          setSelectedDayEvents(null);
          handleEventClick(event);
        }}
      />
    </div>
  );
};

// Visualização por Dia
const DayView = ({
  currentDate,
  events,
  onEventClick,
}: {
  currentDate: Date;
  events: ScheduleEvent[];
  onEventClick: (event: ScheduleEvent) => void;
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const today = new Date();
  const isToday = isSameDay(currentDate, today);

  return (
    <div className='border rounded-xl overflow-hidden bg-card shadow-sm'>
      <div className='grid grid-cols-[70px_1fr]'>
        <div className='border-r bg-muted/20'>
          {hours.map((hour) => (
            <div
              key={hour}
              className='h-16 border-b text-xs text-muted-foreground text-right pr-3 pt-1 font-medium'
            >
              {hour.toString().padStart(2, '0')}:00
            </div>
          ))}
        </div>

        <div className='relative bg-background'>
          {hours.map((hour) => (
            <div
              key={hour}
              className={cn(
                'h-16 border-b border-border/40',
                isToday && hour === today.getHours() && 'bg-primary/5',
              )}
            />
          ))}

          {events.map((event) => {
            const startTime = new Date(event.startTime);
            const endTime = new Date(event.endTime);
            const startHour =
              startTime.getHours() + startTime.getMinutes() / 60;
            const duration =
              (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);

            return (
              <div
                key={event._id}
                onClick={() => onEventClick(event)}
                className='absolute left-3 right-3 bg-primary/15 border-l-4 border-primary rounded-lg p-2.5 cursor-pointer hover:bg-primary/25 transition-all shadow-sm hover:shadow-md'
                style={{
                  top: `${startHour * 4}rem`,
                  height: `${Math.max(duration * 4, 2)}rem`,
                }}
              >
                <div className='text-xs font-semibold text-primary'>
                  {formatTime(event.startTime)} - {formatTime(event.endTime)}
                </div>
                <div className='text-sm font-medium truncate'>
                  {event.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Visualização por Semana
const WeekView = ({
  currentDate,
  eventsByDay,
  onEventClick,
}: {
  currentDate: Date;
  eventsByDay: Record<string, ScheduleEvent[]>;
  onEventClick: (event: ScheduleEvent) => void;
}) => {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: endOfWeek(currentDate, { weekStartsOn: 0 }),
  });
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const today = new Date();

  return (
    <div className='border rounded-xl overflow-hidden bg-card shadow-sm'>
      <div className='grid grid-cols-[70px_repeat(7,1fr)] border-b bg-muted/20'>
        <div className='border-r' />
        {weekDays.map((day) => {
          const isToday = isSameDay(day, today);
          return (
            <div
              key={day.toString()}
              className={cn(
                'py-3 text-center border-r',
                isToday && 'bg-primary/10',
              )}
            >
              <div
                className={cn(
                  'text-xs font-medium text-muted-foreground mb-1',
                  isToday && 'text-primary',
                )}
              >
                {format(day, 'EEE', { locale: ptBR })}
              </div>
              <div
                className={cn(
                  'text-lg font-semibold',
                  isToday && 'text-primary',
                )}
              >
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
      </div>

      <div className='grid grid-cols-[70px_repeat(7,1fr)]'>
        <div className='border-r bg-muted/20'>
          {hours.map((hour) => (
            <div
              key={hour}
              className='h-16 border-b text-xs text-muted-foreground text-right pr-3 pt-1 font-medium'
            >
              {hour.toString().padStart(2, '0')}:00
            </div>
          ))}
        </div>

        {weekDays.map((day) => {
          const dateKey = format(day, 'yyyy-MM-dd');
          const dayEvents = eventsByDay[dateKey] || [];

          return (
            <div key={day.toString()} className='relative border-r'>
              {hours.map((hour) => (
                <div key={hour} className='h-16 border-b border-border/40' />
              ))}

              {dayEvents.map((event) => {
                const startTime = new Date(event.startTime);
                const endTime = new Date(event.endTime);
                const startHour =
                  startTime.getHours() + startTime.getMinutes() / 60;
                const duration =
                  (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);

                return (
                  <div
                    key={event._id}
                    onClick={() => onEventClick(event)}
                    className='absolute left-1 right-1 bg-primary/15 border-l-2 border-primary rounded px-1.5 py-1 cursor-pointer hover:bg-primary/25 transition-all text-xs'
                    style={{
                      top: `${startHour * 4}rem`,
                      height: `${Math.max(duration * 4, 2)}rem`,
                    }}
                  >
                    <div className='font-medium truncate text-[10px]'>
                      {event.title}
                    </div>
                    <div className='text-[9px] text-muted-foreground'>
                      {formatTime(event.startTime)}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Modal de eventos do dia
const DayEventsDialog = ({
  selectedDay,
  onClose,
  onEventClick,
}: {
  selectedDay: { date: Date; events: ScheduleEvent[] } | null;
  onClose: () => void;
  onEventClick: (event: ScheduleEvent) => void;
}) => {
  if (!selectedDay) return null;

  const { date, events } = selectedDay;
  const title = format(date, "d 'de' MMMM", { locale: ptBR });

  return (
    <Dialog open={!!selectedDay} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className='max-w-sm'>
        <DialogHeader>
          <DialogTitle className='capitalize'>{title}</DialogTitle>
        </DialogHeader>
        {events.length === 0 ? (
          <p className='text-sm text-muted-foreground py-4 text-center'>
            Nenhum evento neste dia.
          </p>
        ) : (
          <div className='space-y-2 max-h-[60vh] overflow-y-auto pr-1'>
            {events.map((event) => (
              <button
                key={event._id}
                onClick={() => onEventClick(event)}
                className='w-full text-left text-xs px-3 py-2.5 rounded-lg bg-primary/10 hover:bg-primary/20 border-l-4 border-primary transition-all cursor-pointer'
              >
                <div className='font-semibold text-foreground truncate'>
                  {event.title}
                </div>
                <div className='text-[10px] text-muted-foreground mt-0.5'>
                  {formatTime(event.startTime)} – {formatTime(event.endTime)}
                </div>
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

// Visualização por Mês
const MonthView = ({
  currentDate,
  eventsByDay,
  onEventClick,
  onDayClick,
}: {
  currentDate: Date;
  eventsByDay: Record<string, ScheduleEvent[]>;
  onEventClick: (event: ScheduleEvent) => void;
  onDayClick: (date: Date, events: ScheduleEvent[]) => void;
}) => {
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = startOfMonth(currentDate);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  const today = new Date();

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const days: (Date | null)[] = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
  }

  return (
    <div className='rounded-xl overflow-hidden bg-card shadow-sm border'>
      <div className='grid grid-cols-7 border-b bg-gradient-to-b from-muted/30 to-muted/10'>
        {weekDays.map((day) => (
          <div
            key={day}
            className='py-4 text-center text-sm font-semibold text-foreground/80'
          >
            {day}
          </div>
        ))}
      </div>

      <div className='grid grid-cols-7 divide-x divide-y divide-border/50'>
        {days.map((day, index) => {
          if (!day) {
            return (
              <div key={`empty-${index}`} className='min-h-32 bg-muted/5' />
            );
          }

          const dateKey = format(day, 'yyyy-MM-dd');
          const dayEvents = eventsByDay[dateKey] || [];
          const isToday = isSameDay(day, today);
          const isCurrentMonth = isSameMonth(day, currentDate);

          return (
            <div
              key={dateKey}
              onClick={() => onDayClick(day, dayEvents)}
              className={cn(
                'min-h-32 p-3 transition-all hover:bg-muted/20 cursor-pointer',
                !isCurrentMonth && 'bg-muted/5 text-muted-foreground',
                isToday && 'bg-primary/5',
              )}
            >
              <div className='flex items-center mb-2'>
                <div
                  className={cn(
                    'flex items-center justify-center w-8 h-8 text-sm font-semibold rounded-full transition-all',
                    isToday && 'bg-primary text-primary-foreground shadow-sm',
                    !isToday && 'hover:bg-muted/50',
                  )}
                >
                  {day.getDate()}
                </div>
              </div>

              <div className='space-y-1.5'>
                {dayEvents.slice(0, 3).map((event) => (
                  <div
                    key={event._id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick(event);
                    }}
                    className='text-xs px-2.5 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 border-l-3 border-primary transition-all cursor-pointer shadow-sm'
                  >
                    <div className='truncate font-semibold text-foreground'>
                      {event.title}
                    </div>
                    <div className='text-[10px] text-muted-foreground font-medium mt-0.5'>
                      {formatTime(event.startTime)}
                    </div>
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onDayClick(day, dayEvents);
                    }}
                    className='text-[10px] text-primary font-semibold text-center pt-1 cursor-pointer hover:underline'
                  >
                    +{dayEvents.length - 3} eventos
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Visualização por Ano
const YearView = ({
  currentDate,
  eventsByDay,
}: {
  currentDate: Date;
  eventsByDay: Record<string, ScheduleEvent[]>;
}) => {
  const yearStart = startOfYear(currentDate);
  const months = eachMonthOfInterval({
    start: yearStart,
    end: new Date(currentDate.getFullYear(), 11, 31),
  });

  return (
    <div className='grid grid-cols-4 gap-6'>
      {months.map((month) => (
        <MiniMonth
          key={month.toString()}
          month={month}
          eventsByDay={eventsByDay}
        />
      ))}
    </div>
  );
};

const MiniMonth = ({
  month,
  eventsByDay,
}: {
  month: Date;
  eventsByDay: Record<string, ScheduleEvent[]>;
}) => {
  const daysInMonth = getDaysInMonth(month);
  const firstDayOfMonth = startOfMonth(month);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  const today = new Date();

  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const days: (Date | null)[] = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push(new Date(month.getFullYear(), month.getMonth(), day));
  }

  return (
    <div className='border rounded-xl p-4 bg-card shadow-sm hover:shadow-md transition-shadow'>
      <div className='text-base font-bold mb-3 text-center capitalize border-b pb-2'>
        {format(month, 'MMMM', { locale: ptBR })}
      </div>

      <div className='grid grid-cols-7 gap-1'>
        {weekDays.map((day, i) => (
          <div
            key={i}
            className='text-[10px] text-center text-muted-foreground font-semibold mb-1'
          >
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} className='h-7' />;
          }

          const dateKey = format(day, 'yyyy-MM-dd');
          const hasEvents = eventsByDay[dateKey]?.length > 0;
          const isToday = isSameDay(day, today);

          return (
            <div
              key={dateKey}
              className={cn(
                'h-7 flex items-center justify-center text-xs rounded-lg transition-all',
                isToday &&
                  'bg-primary text-primary-foreground font-bold shadow-sm scale-110',
                hasEvents &&
                  !isToday &&
                  'bg-primary/15 font-semibold text-primary hover:bg-primary/25',
                !hasEvents && !isToday && 'hover:bg-muted/50',
              )}
            >
              {day.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
};
