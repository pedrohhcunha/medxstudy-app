import { MoreHorizontalIcon } from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import type { ScheduleEvent } from '@/types/api';
import { DeleteEvent } from './delete-event';
import { UpdateEvent } from './update-event';
import { ViewEvent } from './view-event';

interface EventActionsProps {
  event: ScheduleEvent;
}

export const EventActions = ({ event }: EventActionsProps) => {
  return (
    <Popover>
      <PopoverTrigger onClick={(e) => e.stopPropagation()} asChild>
        <Button variant='ghost' size='icon'>
          <MoreHorizontalIcon className='h-4 w-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        onClick={(e) => e.stopPropagation()}
        className='w-48 p-1'
        align='end'
      >
        <div className='flex flex-col'>
          <ViewEvent event={event} />
          <UpdateEvent eventId={event._id} event={event} />
          <DeleteEvent id={event._id} />
        </div>
      </PopoverContent>
    </Popover>
  );
};
