import { MoreHorizontalIcon } from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { DeleteNote } from './delete-note';

interface NoteActionsProps {
  noteId: string;
}

export const NoteActions = ({ noteId }: NoteActionsProps) => {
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
        <DeleteNote id={noteId} />
      </PopoverContent>
    </Popover>
  );
};
