import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { ScheduleEvent } from '@/types/api';
import {
  Calendar01Icon,
  Clock01Icon,
  Location01Icon,
  UserMultipleIcon,
} from 'hugeicons-react';
import { DeleteEvent } from './delete-event';
import { UpdateEvent } from './update-event';

type EventViewDialogProps = {
  event: ScheduleEvent;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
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

export const EventViewDialog = ({
  event,
  open,
  onOpenChange,
}: EventViewDialogProps) => {
  const status = getEventStatus(event);

  const startDate = formatDate(event.startTime);
  const startTime = formatTime(event.startTime);
  const endTime = formatTime(event.endTime);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[550px]'>
        <DialogHeader>
          <div className='flex items-start gap-3 pr-8'>
            <DialogTitle className='text-xl font-semibold leading-tight flex-1'>
              {event.title}
            </DialogTitle>
            <Badge className={cn('text-xs', status.className)}>
              {status.label}
            </Badge>
          </div>
          <DialogDescription className='sr-only'>
            Detalhes do evento
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-4 pt-2'>
          {/* Descrição */}
          {event.description && (
            <div className='pb-2 border-b'>
              <p className='text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed'>
                {event.description}
              </p>
            </div>
          )}

          {/* Data e Hora */}
          <div className='flex items-start gap-3'>
            <Calendar01Icon className='h-4 w-4 text-muted-foreground mt-0.5 shrink-0' />
            <div className='space-y-0.5'>
              <p className='text-sm font-medium'>
                {startDate.charAt(0).toUpperCase() + startDate.slice(1)}
              </p>
              <div className='flex items-center gap-2'>
                <Clock01Icon className='h-3 w-3 text-muted-foreground' />
                <p className='text-xs text-muted-foreground'>
                  {startTime} - {endTime}
                </p>
              </div>
            </div>
          </div>

          {/* Localização */}
          {event.location && (
            <div className='flex items-start gap-3'>
              <Location01Icon className='h-4 w-4 text-muted-foreground mt-0.5 shrink-0' />
              <div>
                <p className='text-sm'>{event.location}</p>
              </div>
            </div>
          )}

          {/* Participantes */}
          {event.attendees && event.attendees.length > 0 && (
            <div className='flex items-start gap-3 pt-2 border-t'>
              <UserMultipleIcon className='h-4 w-4 text-muted-foreground mt-0.5 shrink-0' />
              <div className='flex-1'>
                <p className='text-xs font-medium text-muted-foreground mb-2'>
                  Participantes
                </p>
                <div className='flex flex-wrap gap-1.5'>
                  {event.attendees.map((attendee, index) => (
                    <Badge
                      key={index}
                      variant='secondary'
                      className='text-xs font-normal'
                    >
                      {attendee}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className='flex-row justify-end gap-2 pt-4 border-t'>
          <UpdateEvent eventId={event._id} event={event} />
          <DeleteEvent id={event._id} />
        </DialogFooter>
        
      </DialogContent>
    </Dialog>
  );
};
