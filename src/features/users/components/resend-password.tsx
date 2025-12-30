import { Mail01Icon, Loading03Icon, Tick02Icon } from 'hugeicons-react';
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
      {isSuccess && <Tick02Icon className='size-4' />}
      {isPending && <Loading03Icon className='size-4 animate-spin' />}
      {!isSuccess && !isPending && <Mail01Icon className='size-4' />}
      Reenviar convite
    </ActionItem>
  );
};
