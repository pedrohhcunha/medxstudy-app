import * as React from 'react';
import { type UseFormRegisterReturn } from 'react-hook-form';

import { cn } from '@/lib/utils';
import {
  Select as SelectPrimitive,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  FieldWrapper,
  type FieldWrapperPassThroughProps,
} from './field-wrapper';

type Option = {
  label: React.ReactNode;
  value: string | number | string[];
};

type SelectFieldProps = FieldWrapperPassThroughProps & {
  options: Option[];
  className?: string;
  defaultValue?: string;
  registration: Partial<UseFormRegisterReturn>;
  placeholder?: string;
};

export const Select = (props: SelectFieldProps) => {
  const {
    label,
    options,
    error,
    className,
    defaultValue,
    registration,
    placeholder = 'Selecione uma opção',
  } = props;

  return (
    <FieldWrapper label={label} error={error}>
      <SelectPrimitive
        defaultValue={defaultValue?.toString()}
        onValueChange={(value) =>
          registration.onChange?.({ target: { value } })
        }
        name={registration.name}
        {...registration}
      >
        <SelectTrigger className={cn('w-full', className)}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map(({ label, value }) => (
            <SelectItem key={label?.toString()} value={value.toString()}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectPrimitive>
    </FieldWrapper>
  );
};
