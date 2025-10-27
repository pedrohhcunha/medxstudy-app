import { useState, useCallback } from 'react';

export interface StepConfig {
  label: string;
  description?: string;
  optional?: boolean;
}

interface UseStepperProps {
  initialStep?: number;
  steps: StepConfig[];
}

export const useStepper = ({ initialStep = 0, steps }: UseStepperProps) => {
  const [activeStep, setActiveStep] = useState(initialStep);

  const nextStep = useCallback(() => {
    setActiveStep((prev) => {
      const nextIndex = prev + 1;
      if (nextIndex < steps.length) {
        return nextIndex;
      }
      return prev;
    });
  }, [steps.length]);

  const prevStep = useCallback(() => {
    setActiveStep((prev) => {
      const prevIndex = prev - 1;
      if (prevIndex >= 0) {
        return prevIndex;
      }
      return prev;
    });
  }, []);

  const resetSteps = useCallback(() => {
    setActiveStep(initialStep);
  }, [initialStep]);

  const setStep = useCallback(
    (index: number) => {
      if (index >= 0 && index < steps.length) {
        setActiveStep(index);
      }
    },
    [steps.length]
  );

  const isDisabledStep = activeStep === 0;
  const isLastStep = activeStep === steps.length - 1;
  const isOptionalStep = steps[activeStep]?.optional ?? false;

  return {
    activeStep,
    nextStep,
    prevStep,
    resetSteps,
    setStep,
    isDisabledStep,
    isLastStep,
    isOptionalStep,
    steps,
  };
};
