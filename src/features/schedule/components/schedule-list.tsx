import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { EmptyState } from '@/components/ui/empty-state';
import { useFilterParams } from '@/hooks/use-filter-params';
import { cn } from '@/lib/utils';
import type { ScheduleEvent } from '@/types/api';
import { format } from 'date-fns';
import { Calendar01Icon } from 'hugeicons-react';
import { useSearchParams } from 'react-router';
import { useGetStudentEvents } from '../api/use-get-student-events';
import { EventActions } from './event-actions';
import { CreateEvent } from './create-event';

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatDay = (dateString: string) => {
  const date = new Date(dateString);
  return date.getDate().toString().padStart(2, '0');
};

const formatDateHeader = (dateString: string) => {
  const date = new Date(dateString);
  const dayName = date.toLocaleDateString('pt-BR', { weekday: 'long' });
  const day = date.getDate();
  const month = date.toLocaleDateString('pt-BR', { month: 'long' });

  return `${dayName.charAt(0).toUpperCase() + dayName.slice(1)}, ${day} de ${
    month.charAt(0).toUpperCase() + month.slice(1)
  }`;
};

const getEventStatus = (event: ScheduleEvent) => {
  const now = new Date();
  const startTime = new Date(event.startTime);
  const endTime = new Date(event.endTime);

  if (event.deletedAt) {
    return {
      label: 'Cancelada',
      color: 'destructive' as const,
      className: 'bg-red-100 text-red-700 dark:bg-red-950/20 dark:text-red-400',
    };
  }

  if (now > endTime) {
    return {
      label: 'Realizada',
      color: 'default' as const,
      className:
        'bg-green-100 text-green-700 dark:bg-green-950/20 dark:text-green-400',
    };
  }

  if (now >= startTime && now <= endTime) {
    return {
      label: 'Em andamento',
      color: 'secondary' as const,
      className:
        'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/20 dark:text-yellow-400',
    };
  }

  return {
    label: 'Agendada',
    color: 'secondary' as const,
    className:
      'bg-blue-100 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400',
  };
};

const truncateText = (text: string, maxLength: number = 120) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

const groupEventsByDate = (events: ScheduleEvent[]) => {
  const grouped: Record<string, ScheduleEvent[]> = {};

  events.forEach((event) => {
    const dateKey = new Date(event.startTime).toDateString();
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(event);
  });

  // Ordenar eventos dentro de cada grupo por horário
  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => {
      return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
    });
  });

  return grouped;
};

export const ScheduleList = () => {
  const [searchParams] = useSearchParams();
  const { currentFilters } = useFilterParams();

  const { data, isError, isLoading } = useGetStudentEvents({
    page: Number(searchParams.get('page') ?? 1),
    filters: currentFilters ?? undefined,
    limit: 1000,
    yearMonth: format(new Date(), 'yyyy-MM'),
  });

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
  const groupedEvents = groupEventsByDate(events);
  const sortedDates = Object.keys(groupedEvents).sort(
    (a, b) => new Date(a).getTime() - new Date(b).getTime(),
  );

  if (events.length === 0) {
    return (
      <EmptyState
        icon={<Calendar01Icon className='w-12 h-12' />}
        title='Nenhum evento encontrado'
        description='Sua agenda está vazia. Adicione um compromisso para começar a organizar seus estudos.'
        action={<CreateEvent />}
      />
    );
  }

  return (
    <div className='space-y-6'>
      {sortedDates.map((dateKey) => {
        const dayEvents = groupedEvents[dateKey];
        const firstEvent = dayEvents[0];
        const dateHeader = formatDateHeader(firstEvent.startTime);

        return (
          <div key={dateKey} className='space-y-2'>
            <h3 className='text-sm font-medium text-muted-foreground'>
              {dateHeader}
            </h3>
            <div className='space-y-2'>
              {dayEvents.map((event) => {
                const status = getEventStatus(event);
                return (
                  <Card
                    key={event._id}
                    className={cn(
                      'cursor-pointer transition-colors hover:bg-accent/50',
                      event.deletedAt && 'opacity-60',
                    )}
                  >
                    <CardContent className='py-3 px-4'>
                      <div className='flex items-start gap-4'>
                        {/* Data e hora à esquerda */}
                        <div className='flex flex-col items-center flex-shrink-0 w-12'>
                          <span className='text-2xl font-bold text-muted-foreground'>
                            {formatDay(event.startTime)}
                          </span>
                          <span className='text-xs text-muted-foreground'>
                            {formatTime(event.startTime)}
                          </span>
                        </div>

                        {/* Conteúdo principal */}
                        <div className='flex-1 min-w-0'>
                          <div className='flex items-start justify-between gap-3'>
                            <div className='flex-1 min-w-0'>
                              {/* Título */}
                              <h4 className='font-semibold text-base text-foreground mb-1'>
                                {event.title}
                              </h4>

                              {/* Descrição */}
                              {event.description && (
                                <p className='text-xs text-muted-foreground line-clamp-1'>
                                  {truncateText(event.description, 100)}
                                </p>
                              )}

                              {/* Categoria/Tipo */}
                              {event.location && (
                                <p className='text-xs text-muted-foreground mb-0.5'>
                                  {event.location}
                                </p>
                              )}
                            </div>

                            {/* Badge de status e ações à direita */}
                            <div className='flex items-center gap-2 flex-shrink-0'>
                              <Badge
                                className={cn('text-xs', status.className)}
                              >
                                {status.label}
                              </Badge>
                              <EventActions event={event} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
