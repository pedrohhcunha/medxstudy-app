import { Link } from 'react-router';
import { ArrowRight01Icon, UserAdd01Icon, Login01Icon } from 'hugeicons-react';

export const CTASection = () => {
  return (
    <section
      id='cta'
      aria-labelledby='cta-heading'
      className='relative py-32 px-6 overflow-hidden'
    >
      {/* Background glow */}
      <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
        <div className='w-150 h-75 bg-primary/15 rounded-full blur-[120px]' />
      </div>

      <div className='relative z-10 max-w-4xl mx-auto text-center'>
        <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold mb-8'>
          <span className='relative flex h-2 w-2'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75' />
            <span className='relative inline-flex rounded-full h-2 w-2 bg-primary' />
          </span>
          Plataforma disponível agora
        </div>

        <h2
          id='cta-heading'
          className='text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tight'
        >
          Pronto para estudar de{' '}
          <span className='text-transparent bg-clip-text bg-linear-to-r from-primary via-primary-lighter to-primary'>
            forma diferente?
          </span>
        </h2>

        <p className='text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed'>
          Crie sua conta gratuitamente e comece hoje a transformar a sua relação
          com o estudo da medicina.
        </p>

        <div className='flex flex-col sm:flex-row items-center justify-center gap-4 mb-6'>
          <Link
            to='/auth/register'
            className='group relative w-full sm:w-auto px-10 py-5 bg-linear-to-r from-primary to-primary-lighter hover:from-primary/90 hover:to-primary text-white text-lg font-bold rounded-xl transition-all shadow-[0_0_40px_rgba(27,100,211,0.4)] hover:shadow-[0_0_60px_rgba(27,100,211,0.7)] hover:scale-105 flex items-center justify-center gap-3'
            aria-label='Criar conta gratuita no MedX Study'
          >
            <UserAdd01Icon className='w-5 h-5' aria-hidden='true' />
            <span>Criar conta grátis</span>
            <ArrowRight01Icon
              className='w-5 h-5 group-hover:translate-x-2 transition-transform'
              aria-hidden='true'
            />
          </Link>

          <Link
            to='/auth/login'
            className='w-full sm:w-auto px-10 py-5 bg-background/50 backdrop-blur-sm border-2 border-secondary hover:border-primary text-foreground rounded-xl transition-all font-semibold hover:bg-secondary/10 text-lg flex items-center justify-center gap-2'
            aria-label='Entrar na minha conta MedX Study'
          >
            <Login01Icon className='w-5 h-5' aria-hidden='true' />
            Já tenho conta
          </Link>
        </div>

        <p className='text-xs text-muted-foreground/60'>
          Sem cartão de crédito &nbsp;·&nbsp; Cancele quando quiser
          &nbsp;·&nbsp; Dados protegidos pela LGPD
        </p>
      </div>
    </section>
  );
};
