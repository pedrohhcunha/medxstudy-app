import { toast } from '@/components/ui/sonner';
import { Delete01Icon } from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { ActionItem } from '@/components/ui/table/action-item';
import { useDeleteEvent } from '../api/use-delete-event';

type DeleteEventProps = {
  id: string;
};

export const DeleteEvent = ({ id }: DeleteEventProps) => {
  const { isPending, mutateAsync } = useDeleteEvent(id);

  const handleDelete = async () => {
    try {
      await mutateAsync();
      toast.success('Evento deletado com sucesso');
    } catch (err: any) {
      console.error('Falha ao deletar evento', err?.message);
      toast.error('Falha ao deletar evento');
    }
  };

  return (
    <ConfirmationDialog
      icon='danger'
      title='Remover evento'
      body='Tem certeza que deseja remover esse evento? Esta ação não pode ser desfeita.'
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
          Remover evento
        </Button>
      }
    />
  );
};
