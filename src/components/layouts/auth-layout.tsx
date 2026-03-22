import * as React from 'react';
import { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { Head } from '@/components/seo';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { tokenStorage } from '@/lib/token';
import medxLogoWhite from '@/assets/images/medx-vertical-branca.png';
import medxLogo from '@/assets/images/medx-vertical.png';
import {
  ArtificialIntelligence01Icon as Brain,
  SparklesIcon as Sparkles,
  SchoolIcon as GraduationCap,
} from 'hugeicons-react';
import { Role } from '@/types/api';

type LayoutProps = {
  children: React.ReactNode;
  title: string;
  pageTitle: string;
  pageSubtitle: string;
  disableAuthenticatedRedirect?: boolean;
};

export const AuthLayout = ({
  children,
  title,
  pageTitle,
  pageSubtitle,
  disableAuthenticatedRedirect = false,
}: LayoutProps) => {
  const user = useUser();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');
  const navigate = useNavigate();

  useEffect(() => {
    const hasToken = tokenStorage.hasToken();

    if (!disableAuthenticatedRedirect && user.data && hasToken) {
      let targetPath = paths.app.dashboard.getHref();

      if (user.data.role === Role.STUDENT) {
        targetPath = paths.student.home.getHref(user.data.studentId?._id!);
      }

      navigate(redirectTo ? redirectTo : targetPath, {
        replace: true,
      });
    }
  }, [disableAuthenticatedRedirect, user.data, navigate, redirectTo]);

  return (
    <>
      <Head title={title} />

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
            <Link to={paths.home.path} className='flex justify-center mb-8'>
              <img
                src={medxLogo}
                alt='MedX Study Logo'
                className='h-10 w-auto dark:hidden'
              />
              <img
                src={medxLogoWhite}
                alt='MedX Study Logo'
                className='h-10 w-auto hidden dark:block'
              />
            </Link>

            <div className='bg-card/50 backdrop-blur-xl border border-secondary/30 rounded-2xl p-8 md:p-10 shadow-[0_0_50px_rgba(27,100,211,0.2)]'>
              <div className='mb-8 text-center'>
                <h1 className='text-3xl font-bold mb-2 text-foreground'>
                  {pageTitle}
                </h1>
                <p className='text-muted-foreground text-sm'>{pageSubtitle}</p>
              </div>

              {children}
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
              <div className='flex items-start gap-4 bg-card/30 backdrop-blur-sm border border-secondary/20 rounded-xl p-6 hover:border-primary/30 transition-all'>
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

              <div className='flex items-start gap-4 bg-card/30 backdrop-blur-sm border border-secondary/20 rounded-xl p-6 hover:border-primary/30 transition-all'>
                <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                  <GraduationCap className='w-6 h-6 text-primary' />
                </div>
                <div>
                  <h3 className='text-lg font-bold mb-1'>
                    5 Módulos Integrados
                  </h3>
                  <p className='text-sm text-muted-foreground'>
                    NOTES, THINK, TEST, SIM e FLOW trabalham juntos pela sua
                    aprovação.
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-4 bg-card/30 backdrop-blur-sm border border-secondary/20 rounded-xl p-6 hover:border-primary/30 transition-all'>
                <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
                  <Sparkles className='w-6 h-6 text-primary' />
                </div>
                <div>
                  <h3 className='text-lg font-bold mb-1'>Validação Real</h3>
                  <p className='text-sm text-muted-foreground'>
                    Método testado e aprovado por quem já passou no que você
                    quer passar.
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
