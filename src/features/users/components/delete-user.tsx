import { Delete01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { ActionItem } from '@/components/ui/table/action-item';
import { useUser } from '@/lib/auth';

import { useDeleteUser } from '../api/delete-user';

type DeleteUserProps = {
  id: string;
};

export const DeleteUser = ({ id }: DeleteUserProps) => {
  const { data: user } = useUser();

  const deleteUserMutation = useDeleteUser({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Usuário deletado com sucesso',
        });
      },
    },
  });

  if (user?._id === id || !user) return null;

  return (
    <ConfirmationDialog
      icon='danger'
      title='Remover usuário'
      body='Tem certeza que deseja remover este usuário?'
      triggerButton={
        <ActionItem>
          <Delete01Icon className='h-4 w-4' />
          Remover
        </ActionItem>
      }
      confirmButton={
        <Button
          isLoading={deleteUserMutation.isPending}
          type='button'
          variant='destructive'
          onClick={() => deleteUserMutation.mutate({ userId: id })}
        >
          Remover usuário
        </Button>
      }
    />
  );
};
