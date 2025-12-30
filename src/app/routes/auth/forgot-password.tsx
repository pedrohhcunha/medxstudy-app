import { useNavigate, useSearchParams } from 'react-router';
import { toast } from '@/components/ui/sonner';
import { AuthLayout } from '@/components/layouts';
import { paths } from '@/config/paths';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  return (
    <AuthLayout
      title='Recuperar senha'
      pageTitle='Esqueceu sua senha?'
      pageSubtitle='Enviaremos um link de recuperação para seu e-mail'
    >
      <ForgotPasswordForm
        onSuccess={() => {
          toast.success('Sucesso!', {
            description: 'Link de recuperação enviado com sucesso',
          });
          navigate(
            `${redirectTo ? `${redirectTo}` : paths.app.dashboard.getHref()}`,
            { replace: true },
          );
        }}
        onError={() => {
          toast.error('Erro!', {
            description: 'Erro ao enviar link de recuperação',
          });
        }}
      />
    </AuthLayout>
  );
}
