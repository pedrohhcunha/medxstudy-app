import * as React from 'react';
import { ContentLayout } from './content-layout';

type OnboardingLoadingLayoutProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
};

export const OnboardingLoadingLayout = ({
  title = 'Onboarding',
  description = 'Carregando...',
}: OnboardingLoadingLayoutProps) => {
  return (
    <ContentLayout title={title}>
      <div className='flex items-center justify-center h-[calc(100vh-70px)] w-full'>
        <div className='flex flex-col items-center gap-4'>
          <svg
            className='h-12 w-12 animate-spin text-primary'
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            aria-hidden
          >
            <circle
              className='opacity-25'
              cx='12'
              cy='12'
              r='10'
              stroke='currentColor'
              strokeWidth='4'
            ></circle>
            <path
              className='opacity-75'
              fill='currentColor'
              d='M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z'
            ></path>
          </svg>
          <div className='text-center'>
            <p className='text-lg font-medium'>{description}</p>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
};
