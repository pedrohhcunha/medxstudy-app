import { MoreHorizontalIcon } from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { type Student } from '@/types/api';

import { StudentView } from './student-view';

interface StudentActionsProps {
  student: Student;
}

export const StudentActions = ({ student }: StudentActionsProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='ghost' size='icon'>
          <MoreHorizontalIcon className='h-4 w-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-48 p-1' align='end'>
        <StudentView student={student} />
      </PopoverContent>
    </Popover>
  );
};
