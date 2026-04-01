import { Link, useSearchParams } from 'react-router';
import {
  ArrowLeft01Icon,
  CheckmarkCircle02Icon,
  Mail01Icon,
  RefreshIcon,
} from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';
import { paths } from '@/config/paths';
import { useResendConfirmationEmail } from '@/features/auth/api/resend-confirmation-email';

const steps = [
  'Abra seu e-mail e procure por uma mensagem da MedXStudy',
  'Clique no link de confirmação dentro do e-mail',
  'Após confirmar, você será redirecionado automaticamente',
];

export default function AskEmailConfirmationPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');
  const { mutate: resendConfirmationEmail, isPending } =
    useResendConfirmationEmail({
      mutationConfig: {
        onSuccess: () => {
          toast.success('E-mail reenviado', {
            description:
              'Enviamos um novo link de confirmação para o seu e-mail.',
          });
        },
        onError: (error) => {
          toast.error('Erro ao reenviar e-mail', {
            description:
              (error as any)?.response?.data?.message ||
              error.message ||
              'Não foi possível reenviar o e-mail de confirmação.',
          });
        },
      },
    });

  return (
    <div className='min-h-screen bg-background px-4 py-10 sm:py-16'>
      <div className='mx-auto flex w-full max-w-2xl flex-col items-center text-center'>
        <div className='mb-8 flex size-24 items-center justify-center rounded-full bg-primary/10 text-primary'>
          <Mail01Icon className='size-10' />
        </div>

        <h1 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
          Verifique seu e-mail
        </h1>
        <p className='mt-4 max-w-xl text-base text-muted-foreground sm:text-lg'>
          Enviamos um link de confirmação para
        </p>
        <p className='mt-1 break-all text-lg font-semibold text-foreground'>
          {email || 'seu endereço de e-mail'}
        </p>

        <div className='mt-10 w-full rounded-2xl border border-border bg-card/50 p-6 text-left shadow-sm sm:p-7'>
          <p className='mb-4 text-xl font-semibold text-foreground'>
            Próximos passos:
          </p>
          <ol className='space-y-4'>
            {steps.map((step, index) => (
              <li key={step} className='flex items-start gap-3'>
                <span className='mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary'>
                  {index + 1}
                </span>
                <span className='text-base leading-relaxed text-muted-foreground'>
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className='mt-8 w-full space-y-4'>
          <Link
            to={paths.auth.emailConfirmed.getHref()}
            className='block w-full'
          >
            <Button
              type='button'
              className='h-12 w-full text-base font-semibold'
              leftIcon={<CheckmarkCircle02Icon className='size-4' />}
            >
              Já confirmei
            </Button>
          </Link>

          <Button
            type='button'
            variant='outline'
            className='h-12 w-full text-base'
            leftIcon={<RefreshIcon className='size-4' />}
            onClick={() => {
              if (!email) {
                toast.error('E-mail não encontrado', {
                  description:
                    'Não foi possível identificar o e-mail para reenvio.',
                });
                return;
              }

              resendConfirmationEmail({ email });
            }}
            disabled={isPending || !email}
            isLoading={isPending}
          >
            Reenviar e-mail
          </Button>

          <Link
            to={paths.auth.register.getHref()}
            className='inline-flex w-full items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'
          >
            <ArrowLeft01Icon className='size-4' />
            Voltar e usar outro e-mail
          </Link>
        </div>

        <p className='mt-10 text-center text-sm text-muted-foreground'>
          Não encontrou o e-mail? Verifique sua caixa de spam ou lixo
          eletrônico.
        </p>
      </div>
    </div>
  );
}
