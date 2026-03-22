import { AuthLayout } from '@/components/layouts';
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
          navigate(paths.auth.askEmailConfirmation.getHref(email), {
            replace: true,
          });
        }}
      />
    </AuthLayout>
  );
}
