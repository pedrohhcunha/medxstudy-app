import { Checkbox as CheckboxRoot } from '@/components/ui/checkbox';
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';

type CheckboxProps = {
  registration: Partial<UseFormRegisterReturn>;
  error?: FieldError | undefined;
  className?: string;
};

export const Checkbox = ({ registration, error, className }: CheckboxProps) => {
  return (
    <CheckboxRoot
      id={registration.name}
      className={className}
      aria-invalid={error ? 'true' : 'false'}
      {...registration}
    />
  );
};
