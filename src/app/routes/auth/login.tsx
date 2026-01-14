import { LoginForm } from '@/features/auth/components/login-form';
import { useSearchParams } from 'react-router';
import { AuthLayout } from '@/components/layouts';

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  return (
    <AuthLayout
      title='Login'
      pageTitle='Bem-vindo de volta'
      pageSubtitle='Continue sua jornada de aprendizado'
    >
      <LoginForm redirectTo={redirectTo} />
    </AuthLayout>
  );
}
