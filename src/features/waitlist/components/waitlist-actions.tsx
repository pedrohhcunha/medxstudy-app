import { ViewIcon, MoreVerticalIcon } from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import type { Waitlist } from '../types';

interface WaitlistActionsProps {
  waitlist: Waitlist;
  onView: (waitlist: Waitlist) => void;
}

export const WaitlistActions = ({
  waitlist,
  onView,
}: WaitlistActionsProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon-sm'>
          <MoreVerticalIcon className='size-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-48'>
        <DropdownMenuItem onClick={() => onView(waitlist)}>
          <ViewIcon className='size-4 mr-2' />
          Visualizar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
