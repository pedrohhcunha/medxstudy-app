import { resetPasswordInputSchema, useResetPassword } from '@/lib/auth';
import { toast } from '@/components/ui/sonner';
import { Form, Input } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';
import { paths } from '@/config/paths';
import { tokenStorage } from '@/lib/token';
import { useQueryClient } from '@tanstack/react-query';

export function ResetPasswordForm({ token }: { token: string }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { resetPassword } = useResetPassword({
    onSuccess: async () => {
      tokenStorage.removeToken();
      queryClient.setQueryData(['authenticated-user'], null);
      queryClient.clear();
      toast.success('Sucesso!', {
        description: 'Senha redefinida com sucesso',
      });
      navigate(paths.auth.login.getHref(), { replace: true });
    },
    onError: () => {
      toast.error('Erro!', {
        description: 'Erro ao redefinir senha',
      });
    },
  });

  return (
    <Form
      onSubmit={(values) => {
        resetPassword.mutate({ data: values, token });
      }}
      schema={resetPasswordInputSchema}
    >
      {({ register, formState }) => (
        <>
          <Input
            type='password'
            label='Senha'
            registration={register('password')}
            error={formState.errors.password}
            placeholder='Digite sua senha'
          />
          <Input
            type='password'
            label='Confirmar senha'
            registration={register('confirmPassword')}
            error={formState.errors.confirmPassword}
            placeholder='Digite sua senha novamente'
          />
          <Button
            type='submit'
            isLoading={resetPassword.isPending}
            className='w-full mb-1'
          >
            Redefinir senha
          </Button>
        </>
      )}
    </Form>
  );
}
