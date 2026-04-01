import {
  Settings02Icon,
  Wrench01Icon,
  ArtificialIntelligence01Icon as Brain,
  SparklesIcon as Sparkles,
  SchoolIcon as GraduationCap,
} from 'hugeicons-react';
import medxLogoWhite from '@/assets/images/medx-vertical-branca.png';
import medxLogo from '@/assets/images/medx-vertical.png';
import { Head } from '@/components/seo';

export const MaintenanceScreen = () => {
  return (
    <>
      <Head title='Manutenção | MedX' />

      <div className='min-h-screen flex relative overflow-hidden'>
        <div className='fixed inset-0 -z-50 overflow-hidden'>
          <div className='absolute inset-0 bg-linear-to-br from-background via-card to-background' />
          <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-float-slow' />
          <div className='absolute top-1/3 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-float-medium' />
          <div className='absolute bottom-1/4 left-1/3 w-72 h-72 bg-primary-lighter/20 rounded-full blur-[90px] animate-float-fast' />
          <div className='absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/80' />
        </div>

        <style>{`
          @keyframes float-slow {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(30px, -30px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
          @keyframes float-medium {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(-40px, 40px) scale(1.2); }
          }
          @keyframes float-fast {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(20px, -40px) scale(1.15); }
            50% { transform: translate(-30px, -20px) scale(0.85); }
            75% { transform: translate(40px, 30px) scale(1.1); }
          }
          .animate-float-slow { animation: float-slow 20s ease-in-out infinite; }
          .animate-float-medium { animation: float-medium 15s ease-in-out infinite; }
          .animate-float-fast { animation: float-fast 12s ease-in-out infinite; }
        `}</style>

        <div className='flex-1 flex items-center justify-center p-6 md:p-10 relative z-10'>
          <div className='w-full max-w-2xl'>
            <div className='flex justify-center mb-8'>
              <img
                src={medxLogo}
                alt='MedXStudy Logo'
                className='h-10 w-auto dark:hidden'
              />
              <img
                src={medxLogoWhite}
                alt='MedXStudy Logo'
                className='h-10 w-auto hidden dark:block'
              />
            </div>

            <div className='mx-auto max-w-md bg-card/50 backdrop-blur-xl border border-secondary/30 rounded-2xl p-8 md:p-10 shadow-[0_0_50px_rgba(27,100,211,0.2)] text-center'>
              <div className='relative mb-8 flex justify-center'>
                <div className='absolute inset-0 m-auto size-24 animate-pulse rounded-full bg-primary/20 blur-2xl'></div>
                <div className='relative flex size-24 items-center justify-center rounded-3xl border border-primary/30 bg-primary/10 shadow-sm'>
                  <Wrench01Icon className='size-12 text-primary' />
                </div>
              </div>

              <h1 className='text-3xl font-bold mb-4 tracking-tight md:text-4xl text-foreground'>
                Sistema em Manutenção 🚧
              </h1>

              <p className='mx-auto max-w-lg text-muted-foreground md:text-lg mb-8'>
                Estamos preparando o ambiente de{' '}
                <strong className='text-foreground'>Produção</strong> para lhe
                entregar uma experiência ainda melhor. Todos os dados estão
                sendo migrados com segurança.
              </p>

              <div className='rounded-2xl border border-border/60 bg-muted/30 p-5 shadow-inner'>
                <p className='flex flex-col md:flex-row items-center justify-center gap-2 text-sm font-medium'>
                  <Settings02Icon className='size-4 animate-spin text-primary shrink-0' />
                  Aguarde, voltaremos online em breve.
                </p>
              </div>
            </div>

            <div className='mt-8 text-center'>
              <p className='text-sm text-muted-foreground/60 italic'>
                Study Different. Think Smart. Care Better
              </p>
            </div>
          </div>
        </div>

        <div className='hidden lg:flex flex-1 items-center justify-center p-10 relative'>
          <div className='max-w-lg space-y-8'>
            <div className='text-center mb-12'>
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-6'>
                <Sparkles className='w-4 h-4' />
                <span>PLATAFORMA COMPLETA</span>
              </div>
              <h2 className='text-4xl md:text-5xl font-bold mb-4 leading-tight'>
                Aprenda a{' '}
                <span className='text-transparent bg-clip-text bg-linear-to-r from-primary to-primary-lighter'>
                  pensar
                </span>{' '}
                como médico
              </h2>
              <p className='text-xl text-muted-foreground'>
                Não apenas memorize. Desenvolva raciocínio clínico real.
              </p>
            </div>

            <div className='space-y-6'>
              <div className='flex items-start gap-4 bg-card/30 backdrop-blur-sm border border-secondary/20 rounded-xl p-6 transition-all'>
                <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                  <Brain className='w-6 h-6 text-primary' />
                </div>
                <div>
                  <h3 className='text-lg font-bold mb-1'>IA Personalizada</h3>
                  <p className='text-sm text-muted-foreground'>
                    O GENOME AI mapeia seu perfil cognitivo e adapta o conteúdo
                    ao seu ritmo.
                  </p>
                </div>
              </div>
              <div className='flex items-start gap-4 bg-card/30 backdrop-blur-sm border border-secondary/20 rounded-xl p-6 transition-all'>
                <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                  <GraduationCap className='w-6 h-6 text-primary' />
                </div>
                <div>
                  <h3 className='text-lg font-bold mb-1'>
                    Conteúdo Direto ao Ponto
                  </h3>
                  <p className='text-sm text-muted-foreground'>
                    Resumos e mapas mentais focados no que você realmente
                    precisa saber.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
