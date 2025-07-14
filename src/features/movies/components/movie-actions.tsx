import { MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ActionItem } from '@/components/ui/table/action-item';
import { type Movie } from '@/types/api';

import { DeleteMovie } from './delete-movie';
import { UpdateMovie } from './update-movie';

interface MovieActionsProps {
  movie: Movie;
}

export const MovieActions = ({ movie }: MovieActionsProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='ghost' size='icon'>
          <MoreHorizontal className='h-4 w-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-48 p-1' align='end'>
        <UpdateMovie movieId={movie.id} movie={movie} />
        <DeleteMovie movieId={movie.id} />
      </PopoverContent>
    </Popover>
  );
};
