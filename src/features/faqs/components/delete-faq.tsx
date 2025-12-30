import { Delete01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/index';
import { ActionItem } from '@/components/ui/table/action-item';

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
        <ActionItem>
          <Delete01Icon className='h-4 w-4' />
          Remover
        </ActionItem>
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
