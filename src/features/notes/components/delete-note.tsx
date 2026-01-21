import { Delete01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { useDeleteNote } from '../api/use-delete-note';
import { useNavigate } from 'react-router';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';

type DeleteNoteProps = {
  id: string;
  onDelete?: () => void;
};

export const DeleteNote = ({ id, onDelete }: DeleteNoteProps) => {
  const { isPending, mutateAsync } = useDeleteNote(id);
  const navigate = useNavigate();
  const { data: user } = useUser();

  const handleDelete = async () => {
    try {
      await mutateAsync();
      toast.success('Anotação deletada com sucesso');

      if (onDelete) {
        onDelete();
      } else if (user?.studentId?._id) {
        navigate(paths.student.notes.getHref(user.studentId._id));
      }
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
        <Button
          type='button'
          variant='ghost'
          size='icon'
          className='h-7 w-7'
          onClick={(e) => e.stopPropagation()}
        >
          <Delete01Icon className='h-4 w-4' />
          <span className='sr-only'>Remover anotação</span>
        </Button>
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
