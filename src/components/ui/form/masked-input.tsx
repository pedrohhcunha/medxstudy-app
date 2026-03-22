import * as React from 'react';
import { Controller } from 'react-hook-form';
import type { Control, FieldValues, Path } from 'react-hook-form';

import { cn } from '@/lib/utils';

import {
  FieldWrapper,
  type FieldWrapperPassThroughProps,
} from './field-wrapper';

export interface MaskedInputProps<T extends FieldValues>
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'>,
    FieldWrapperPassThroughProps {
  name: Path<T>;
  control: Control<T>;
  mask: string | string[];
  className?: string;
  onChangeValue?: (value: string) => void;
}

function applySingleMask(value: string, mask: string): string {
  if (!value || !mask) return value || '';

  const cleanValue = value.replace(/\D/g, '');
  let maskedValue = '';
  let valueIndex = 0;

  for (let i = 0; i < mask.length && valueIndex < cleanValue.length; i++) {
    if (mask[i] === '0') {
      maskedValue += cleanValue[valueIndex];
      valueIndex++;
    } else {
      maskedValue += mask[i];
    }
  }

  return maskedValue;
}

function applyMask(value: string, mask: string | string[]): string {
  if (!value) return '';

  if (typeof mask === 'string') {
    return applySingleMask(value, mask);
  }

  const cleanValue = value.replace(/\D/g, '');

  const bestMask = mask.reduce((best, currentMask) => {
    const currentDigitCount = (currentMask.match(/0/g) || []).length;
    const bestDigitCount = (best.match(/0/g) || []).length;

    if (cleanValue.length <= currentDigitCount) {
      if (
        currentDigitCount < bestDigitCount ||
        bestDigitCount < cleanValue.length
      ) {
        return currentMask;
      }
    }

    return best;
  });

  return applySingleMask(value, bestMask);
}

function isValueMasked(value: string, mask: string | string[]): boolean {
  if (!value) return false;

  const masks = typeof mask === 'string' ? [mask] : mask;

  return masks.some((m) => {
    const maskPattern = m.replace(/0/g, '\\d').replace(/[./-]/g, '\\$&');
    const regex = new RegExp(`^${maskPattern}$`);
    return regex.test(value);
  });
}

export function MaskedInput<T extends FieldValues>({
  name,
  control,
  mask,
  label,
  error,
  className,
  onChangeValue,
  ...props
}: MaskedInputProps<T>) {
  return (
    <FieldWrapper label={label} error={error}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const maskedValue = applyMask(e.target.value, mask);
            field.onChange(maskedValue);
            if (onChangeValue) {
              onChangeValue(maskedValue);
            }
          };

          const displayValue = field.value
            ? isValueMasked(field.value, mask)
              ? field.value
              : applyMask(field.value, mask)
            : '';

          return (
            <input
              {...props}
              value={displayValue}
              onChange={handleChange}
              onBlur={field.onBlur}
              name={field.name}
              className={cn(
                'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex h-12 w-full min-w-0 rounded-xl border px-4 py-3 text-base outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
                'bg-transparent dark:bg-white/5 dark:backdrop-blur-[20px]',
                'border-input dark:border-white/10',
                'shadow-none dark:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1)]',
                'transition-all duration-200',
                'hover:border-border dark:hover:border-white/20 hover:bg-transparent dark:hover:bg-white/10',
                'focus:border-primary/50 focus:bg-transparent dark:focus:bg-white/10 focus:shadow-none dark:focus:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1),0_0_0_3px_rgba(27,100,211,0.1)]',
                'aria-invalid:border-destructive/50 aria-invalid:bg-transparent dark:aria-invalid:bg-destructive/5',
                'text-foreground dark:text-white',
                className,
              )}
            />
          );
        }}
      />
    </FieldWrapper>
  );
}
