import { useNavigate, useSearchParams, Link } from 'react-router';
import { toast } from '@/components/ui/sonner';

import logo from '@/assets/images/medx-vertical.png';
import { AuthLayout, MarketingArea } from '@/components/layouts';
import { paths } from '@/config/paths';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  return (
    <AuthLayout title='Recuperar senha'>
      <div className='grid min-h-svh lg:grid-cols-2'>
        <div className='flex flex-col gap-4 p-6 md:p-10'>
          <div className='flex justify-center gap-2 md:justify-start'>
            <Link
              to={paths.home.path}
              className='flex items-center gap-2 font-medium'
            >
              <div className='flex items-center justify-center rounded-md bg-primary text-primary-foreground overflow-hidden'>
                <img src={logo} alt='Logo' className='h-6 w-auto' />
              </div>
              MedX Study
            </Link>
          </div>
          <div className='flex flex-1 items-center justify-center'>
            <div className='w-full max-w-xs'>
              <ForgotPasswordForm
                onSuccess={() => {
                  toast.success('Sucesso!', {
                    description: 'Link de recuperação enviado com sucesso',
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
                onError={() => {
                  toast.error('Erro!', {
                    description: 'Erro ao enviar link de recuperação',
                  });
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
