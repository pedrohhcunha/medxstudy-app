import * as React from 'react';
import { ArrowLeft01Icon, ArrowRight01Icon } from 'hugeicons-react';

import { useDisclosure } from '@/hooks/use-disclosure';

import { Button } from '../button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
  DrawerTitle,
  DrawerDescription,
} from '../drawer';

export type StepFormStep = {
  title?: string;
  description?: string;
  content: React.ReactNode;
  isValid?: boolean;
};

type StepFormDrawerProps = {
  isDone: boolean;
  triggerButton: React.ReactElement;
  title: string;
  steps: StepFormStep[];
  onSubmit: () => void;
  isSubmitting?: boolean;
  description?: string;
  onStepChange?: (step: number) => void;
};

export const StepFormDrawer = ({
  title,
  steps,
  isDone,
  triggerButton,
  onSubmit,
  isSubmitting = false,
  description,
  onStepChange,
}: StepFormDrawerProps) => {
  const { close, open, isOpen } = useDisclosure();
  const [currentStep, setCurrentStep] = React.useState(0);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const currentStepData = steps[currentStep];

  React.useEffect(() => {
    if (isDone) {
      close();
      setCurrentStep(0);
    }
  }, [isDone, close]);

  React.useEffect(() => {
    onStepChange?.(currentStep);
  }, [currentStep, onStepChange]);

  const handleNext = () => {
    if (!isLastStep) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (isLastStep) {
      onSubmit();
    }
  };

  const canProceedToNext = currentStepData?.isValid !== false;

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          close();
          setCurrentStep(0);
        } else {
          open();
        }
      }}
    >
      <DrawerTrigger asChild>{triggerButton}</DrawerTrigger>
      <DrawerContent className='flex max-w-[800px] flex-col justify-between sm:max-w-[540px] overflow-y-auto'>
        <div className='flex flex-col'>
          <DrawerHeader className='pb-4'>
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {(title || description) && (
              <DrawerDescription className={description ? '' : 'sr-only'}>
                {description ?? title}
              </DrawerDescription>
            )}

            <div className='flex items-center gap-2 pt-4'>
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    index <= currentStep ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>

            <div className='pt-4'>
              <h3 className='text-lg font-semibold'>
                {currentStepData?.title}
              </h3>
              {currentStepData?.description && (
                <p className='text-sm text-muted-foreground mt-1'>
                  {currentStepData.description}
                </p>
              )}
            </div>
          </DrawerHeader>

          <div className=' pb-4'>{currentStepData?.content}</div>
        </div>

        <DrawerFooter>
          <div className='flex gap-2'>
            <DrawerClose asChild>
              <Button variant='secondary' type='button'>
                Fechar
              </Button>
            </DrawerClose>

            <div className='flex gap-2 ml-auto'>
              {!isFirstStep && (
                <Button
                  variant='secondary'
                  type='button'
                  onClick={handlePrevious}
                  leftIcon={<ArrowLeft01Icon className='size-4' />}
                >
                  Anterior
                </Button>
              )}

              {!isLastStep ? (
                <Button
                  type='button'
                  onClick={handleNext}
                  disabled={!canProceedToNext}
                  rightIcon={<ArrowRight01Icon className='size-4' />}
                >
                  Próximo
                </Button>
              ) : (
                <Button
                  type='button'
                  onClick={handleSubmit}
                  isLoading={isSubmitting}
                  disabled={!canProceedToNext}
                >
                  Finalizar
                </Button>
              )}
            </div>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
