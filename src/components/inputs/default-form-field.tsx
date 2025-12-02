import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { MaskedInput } from '@/components/ui/form/masked-input';
import { Input } from '@/components/ui/input';
import { cepMask, cnpjMask, cpfMask, dateMask, phoneMask } from '@/lib/masks';
import { cn, convertDateFromISO, convertDateToISO } from '@/lib/utils';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';

type MaskType = 'phone' | 'cpf' | 'cnpj' | 'cep' | 'date';

const maskMap: Record<MaskType, string | string[]> = {
  phone: phoneMask,
  cpf: cpfMask,
  cnpj: cnpjMask,
  cep: cepMask,
  date: dateMask,
};

type DefaultFormFieldProps<T extends FieldValues, V = string | number> = {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'number' | 'tel' | 'password';
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  maskType?: MaskType;
  onChange?: (value: V) => void;
};

export function DefaultFormField<T extends FieldValues, V = string | number>({
  form,
  name,
  label,
  placeholder,
  type: propType = 'text',
  disabled = false,
  className,
  inputClassName,
  maskType,
  onChange,
}: DefaultFormFieldProps<T, V>) {
  const mask = maskType ? maskMap[maskType] : undefined;
  const isDateField = maskType === 'date';

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => {
        if (mask) {
          // For date fields, we need to convert between display format (dd/MM/yyyy) and ISO format (yyyy-MM-dd)
          if (isDateField) {
            // Apply mask function
            const applyDateMask = (value: string): string => {
              if (!value) return '';
              const cleanValue = value.replace(/\D/g, '');
              let maskedValue = '';
              let valueIndex = 0;
              const dateMaskPattern = '00/00/0000';

              for (
                let i = 0;
                i < dateMaskPattern.length && valueIndex < cleanValue.length;
                i++
              ) {
                if (dateMaskPattern[i] === '0') {
                  maskedValue += cleanValue[valueIndex];
                  valueIndex++;
                } else {
                  maskedValue += dateMaskPattern[i];
                }
              }
              return maskedValue;
            };

            // Convert stored ISO format (yyyy-MM-dd) to display format (dd/MM/yyyy) for rendering
            // If value is already in display format (contains /), use it as is
            const currentValue = field.value || '';
            const displayValue =
              currentValue.includes('/') || !currentValue
                ? currentValue
                : convertDateFromISO(currentValue);

            return (
              <FormItem className={cn('flex flex-col', className)}>
                <FormLabel htmlFor={name}>{label}</FormLabel>
                <FormControl>
                  <Input
                    type='text'
                    value={applyDateMask(displayValue)}
                    onChange={(e) => {
                      const rawValue = e.target.value;
                      const maskedValue = applyDateMask(rawValue);

                      // Store masked value temporarily while typing
                      field.onChange(maskedValue);
                    }}
                    onBlur={(e) => {
                      const value = e.target.value;
                      // Convert display format (dd/MM/yyyy) to ISO format (yyyy-MM-dd) when complete
                      if (value && value.length === 10) {
                        const isoValue = convertDateToISO(value);
                        field.onChange(isoValue);
                      } else if (!value || value.length === 0) {
                        field.onChange('');
                      }
                      field.onBlur();
                    }}
                    placeholder={placeholder ?? 'DD/MM/AAAA'}
                    disabled={disabled}
                    className={cn('h-12', inputClassName)}
                    aria-invalid={fieldState.invalid}
                    maxLength={10}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }

          return (
            <FormItem className={cn('flex flex-col', className)}>
              <FormLabel htmlFor={name}>{label}</FormLabel>
              <FormControl>
                <MaskedInput
                  name={name}
                  control={form.control}
                  mask={mask}
                  label=''
                  error={fieldState.error}
                  className={cn('h-12', inputClassName)}
                  placeholder={placeholder}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          );
        }

        // Fallback to original Input if no maskType
        return (
          <FormItem className={cn('flex flex-col', className)}>
            <FormLabel htmlFor={name}>{label}</FormLabel>
            <FormControl>
              <Input
                type={propType}
                value={
                  propType === 'number' ? field.value ?? '' : field.value ?? ''
                }
                onChange={(e) => {
                  const rawValue = e.target.value;
                  const valueToStore =
                    propType === 'number'
                      ? rawValue === ''
                        ? null
                        : (Number(rawValue) as V)
                      : (rawValue as V);
                  field.onChange(valueToStore);
                  onChange?.(valueToStore as V);
                }}
                onBlur={field.onBlur}
                placeholder={placeholder ?? 'Digite aqui'}
                disabled={disabled}
                className={cn('h-12', inputClassName)}
                aria-invalid={fieldState.invalid}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
