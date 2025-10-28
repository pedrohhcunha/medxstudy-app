import { IconMail, IconLoader, IconCheck } from '@tabler/icons-react';
import { useResendPassword } from '../api/resend-password';
import { toast } from '@/components/ui/sonner';
import { ActionItem } from '@/components/ui/table/action-item';

interface ResendPasswordProps {
  userId: string;
}

export const ResendPassword = ({ userId }: ResendPasswordProps) => {
  const { mutate, isPending, isSuccess } = useResendPassword({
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
      onClick={() => mutate({ userId })}
      disabled={isPending || isSuccess}
    >
      {isSuccess && <IconCheck className='size-4' />}
      {isPending && <IconLoader className='size-4 animate-spin' />}
      {!isSuccess && !isPending && <IconMail className='size-4' />}
      Reenviar convite
    </ActionItem>
  );
};
