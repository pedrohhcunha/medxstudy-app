import { IconMail, IconLoader, IconCheck } from '@tabler/icons-react';
import { useResendPassword } from '../api/resend-password';
import { toast } from '@/components/ui/sonner';
import { ActionItem } from '@/components/ui/table/action-item';

interface ResendPasswordProps {
  userId: number;
}

export const ResendPassword = ({ userId }: ResendPasswordProps) => {
  const resendPasswordMutation = useResendPassword({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Senha reenviada com sucesso',
        });
      },
    },
  });

  return (
    <ActionItem
      onClick={() => resendPasswordMutation.mutate({ userId })}
      disabled={
        resendPasswordMutation.isPending || resendPasswordMutation.isSuccess
      }
    >
      {resendPasswordMutation.isSuccess && <IconCheck className='size-4' />}
      {resendPasswordMutation.isPending && (
        <IconLoader className='size-4 animate-spin' />
      )}
      {!resendPasswordMutation.isSuccess &&
        !resendPasswordMutation.isPending && <IconMail className='size-4' />}
      Reenviar convite
    </ActionItem>
  );
};
