import * as React from 'react';
import { Controller } from 'react-hook-form';
import type { Control, FieldValues, Path } from 'react-hook-form';

import { cn } from '@/lib/utils';

import {
  FieldWrapper,
  type FieldWrapperPassThroughProps,
} from './field-wrapper';

export interface CurrencyInputProps<T extends FieldValues>
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'value'>,
    FieldWrapperPassThroughProps {
  name: Path<T>;
  control: Control<T>;
  className?: string;
}

function formatToBRL(value: string | number): string {
  if (!value && value !== 0) return '';

  const numericValue = typeof value === 'string' ? parseFloat(value) : value;

  if (isNaN(numericValue)) return '';

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(numericValue);
}

function parseFromBRL(value: string): number {
  if (!value) return 0;

  const cleanValue = value
    .replace(/[R$\s]/g, '')
    .replace(/\./g, '')
    .replace(',', '.');

  const numericValue = parseFloat(cleanValue);

  return isNaN(numericValue) ? 0 : numericValue;
}

export function CurrencyInput<T extends FieldValues>({
  name,
  control,
  label,
  error,
  className,
  placeholder = 'R$ 0,00',
  ...props
}: CurrencyInputProps<T>) {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <FieldWrapper label={label} error={error}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const [displayValue, setDisplayValue] = React.useState(() =>
            field.value ? formatToBRL(field.value) : '',
          );

          const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const inputValue = e.target.value;

            const sanitizedValue = inputValue.replace(/[^0-9,]/g, '');

            setDisplayValue(sanitizedValue);

            const numericValue = parseFromBRL(sanitizedValue);
            field.onChange(numericValue);
          };

          const handleFocus = () => {
            setIsFocused(true);
            const rawValue = parseFromBRL(displayValue);
            if (rawValue) {
              const editableValue = rawValue.toFixed(2).replace('.', ',');
              setDisplayValue(editableValue);
            }
          };

          const handleBlur = () => {
            setIsFocused(false);
            const rawValue = parseFromBRL(displayValue);
            if (rawValue) {
              setDisplayValue(formatToBRL(rawValue));
            }
            field.onBlur();
          };

          React.useEffect(() => {
            if (field.value !== undefined && !isFocused) {
              setDisplayValue(formatToBRL(field.value));
            }
          }, [field.value, isFocused]);

          return (
            <input
              type='text'
              className={cn(
                'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-10 w-full min-w-0 rounded-md border bg-muted px-3 py-1 text-base outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
                className,
              )}
              value={displayValue}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              name={field.name}
              placeholder={placeholder}
              {...props}
            />
          );
        }}
      />
    </FieldWrapper>
  );
}
