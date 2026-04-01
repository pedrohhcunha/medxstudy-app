import * as React from 'react';
import { ContentLayout } from './content-layout';

type OnboardingFinishLayoutProps = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  onContinue?: () => void;
};

export const OnboardingFinishLayout = ({
  title = 'Onboarding',
  subtitle = 'Você finalizou o onboarding.',
  onContinue,
}: OnboardingFinishLayoutProps) => {
  return (
    <ContentLayout title={title}>
      <div className='flex items-center justify-center h-[calc(100vh-70px)] w-full'>
        <div className='flex flex-col items-center gap-4'>
          <h2 className='text-2xl font-semibold text-center'>{subtitle}</h2>
          <p className='text-sm text-muted-foreground text-center'>
            Obrigado por completar seu perfil. Você já pode começar a usar a
            plataforma.
          </p>
          <div className='mt-4'>
            <button
              onClick={onContinue}
              className='rounded-md bg-primary px-4 py-2 text-white hover:opacity-90'
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
};
