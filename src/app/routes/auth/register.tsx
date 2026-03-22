import { AuthLayout } from '@/components/layouts';
import { toast } from '@/components/ui/sonner';
import { paths } from '@/config/paths';
import { RegisterForm } from '@/features/auth/components/register-form';
import { useNavigate } from 'react-router';

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <AuthLayout
      title='Cadastro de Estudante'
      pageTitle='Crie sua conta'
      pageSubtitle='Comece sua jornada de estudos médicos hoje'
    >
      <RegisterForm
        onSuccess={(email) => {
          toast.success('Sucesso!', {
            description:
              'Conta de estudante criada com sucesso. Um e-mail de verificação foi enviado ao endereço cadastrado. Realize a verificação para ativar sua conta.',
          });
          navigate(paths.auth.askEmailConfirmation.getHref(email), {
            replace: true,
          });
        }}
      />
    </AuthLayout>
  );
}
