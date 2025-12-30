import { LoginForm } from '@/features/auth/components/login-form';
import { useNavigate, useSearchParams } from 'react-router';
import { paths } from '@/config/paths';
import { AuthLayout } from '@/components/layouts';

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  return (
    <AuthLayout
      title='Login'
      pageTitle='Bem-vindo de volta'
      pageSubtitle='Continue sua jornada de aprendizado'
    >
      <LoginForm
        onSuccess={() =>
          navigate(
            `${redirectTo ? `${redirectTo}` : paths.app.dashboard.getHref()}`,
            { replace: true },
          )
        }
      />
    </AuthLayout>
  );
}
