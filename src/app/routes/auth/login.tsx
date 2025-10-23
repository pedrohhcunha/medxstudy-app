import { LoginForm } from '@/features/auth/components/login-form';

import { Link, useNavigate, useSearchParams } from 'react-router';
import { paths } from '@/config/paths';
import logo from '@/assets/images/medx-vertical.png';
import { AuthLayout, MarketingArea } from '@/components/layouts';

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  return (
    <AuthLayout title='Login'>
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
              <LoginForm
                onSuccess={() =>
                  navigate(
                    `${
                      redirectTo
                        ? `${redirectTo}`
                        : paths.app.dashboard.getHref()
                    }`,
                    {
                      replace: true,
                    }
                  )
                }
              />
            </div>
          </div>
        </div>
        <MarketingArea />
      </div>
    </AuthLayout>
  );
}
