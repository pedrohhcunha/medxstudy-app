import { Delete01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { ActionItem } from '@/components/ui/table/action-item';
import { useDeleteNote } from '../api/use-delete-note';

type DeleteNoteProps = {
  id: string;
};

export const DeleteNote = ({ id }: DeleteNoteProps) => {
  const { isPending, mutateAsync } = useDeleteNote(id);

  const handleDelete = async () => {
    try {
      await mutateAsync();
      toast.success('Anotação deletada com sucesso');
    } catch (err: any) {
      console.error('Falha ao deletar anotação', err?.message);
      toast.error('Falha ao deletar anotação');
    }
  };

  return (
    <ConfirmationDialog
      icon='danger'
      title='Remover anotação'
      body='Tem certeza que deseja remover essa anotação'
      triggerButton={
        <ActionItem>
          <Delete01Icon className='h-4 w-4' />
          Remover
        </ActionItem>
      }
      confirmButton={
        <Button
          isLoading={isPending}
          type='button'
          variant='destructive'
          onClick={handleDelete}
        >
          Remover anotação
        </Button>
      }
    />
  );
};
