import { AuthLayout } from '@/components/layouts';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { toast } from '@/components/ui/sonner';
import { paths } from '@/config/paths';
import { RegisterForm } from '@/features/auth/components/register-form';
import { AlertCircleIcon, LockKeyIcon } from 'hugeicons-react';
import { Link, useNavigate, useSearchParams } from 'react-router';

const STUDENT_REGISTRATION_ENABLED = false;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  //Se não está habilitado mostra uma mensagem avisando que está indisponível
  if (!STUDENT_REGISTRATION_ENABLED) {
    return (
      <AuthLayout
        title='Cadastro de Estudante'
        pageTitle='Cadastro Temporariamente Indisponível'
        pageSubtitle='O cadastro de novos alunos está temporariamente desabilitado'
      >
        <Card className='border-secondary/50'>
          <CardHeader className='text-center space-y-4 pb-6'>
            <div className='flex justify-center'>
              <div className='w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center'>
                <LockKeyIcon className='w-8 h-8 text-primary' />
              </div>
            </div>
            <CardTitle className='text-2xl font-bold'>
              Cadastro Indisponível
            </CardTitle>
            <CardDescription className='text-base'>
              No momento, não estamos aceitando novos cadastros de alunos.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div className='bg-muted/50 border border-secondary/30 rounded-lg p-4 space-y-3'>
              <div className='flex items-start gap-3'>
                <AlertCircleIcon className='w-5 h-5 text-primary mt-0.5 shrink-0' />
                <div className='space-y-2 text-sm'>
                  <p className='font-medium text-foreground'>
                    O que você pode fazer:
                  </p>
                  <ul className='space-y-2 text-muted-foreground list-disc list-inside'>
                    <li>
                      Entre na nossa{' '}
                      <Link
                        to={paths.home.getHref()}
                        className='text-primary underline-offset-4 hover:underline font-medium'
                      >
                        lista de espera
                      </Link>{' '}
                      para ser notificado quando o cadastro for reaberto
                    </li>
                    <li>
                      Se você já tem uma conta, faça{' '}
                      <Link
                        to={paths.auth.login.getHref()}
                        className='text-primary underline-offset-4 hover:underline font-medium'
                      >
                        login aqui
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className='flex flex-col gap-3'>
              <Link to={paths.home.getHref()}>
                <Button className='w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all border-primary shadow-sm hover:shadow-md text-base flex items-center justify-center gap-2 group'>
                  Ir para Lista de Espera
                </Button>
              </Link>
              <Link to={paths.auth.login.getHref()}>
                <Button
                  variant='outline'
                  className='w-full h-12 bg-white hover:bg-white/90 text-foreground font-semibold rounded-xl transition-all border-border shadow-sm hover:shadow-md text-base flex items-center justify-center gap-2 group'>
                  Fazer login
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title='Cadastro de Estudante'
      pageTitle='Crie sua conta'
      pageSubtitle='Comece sua jornada de estudos médicos hoje'
    >
      <RegisterForm
        onSuccess={() => {
          toast.success('Sucesso!', {
            description:
              'Conta de estudante criada com sucesso. Um e-mail de verificação foi enviado ao endereço cadastrado. Realize a verificação para ativar sua conta.',
          });
          navigate(
            `${redirectTo ? `${redirectTo}` : paths.app.dashboard.getHref()}`,
            {
              replace: true,
            }
          );
        }}
      />
    </AuthLayout>
  );
}
