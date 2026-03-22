import { AuthLayout } from '@/components/layouts';
import { useParams } from 'react-router';
import { ResetPasswordForm } from '@/features/auth/components/reset-password-form';

export default function ResetPasswordPage() {
  const { token } = useParams();

  return (
    <AuthLayout
      title='Redefinir senha'
      pageTitle='Nova senha'
      pageSubtitle='Digite sua nova senha para acessar sua conta'
      disableAuthenticatedRedirect
    >
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <div className='text-center text-destructive'>
          <p className='font-semibold mb-2'>Token não encontrado</p>
          <p className='text-sm text-muted-foreground'>
            O link de recuperação é inválido ou expirou
          </p>
        </div>
      )}
    </AuthLayout>
  );
}
