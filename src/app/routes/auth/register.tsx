import logo from '@/assets/images/medx-vertical.png';
import { MarketingArea } from '@/components/layouts';
import { AuthLayout } from '@/components/layouts/auth-layout';
import { toast } from '@/components/ui/sonner';
import { paths } from '@/config/paths';
import { RegisterForm } from '@/features/auth/components/register-form';
import { Link, useNavigate, useSearchParams } from 'react-router';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  return (
    <AuthLayout title='Cadastro de Estudante'>
      <div className='grid min-h-svh lg:grid-cols-2'>
        <div className='flex flex-col gap-4 p-6 md:p-10'>
          <div className='flex justify-center gap-2 md:justify-start'>
            <Link
              to={paths.home.path}
              className='flex items-center gap-2 font-medium'
            >
              <div>
                <img src={logo} alt='Logo' className='h-6 w-auto' />
              </div>
            </Link>
          </div>
          <div className='flex flex-1 items-center justify-center'>
            <div className='w-full max-w-xs'>
              <RegisterForm
                onSuccess={() => {
                  toast.success('Sucesso!', {
                    description:
                      'Conta de estudante criada com sucesso. Faça login para iniciar seu teste gratuito.',
                  });
                  navigate(
                    `${
                      redirectTo
                        ? `${redirectTo}`
                        : paths.app.dashboard.getHref()
                    }`,
                    {
                      replace: true,
                    }
                  );
                }}
              />
            </div>
          </div>
        </div>
        <MarketingArea />
      </div>
    </AuthLayout>
  );
}
