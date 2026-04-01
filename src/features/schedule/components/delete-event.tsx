import { toast } from '@/components/ui/sonner';
import { Delete01Icon } from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { useDeleteEvent } from '../api/use-delete-event';

type DeleteEventProps = {
  id: string;
  onDelete?: () => void;
};

export const DeleteEvent = ({ id, onDelete }: DeleteEventProps) => {
  const { isPending, mutateAsync } = useDeleteEvent(id);

  const handleDelete = async () => {
    try {
      await mutateAsync();
      toast.success('Evento deletado com sucesso');

      if (onDelete) {
        onDelete();
      }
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
        <Button
          variant='destructive'
          size='sm'
          leftIcon={<Delete01Icon className='size-4' />}
        >
          Remover
        </Button>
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
