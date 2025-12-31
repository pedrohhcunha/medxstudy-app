import { Mail01Icon, Loading03Icon, Tick02Icon } from 'hugeicons-react';
import { useResendPassword } from '../api/resend-password';
import { toast } from '@/components/ui/sonner';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';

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
    <DropdownMenuItem
      onClick={() => mutate({ userId })}
      disabled={isPending || isSuccess}
    >
      {isSuccess && <Tick02Icon className='h-4 w-4 mr-2' />}
      {isPending && <Loading03Icon className='h-4 w-4 mr-2 animate-spin' />}
      {!isSuccess && !isPending && <Mail01Icon className='h-4 w-4 mr-2' />}
      Reenviar convite
    </DropdownMenuItem>
  );
};
