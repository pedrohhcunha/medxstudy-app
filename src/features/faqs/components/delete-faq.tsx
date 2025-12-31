import { Delete01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';

import { useDeleteFaq } from '../api/delete-faq';

interface DeleteFaqProps {
  id: string;
}

export const DeleteFaq = ({ id }: DeleteFaqProps) => {
  const deleteFaqMutation = useDeleteFaq({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'FAQ removida com sucesso',
        });
      },
    },
  });

  return (
    <ConfirmationDialog
      icon='danger'
      title='Remover FAQ'
      body='Tem certeza que deseja remover esta FAQ? Esta ação não pode ser desfeita.'
      triggerButton={
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className='text-destructive focus:text-destructive'
        >
          <Delete01Icon className='size-4 mr-2' />
          Remover
        </DropdownMenuItem>
      }
      confirmButton={
        <Button
          isLoading={deleteFaqMutation.isPending}
          type='button'
          variant='destructive'
          onClick={() => deleteFaqMutation.mutate({ faqId: id })}
        >
          Remover FAQ
        </Button>
      }
    />
  );
};
