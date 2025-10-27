import React from 'react';
import { cn } from '@/lib/utils';

interface StepsProps {
  activeStep: number;
  children: React.ReactNode;
  className?: string;
}

export const Steps = ({ activeStep, children, className }: StepsProps) => {
  return (
    <div className={cn('w-full', className)}>
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, {
            isActive: index === activeStep,
            isCompleted: index < activeStep,
          });
        }
        return child;
      })}
    </div>
  );
};

interface StepProps {
  label: string;
  description?: string;
  children?: React.ReactNode;
  isActive?: boolean;
  isCompleted?: boolean;
}

export const Step = ({ label, description, children, isActive }: StepProps) => {
  return (
    <>
      {isActive && (
        <div className='space-y-6'>
          <div className='space-y-2'>
            <h2 className='text-lg font-semibold'>{label}</h2>
            {description && (
              <p className='text-sm text-muted-foreground'>{description}</p>
            )}
          </div>
          <div className='animate-in fade-in duration-300'>{children}</div>
        </div>
      )}
    </>
  );
};

interface StepIndicatorProps {
  steps: Array<{ label: string; description?: string }>;
  activeStep: number;
}

export const StepIndicator = ({ steps, activeStep }: StepIndicatorProps) => {
  return (
    <div className='mb-8'>
      <div className='flex items-center justify-center gap-2 mb-6'>
        {steps.map((_step, index) => (
          <div key={index} className='flex items-center'>
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                index <= activeStep
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {index + 1}
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'w-8 h-px transition-colors mx-4',
                  index < activeStep ? 'bg-primary' : 'bg-muted'
                )}
              />
            )}
          </div>
        ))}
      </div>
      <div className='text-center space-y-1'>
        <div className='text-sm font-medium'>{steps[activeStep].label}</div>
        {steps[activeStep].description && (
          <div className='text-xs text-muted-foreground'>
            {steps[activeStep].description}
          </div>
        )}
      </div>
    </div>
  );
};
