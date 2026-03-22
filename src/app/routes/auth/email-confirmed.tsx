import { Link } from 'react-router';
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  SparklesIcon,
} from 'hugeicons-react';

import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';

export default function EmailConfirmedPage() {
  return (
    <div className='min-h-screen bg-background px-4 py-10 sm:py-16'>
      <div className='mx-auto flex w-full max-w-3xl flex-col items-center text-center'>
        <div className='mb-8 flex size-24 items-center justify-center rounded-full bg-success/15 text-success'>
          <CheckmarkCircle02Icon className='size-10' />
        </div>

        <h1 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
          E-mail confirmado!
        </h1>

        <p className='mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg'>
          Sua conta foi verificada com sucesso. Agora você pode fazer login e
          começar a usar a MedXStudy.
        </p>

        <div className='mt-10 w-full rounded-2xl border border-border bg-card/50 p-6 text-left shadow-sm sm:p-8'>
          <div className='flex items-start gap-4 sm:gap-5'>
            <div className='mt-0.5 flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary'>
              <SparklesIcon className='size-7' />
            </div>

            <div>
              <p className='text-xl font-semibold text-foreground sm:text-2xl'>
                Bem-vindo(a) a MedXStudy!
              </p>
              <p className='mt-0 text-base leading-relaxed text-muted-foreground sm:text-lg'>
                Estamos prontos para transformar sua jornada de estudos.
              </p>
            </div>
          </div>
        </div>

        <Link to={paths.auth.login.getHref()} className='mt-10 w-full'>
          <Button
            type='button'
            className='h-12 w-full text-base font-semibold'
            rightIcon={<ArrowRight01Icon className='size-5' />}
          >
            Fazer login
          </Button>
        </Link>
      </div>
    </div>
  );
}
