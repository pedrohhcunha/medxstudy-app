import { Delete01Icon, Alert02Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { useUser } from '@/lib/auth';

import { useDeleteUser } from '../api/delete-user';

type DeleteUserProps = {
  id: string;
};

export const DeleteUser = ({ id }: DeleteUserProps) => {
  const { data: user } = useUser();
  const [open, setOpen] = useState(false);

  const deleteUserMutation = useDeleteUser({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Usuário deletado com sucesso',
        });
        setOpen(false);
      },
    },
  });

  if (user?._id === id || !user) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
          className='text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400 focus:bg-red-50 dark:focus:bg-red-900/20'
        >
          <Delete01Icon className='size-4 mr-2 text-red-400' />
          Remover
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <div className='flex items-center gap-3 mb-2'>
            <div className='size-11 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0'>
              <Alert02Icon className='size-5 text-red-600 dark:text-red-400' />
            </div>
            <DialogTitle className='text-lg'>Remover usuário</DialogTitle>
          </div>
          <DialogDescription className='text-sm'>
            Tem certeza que deseja remover este usuário? Esta ação não pode ser
            desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant='secondary'
            onClick={() => setOpen(false)}
            disabled={deleteUserMutation.isPending}
          >
            Cancelar
          </Button>
          <Button
            variant='destructive'
            onClick={() => deleteUserMutation.mutate({ userId: id })}
            disabled={deleteUserMutation.isPending}
          >
            {deleteUserMutation.isPending ? 'Removendo...' : 'Remover usuário'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
