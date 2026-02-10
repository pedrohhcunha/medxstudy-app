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

import { useDeleteDocument } from '../api/delete-document';

type DeleteDocumentProps = {
  id: string;
  fileName: string;
};

export const DeleteDocument = ({ id, fileName }: DeleteDocumentProps) => {
  const [open, setOpen] = useState(false);

  const deleteDocumentMutation = useDeleteDocument({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Documento removido com sucesso',
        });
        setOpen(false);
      },
    },
  });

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
            <DialogTitle className='text-lg'>Remover documento</DialogTitle>
          </div>
          <DialogDescription className='text-sm'>
            Tem certeza que deseja remover o documento &quot;{fileName}&quot;?
            Esta ação não pode ser desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant='secondary'
            onClick={() => setOpen(false)}
            disabled={deleteDocumentMutation.isPending}
          >
            Cancelar
          </Button>
          <Button
            variant='destructive'
            onClick={() => deleteDocumentMutation.mutate({ id })}
            disabled={deleteDocumentMutation.isPending}
          >
            {deleteDocumentMutation.isPending
              ? 'Removendo...'
              : 'Remover documento'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
