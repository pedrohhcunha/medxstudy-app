import { ViewIcon } from 'hugeicons-react';
import { useState } from 'react';

import { ActionItem } from '@/components/ui/table/action-item';
import type { ScheduleEvent } from '@/types/api';
import { EventViewDialog } from './event-view-dialog';

type ViewEventProps = {
  event: ScheduleEvent;
};

export const ViewEvent = ({ event }: ViewEventProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ActionItem onClick={() => setIsOpen(true)}>
        <ViewIcon className='h-4 w-4' />
        Visualizar
      </ActionItem>
      <EventViewDialog event={event} open={isOpen} onOpenChange={setIsOpen} />
    </>
  );
};
