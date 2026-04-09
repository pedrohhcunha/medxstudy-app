import {
  addMonths,
  format,
  getDaysInMonth,
  isSameDay,
  isSameMonth,
  startOfMonth,
  subMonths,
  addDays,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addWeeks,
  subWeeks,
  subYears,
  addYears,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ArrowLeft01Icon, ArrowRight01Icon } from 'hugeicons-react';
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
import { useIsMobile } from '@/hooks/use-mobile';
import { useGetStudentEvents } from '../api/use-get-student-events';
import { EventViewDialog } from './event-view-dialog';
import { CreateEvent } from './create-event';
import type { CalendarViewMode } from '@/app/routes/student/schedule/schedule-page';

type ScheduleCalendarProps = {
  viewMode: CalendarViewMode;
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, 'HH:mm');
};

const formatTimeFromDate = (date: Date) => {
  return format(date, 'HH:mm');
};

const getEventSegmentForDay = (event: ScheduleEvent, day: Date) => {
  const eventStart = new Date(event.startTime);
  const eventEnd = new Date(event.endTime);
  const dayStart = new Date(day);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(dayStart);
  dayEnd.setDate(dayEnd.getDate() + 1);

  if (eventEnd <= dayStart || eventStart >= dayEnd) {
    return null;
  }

  const segmentStart = eventStart > dayStart ? eventStart : dayStart;
  const segmentEnd = eventEnd < dayEnd ? eventEnd : dayEnd;

  return {
    segmentStart,
    segmentEnd,
    isContinuedFromPreviousDay: eventStart < dayStart,
    continuesOnNextDay: eventEnd > dayEnd,
  };
};

export const ScheduleCalendar = ({ viewMode }: ScheduleCalendarProps) => {
  const isMobile = useIsMobile();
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
    <div className='flex min-h-0 h-full flex-col px-3 sm:px-4'>
      {/* Header */}
      <div className='mb-4 pb-2 sm:mb-6 sm:pb-4'>
        <div className='flex items-center gap-3'>
          <Button
            variant='ghost'
            size='icon'
            onClick={goToPrevious}
            className='h-8 w-8 sm:h-9 sm:w-9'
          >
            <ArrowLeft01Icon className='h-4 w-4' />
          </Button>

          <h2 className='w-44 text-center text-sm font-normal capitalize leading-tight sm:w-auto sm:text-lg'>
            {getHeaderTitle()}
          </h2>

          <Button
            variant='ghost'
            size='icon'
            onClick={goToNext}
            className='h-8 w-8 sm:h-9 sm:w-9'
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
            events={events}
            onEventClick={handleEventClick}
          />
        )}
        {viewMode === 'week' && (
          <WeekView
            currentDate={currentDate}
            events={events}
            onEventClick={handleEventClick}
            isMobile={isMobile}
          />
        )}
        {viewMode === 'month' && (
          <MonthView
            currentDate={currentDate}
            eventsByDay={eventsByDay}
            onEventClick={handleEventClick}
            onDayClick={handleDayClick}
            isMobile={isMobile}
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

  const dayEventSegments = events
    .map((event) => {
      const segment = getEventSegmentForDay(event, currentDate);
      if (!segment) {
        return null;
      }

      return {
        event,
        ...segment,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => a.segmentStart.getTime() - b.segmentStart.getTime());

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

          {dayEventSegments.map(({ event, segmentStart, segmentEnd }) => {
            const startHour =
              segmentStart.getHours() + segmentStart.getMinutes() / 60;
            const duration =
              (segmentEnd.getTime() - segmentStart.getTime()) /
              (1000 * 60 * 60);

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
                  {formatTimeFromDate(segmentStart)} -{' '}
                  {formatTimeFromDate(segmentEnd)}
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
  events,
  onEventClick,
  isMobile,
}: {
  currentDate: Date;
  events: ScheduleEvent[];
  onEventClick: (event: ScheduleEvent) => void;
  isMobile: boolean;
}) => {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: endOfWeek(currentDate, { weekStartsOn: 0 }),
  });
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const today = new Date();

  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      <div className='overflow-x-auto'>
        <div className='min-w-[760px] md:min-w-0'>
          <div className='grid grid-cols-[56px_repeat(7,minmax(96px,1fr))] border-b bg-muted/20 md:grid-cols-[70px_repeat(7,minmax(120px,1fr))]'>
            <div className='border-r' />
            {weekDays.map((day) => {
              const isToday = isSameDay(day, today);
              return (
                <div
                  key={day.toString()}
                  className={cn(
                    'border-r py-2 text-center md:py-3',
                    isToday && 'bg-primary/10',
                  )}
                >
                  <div
                    className={cn(
                      'mb-1 text-[11px] font-medium uppercase tracking-[0.02em] text-muted-foreground md:text-xs',
                      isToday && 'text-primary',
                    )}
                  >
                    {format(day, isMobile ? 'EE' : 'EEE', { locale: ptBR })}
                  </div>
                  <div
                    className={cn(
                      'text-sm font-semibold md:text-lg',
                      isToday && 'text-primary',
                    )}
                  >
                    {format(day, 'd')}
                  </div>
                </div>
              );
            })}
          </div>

          <div className='grid grid-cols-[56px_repeat(7,minmax(96px,1fr))] md:grid-cols-[70px_repeat(7,minmax(120px,1fr))]'>
            <div className='border-r bg-muted/20'>
              {hours.map((hour) => (
                <div
                  key={hour}
                  className='h-16 border-b pr-2 pt-1 text-right text-[10px] font-medium text-muted-foreground md:pr-3 md:text-xs'
                >
                  {hour.toString().padStart(2, '0')}:00
                </div>
              ))}
            </div>

            {weekDays.map((day) => {
              const dayEventSegments = events
                .map((event) => {
                  const segment = getEventSegmentForDay(event, day);
                  if (!segment) {
                    return null;
                  }

                  return {
                    event,
                    ...segment,
                  };
                })
                .filter(
                  (item): item is NonNullable<typeof item> => item !== null,
                )
                .sort(
                  (a, b) => a.segmentStart.getTime() - b.segmentStart.getTime(),
                );

              return (
                <div key={day.toString()} className='relative border-r'>
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      className='h-16 border-b border-border/40'
                    />
                  ))}

                  {dayEventSegments.map(
                    ({ event, segmentStart, segmentEnd }) => {
                      const startHour =
                        segmentStart.getHours() +
                        segmentStart.getMinutes() / 60;
                      const duration =
                        (segmentEnd.getTime() - segmentStart.getTime()) /
                        (1000 * 60 * 60);

                      return (
                        <div
                          key={event._id}
                          onClick={() => onEventClick(event)}
                          className='absolute left-1.5 right-1.5 cursor-pointer rounded-md border-l-2 border-primary bg-primary/15 px-1.5 py-1 text-[11px] transition-all hover:bg-primary/25 md:left-1 md:right-1 md:text-xs'
                          style={{
                            top: `${startHour * 4}rem`,
                            height: `${Math.max(duration * 4, 2)}rem`,
                          }}
                        >
                          <div className='truncate font-medium'>
                            {event.title}
                          </div>
                          <div className='text-[10px] text-muted-foreground md:text-[9px]'>
                            {formatTimeFromDate(segmentStart)} -{' '}
                            {formatTimeFromDate(segmentEnd)}
                          </div>
                        </div>
                      );
                    },
                  )}
                </div>
              );
            })}
          </div>
        </div>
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
          <div className='flex flex-col items-center gap-3 py-4'>
            <p className='text-sm text-muted-foreground text-center'>
              Nenhum evento neste dia.
            </p>
            <CreateEvent compactTrigger />
          </div>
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
  isMobile,
}: {
  currentDate: Date;
  eventsByDay: Record<string, ScheduleEvent[]>;
  onEventClick: (event: ScheduleEvent) => void;
  onDayClick: (date: Date, events: ScheduleEvent[]) => void;
  isMobile: boolean;
}) => {
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = startOfMonth(currentDate);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  const today = new Date();

  const weekDays = isMobile
    ? ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
    : ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const days: (Date | null)[] = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
  }

  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      <div className='overflow-x-auto'>
        <div className='min-w-[700px] md:min-w-0'>
          <div className='grid grid-cols-7 border-b bg-gradient-to-b from-muted/30 to-muted/10'>
            {weekDays.map((day, index) => (
              <div
                key={`${day}-${index}`}
                className='py-3 text-center text-xs font-semibold text-foreground/80 md:py-4 md:text-sm'
              >
                {day}
              </div>
            ))}
          </div>

          <div className='grid grid-cols-7 divide-x divide-y divide-border/50'>
            {days.map((day, index) => {
              if (!day) {
                return (
                  <div
                    key={`empty-${index}`}
                    className='min-h-24 bg-muted/5 md:min-h-32'
                  />
                );
              }

              const dateKey = format(day, 'yyyy-MM-dd');
              const dayEvents = eventsByDay[dateKey] || [];
              const isToday = isSameDay(day, today);
              const isCurrentMonth = isSameMonth(day, currentDate);
              const visibleEvents = isMobile
                ? dayEvents.slice(0, 1)
                : dayEvents.slice(0, 3);

              return (
                <div
                  key={dateKey}
                  onClick={() => onDayClick(day, dayEvents)}
                  className={cn(
                    'min-h-24 cursor-pointer p-2 transition-all hover:bg-muted/20 md:min-h-32 md:p-3',
                    !isCurrentMonth && 'bg-muted/5 text-muted-foreground',
                    isToday && 'bg-primary/5',
                  )}
                >
                  <div className='mb-1.5 flex items-center md:mb-2'>
                    <div
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-all md:h-8 md:w-8 md:text-sm',
                        isToday &&
                          'bg-primary text-primary-foreground shadow-sm',
                        !isToday && 'hover:bg-muted/50',
                      )}
                    >
                      {day.getDate()}
                    </div>
                  </div>

                  <div className='space-y-1'>
                    {visibleEvents.map((event) => (
                      <div
                        key={event._id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick(event);
                        }}
                        className='cursor-pointer rounded-md border-l-3 border-primary bg-primary/10 px-2 py-1 text-[11px] shadow-sm transition-all hover:bg-primary/20 md:rounded-lg md:px-2.5 md:py-1.5 md:text-xs'
                      >
                        <div className='truncate font-semibold text-foreground'>
                          {event.title}
                        </div>
                        <div className='mt-0.5 text-[10px] font-medium text-muted-foreground'>
                          {formatTime(event.startTime)}
                        </div>
                      </div>
                    ))}
                    {dayEvents.length > visibleEvents.length && (
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          onDayClick(day, dayEvents);
                        }}
                        className='cursor-pointer pt-0.5 text-center text-[10px] font-semibold text-primary hover:underline md:pt-1'
                      >
                        +{dayEvents.length - visibleEvents.length} eventos
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// fim
