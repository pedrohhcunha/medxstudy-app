import { Trash2 } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { ActionItem } from '@/components/ui/table/action-item';
import { useDeleteMovie } from '../api/delete-movie';

type DeleteMovieProps = {
  movieId: number;
};

export const DeleteMovie = ({ movieId }: DeleteMovieProps) => {
  const deleteMovieMutation = useDeleteMovie({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Filme deletado com sucesso',
        });
      },
    },
  });

  return (
    <ConfirmationDialog
      icon='danger'
      title='Remover filme'
      body='Tem certeza que deseja remover este filme?'
      triggerButton={
        <ActionItem>
          <Trash2 className='h-4 w-4' />
          Remover
        </ActionItem>
      }
      confirmButton={
        <Button
          isLoading={deleteMovieMutation.isPending}
          type='button'
          variant='destructive'
          onClick={() => deleteMovieMutation.mutate({ movieId })}
        >
          Remover filme
        </Button>
      }
    />
  );
};
