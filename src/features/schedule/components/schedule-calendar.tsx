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
import { useEffect, useState } from 'react';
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

type DayEventSegment = {
  event: ScheduleEvent;
  segmentStart: Date;
  segmentEnd: Date;
  isContinuedFromPreviousDay: boolean;
  continuesOnNextDay: boolean;
};

type EventSegmentLayout = DayEventSegment & {
  lane: number;
  totalColumns: number;
  hiddenInView: boolean;
};

type OverflowIndicator = {
  start: Date;
  hiddenCount: number;
};

const MAX_WEEK_VISIBLE_COLUMNS = 3;
const EVENT_COLUMN_GAP_REM = 0.2;
const TIME_SLOT_HEIGHT_REM = 3;

const buildDayEventSegments = (events: ScheduleEvent[], day: Date) => {
  return events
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
    .filter((item): item is DayEventSegment => item !== null)
    .sort((a, b) => a.segmentStart.getTime() - b.segmentStart.getTime());
};

const getHorizontalPositionStyles = (
  lane: number,
  totalColumns: number,
  gapRem: number,
) => {
  const totalGapRem = (totalColumns - 1) * gapRem;

  return {
    width: `calc((100% - ${totalGapRem}rem) / ${totalColumns})`,
    left: `calc(${lane} * ((100% - ${totalGapRem}rem) / ${totalColumns} + ${gapRem}rem))`,
  };
};

const layoutEventSegments = (
  segments: DayEventSegment[],
  maxVisibleColumns?: number,
): {
  layouts: EventSegmentLayout[];
  overflowIndicators: OverflowIndicator[];
} => {
  const layouts: EventSegmentLayout[] = segments.map((segment) => ({
    ...segment,
    lane: 0,
    totalColumns: 1,
    hiddenInView: false,
  }));

  const clusters: number[][] = [];
  let currentCluster: number[] = [];
  let active: Array<{ end: number; lane: number; index: number }> = [];

  layouts.forEach((layout, index) => {
    const start = layout.segmentStart.getTime();

    active = active.filter((item) => item.end > start);

    if (active.length === 0 && currentCluster.length > 0) {
      clusters.push(currentCluster);
      currentCluster = [];
    }

    const usedLanes = new Set(active.map((item) => item.lane));
    let lane = 0;
    while (usedLanes.has(lane)) {
      lane += 1;
    }

    layout.lane = lane;
    active.push({
      end: layout.segmentEnd.getTime(),
      lane,
      index,
    });
    currentCluster.push(index);
  });

  if (currentCluster.length > 0) {
    clusters.push(currentCluster);
  }

  const overflowIndicators: OverflowIndicator[] = [];

  clusters.forEach((cluster) => {
    const clusterColumns =
      Math.max(...cluster.map((index) => layouts[index].lane)) + 1;

    cluster.forEach((index) => {
      layouts[index].totalColumns = clusterColumns;
    });

    if (maxVisibleColumns && clusterColumns > maxVisibleColumns) {
      const hiddenIndexes = cluster.filter(
        (index) => layouts[index].lane >= maxVisibleColumns,
      );

      hiddenIndexes.forEach((index) => {
        layouts[index].hiddenInView = true;
      });

      if (hiddenIndexes.length > 0) {
        const firstHiddenStart = Math.min(
          ...hiddenIndexes.map((index) =>
            layouts[index].segmentStart.getTime(),
          ),
        );

        overflowIndicators.push({
          start: new Date(firstHiddenStart),
          hiddenCount: hiddenIndexes.length,
        });
      }
    }
  });

  return {
    layouts,
    overflowIndicators,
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

  const events = data?.data || [];

  useEffect(() => {
    if (!isDialogOpen || !selectedEvent || !data) {
      return;
    }

    const updatedSelectedEvent = events.find(
      (event) => event._id === selectedEvent._id,
    );

    if (!updatedSelectedEvent) {
      setIsDialogOpen(false);
      setSelectedEvent(null);
      return;
    }

    if (updatedSelectedEvent !== selectedEvent) {
      setSelectedEvent(updatedSelectedEvent);
    }
  }, [events, isDialogOpen, selectedEvent]);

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
    <div className='flex min-h-0 h-full flex-col px-2 sm:px-3'>
      {/* Header */}
      <div className='mb-3 pb-1 sm:mb-4 sm:pb-2'>
        <div className='flex items-center gap-2'>
          <Button
            variant='ghost'
            size='icon'
            onClick={goToPrevious}
            className='h-7 w-7 sm:h-8 sm:w-8'
          >
            <ArrowLeft01Icon className='h-3.5 w-3.5 sm:h-4 sm:w-4' />
          </Button>

          <h2 className='w-40 text-center text-xs font-normal capitalize leading-tight sm:w-auto sm:text-base'>
            {getHeaderTitle()}
          </h2>

          <Button
            variant='ghost'
            size='icon'
            onClick={goToNext}
            className='h-7 w-7 sm:h-8 sm:w-8'
          >
            <ArrowRight01Icon className='h-3.5 w-3.5 sm:h-4 sm:w-4' />
          </Button>
        </div>
      </div>

      {/* Calendar Content */}
      <div className='flex-1 overflow-auto pb-4'>
        {viewMode === 'day' && (
          <DayView
            currentDate={currentDate}
            events={events}
            onEventClick={handleEventClick}
            isMobile={isMobile}
          />
        )}
        {viewMode === 'week' && (
          <WeekView
            currentDate={currentDate}
            events={events}
            onEventClick={handleEventClick}
            onDayClick={handleDayClick}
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
  isMobile,
}: {
  currentDate: Date;
  events: ScheduleEvent[];
  onEventClick: (event: ScheduleEvent) => void;
  isMobile: boolean;
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const today = new Date();
  const isToday = isSameDay(currentDate, today);

  const dayEventSegments = events
    ? buildDayEventSegments(events, currentDate)
    : [];

  const { layouts } = layoutEventSegments(dayEventSegments);
  const maxDayColumns = layouts.reduce(
    (maxColumns, layout) => Math.max(maxColumns, layout.totalColumns),
    1,
  );
  const dayEventColumnMinWidth = isMobile ? 170 : 210;
  const dayViewMinWidth = 56 + maxDayColumns * dayEventColumnMinWidth;

  return (
    <div className='border rounded-xl bg-card shadow-sm overflow-x-auto'>
      <div
        className='grid grid-cols-[56px_1fr]'
        style={{ minWidth: dayViewMinWidth }}
      >
        <div className='border-r bg-muted/20'>
          {hours.map((hour) => (
            <div
              key={hour}
              className='h-12 border-b text-[10px] text-muted-foreground text-right pr-2 pt-0.5 font-medium sm:text-[11px]'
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
                'h-12 border-b border-border/40',
                isToday && hour === today.getHours() && 'bg-primary/5',
              )}
            />
          ))}

          <div className='absolute inset-y-0 left-2 right-2'>
            {layouts.map(
              ({ event, segmentStart, segmentEnd, lane, totalColumns }) => {
                const startHour =
                  segmentStart.getHours() + segmentStart.getMinutes() / 60;
                const duration =
                  (segmentEnd.getTime() - segmentStart.getTime()) /
                  (1000 * 60 * 60);
                const horizontalStyle = getHorizontalPositionStyles(
                  lane,
                  totalColumns,
                  EVENT_COLUMN_GAP_REM,
                );

                return (
                  <div
                    key={event._id}
                    onClick={() => onEventClick(event)}
                    className='absolute bg-primary/15 border-l-3 border-primary rounded-md px-1.5 py-1 cursor-pointer hover:bg-primary/25 transition-all shadow-sm hover:shadow-md'
                    style={{
                      ...horizontalStyle,
                      top: `${startHour * TIME_SLOT_HEIGHT_REM}rem`,
                      height: `${Math.max(duration * TIME_SLOT_HEIGHT_REM, 1.5)}rem`,
                    }}
                  >
                    <div className='text-[10px] font-semibold text-primary sm:text-[11px]'>
                      {formatTimeFromDate(segmentStart)} -{' '}
                      {formatTimeFromDate(segmentEnd)}
                    </div>
                    <div className='text-[11px] leading-tight font-medium truncate sm:text-xs'>
                      {event.title}
                    </div>
                  </div>
                );
              },
            )}
          </div>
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
  onDayClick,
  isMobile,
}: {
  currentDate: Date;
  events: ScheduleEvent[];
  onEventClick: (event: ScheduleEvent) => void;
  onDayClick: (date: Date, events: ScheduleEvent[]) => void;
  isMobile: boolean;
}) => {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: endOfWeek(currentDate, { weekStartsOn: 0 }),
  });
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const today = new Date();

  const weekDayLayouts = weekDays.map((day) => {
    const dayEventSegments = buildDayEventSegments(events, day);
    const { layouts, overflowIndicators } = layoutEventSegments(
      dayEventSegments,
      MAX_WEEK_VISIBLE_COLUMNS,
    );
    const maxVisibleColumns = layouts.reduce((maxColumns, layout) => {
      return Math.max(
        maxColumns,
        Math.min(layout.totalColumns, MAX_WEEK_VISIBLE_COLUMNS),
      );
    }, 1);

    return {
      day,
      layouts,
      overflowIndicators,
      orderedDayEvents: dayEventSegments.map(({ event }) => event),
      maxVisibleColumns,
    };
  });

  const maxWeekColumns = weekDayLayouts.reduce(
    (maxColumns, dayLayout) =>
      Math.max(maxColumns, dayLayout.maxVisibleColumns),
    1,
  );
  const weekTimeColumnWidth = isMobile ? 52 : 60;
  const weekDayBaseWidth = isMobile ? 96 : 104;
  const weekDayMinWidth = weekDayBaseWidth * maxWeekColumns;
  const weekGridTemplateColumns = `${weekTimeColumnWidth}px repeat(7, minmax(${weekDayMinWidth}px, 1fr))`;

  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      <div className='overflow-x-auto'>
        <div>
          <div
            className='grid border-b bg-muted/20'
            style={{ gridTemplateColumns: weekGridTemplateColumns }}
          >
            <div className='border-r' />
            {weekDayLayouts.map(({ day }) => {
              const isToday = isSameDay(day, today);
              return (
                <div
                  key={day.toString()}
                  className={cn(
                    'border-r py-1.5 text-center md:py-2',
                    isToday && 'bg-primary/10',
                  )}
                >
                  <div
                    className={cn(
                      'mb-0.5 text-[10px] font-medium uppercase tracking-[0.01em] text-muted-foreground md:text-[11px]',
                      isToday && 'text-primary',
                    )}
                  >
                    {format(day, isMobile ? 'EE' : 'EEE', { locale: ptBR })}
                  </div>
                  <div
                    className={cn(
                      'text-xs font-semibold md:text-sm',
                      isToday && 'text-primary',
                    )}
                  >
                    {format(day, 'd')}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className='grid'
            style={{ gridTemplateColumns: weekGridTemplateColumns }}
          >
            <div className='border-r bg-muted/20'>
              {hours.map((hour) => (
                <div
                  key={hour}
                  className='h-12 border-b pr-1.5 pt-0.5 text-right text-[9px] font-medium text-muted-foreground md:pr-2 md:text-[10px]'
                >
                  {hour.toString().padStart(2, '0')}:00
                </div>
              ))}
            </div>

            {weekDayLayouts.map(
              ({ day, layouts, overflowIndicators, orderedDayEvents }) => {
                return (
                  <div key={day.toString()} className='relative border-r'>
                    {hours.map((hour) => (
                      <div
                        key={hour}
                        className='h-12 border-b border-border/40'
                      />
                    ))}

                    <div className='absolute inset-y-0 left-1 right-1'>
                      {layouts
                        .filter(({ hiddenInView }) => !hiddenInView)
                        .map(
                          ({
                            event,
                            segmentStart,
                            segmentEnd,
                            lane,
                            totalColumns,
                          }) => {
                            const visibleColumns = Math.min(
                              totalColumns,
                              MAX_WEEK_VISIBLE_COLUMNS,
                            );
                            const startHour =
                              segmentStart.getHours() +
                              segmentStart.getMinutes() / 60;
                            const duration =
                              (segmentEnd.getTime() - segmentStart.getTime()) /
                              (1000 * 60 * 60);
                            const horizontalStyle = getHorizontalPositionStyles(
                              lane,
                              visibleColumns,
                              EVENT_COLUMN_GAP_REM,
                            );

                            return (
                              <div
                                key={event._id}
                                onClick={() => onEventClick(event)}
                                className='absolute cursor-pointer rounded-sm border-l-2 border-primary bg-primary/15 px-1 py-0.5 text-[10px] transition-all hover:bg-primary/25 md:text-[11px]'
                                style={{
                                  ...horizontalStyle,
                                  top: `${startHour * TIME_SLOT_HEIGHT_REM}rem`,
                                  height: `${Math.max(duration * TIME_SLOT_HEIGHT_REM, 1.4)}rem`,
                                }}
                              >
                                <div className='truncate leading-tight font-medium'>
                                  {event.title}
                                </div>
                                <div className='text-[9px] text-muted-foreground md:text-[10px]'>
                                  {formatTimeFromDate(segmentStart)} -{' '}
                                  {formatTimeFromDate(segmentEnd)}
                                </div>
                              </div>
                            );
                          },
                        )}

                      {overflowIndicators.map((indicator) => {
                        const startHour =
                          indicator.start.getHours() +
                          indicator.start.getMinutes() / 60;

                        return (
                          <button
                            key={`${day.toISOString()}-${indicator.start.toISOString()}`}
                            onClick={() => onDayClick(day, orderedDayEvents)}
                            className='absolute right-0 z-20 rounded-md bg-background/90 px-1 py-0.5 text-[9px] font-semibold text-primary shadow-sm ring-1 ring-border/60 hover:bg-background md:text-[10px]'
                            style={{
                              top: `${startHour * TIME_SLOT_HEIGHT_REM}rem`,
                            }}
                          >
                            +{indicator.hiddenCount}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              },
            )}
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
        <div className='min-w-[620px] md:min-w-0'>
          <div className='grid grid-cols-7 border-b bg-gradient-to-b from-muted/30 to-muted/10'>
            {weekDays.map((day, index) => (
              <div
                key={`${day}-${index}`}
                className='py-2 text-center text-[10px] font-semibold text-foreground/80 md:py-2.5 md:text-xs'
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
              const maxVisibleEvents = isMobile ? 4 : 6;
              const visibleEvents = dayEvents.slice(0, maxVisibleEvents);

              return (
                <div
                  key={dateKey}
                  onClick={() => onDayClick(day, dayEvents)}
                  className={cn(
                    'min-h-20 cursor-pointer p-1.5 transition-all hover:bg-muted/20 md:min-h-28 md:p-2',
                    !isCurrentMonth && 'bg-muted/5 text-muted-foreground',
                    isToday && 'bg-primary/5',
                  )}
                >
                  <div className='mb-1 flex items-center md:mb-1.5'>
                    <div
                      className={cn(
                        'flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold transition-all md:h-6 md:w-6 md:text-xs',
                        isToday &&
                          'bg-primary text-primary-foreground shadow-sm',
                        !isToday && 'hover:bg-muted/50',
                      )}
                    >
                      {day.getDate()}
                    </div>
                  </div>

                  <div className='space-y-1 md:grid md:grid-cols-2 md:gap-1 md:space-y-0'>
                    {visibleEvents.map((event) => (
                      <div
                        key={event._id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick(event);
                        }}
                        className='cursor-pointer rounded-sm border-l-2 border-primary bg-primary/10 px-1.5 py-0.5 text-[10px] shadow-sm transition-all hover:bg-primary/20 md:rounded-md md:px-1.5 md:py-1 md:text-[11px]'
                      >
                        <div className='truncate leading-tight font-semibold text-foreground'>
                          {event.title}
                        </div>
                        <div className='text-[9px] font-medium text-muted-foreground md:text-[10px]'>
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
                        className='cursor-pointer pt-0.5 text-center text-[9px] font-semibold text-primary hover:underline md:col-span-2 md:text-[10px]'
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
