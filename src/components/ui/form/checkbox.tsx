import { Checkbox as CheckboxRoot } from '@/components/ui/checkbox';
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from 'react-hook-form';

type CheckboxProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  error?: FieldError | undefined;
  className?: string;
};

export const Checkbox = <T extends FieldValues>({
  name,
  control,
  error,
  className,
}: CheckboxProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <CheckboxRoot
          id={name}
          className={className}
          aria-invalid={error ? 'true' : 'false'}
          checked={field.value}
          onCheckedChange={field.onChange}
        />
      )}
    />
  );
};
