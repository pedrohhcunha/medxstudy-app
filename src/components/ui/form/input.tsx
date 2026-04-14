import {
  Calendar03Icon as CalendarIcon,
  Clock01Icon as ClockIcon,
  ViewIcon as Eye,
  ViewOffIcon as EyeOff,
} from 'hugeicons-react';
import * as React from 'react';
import { type UseFormRegisterReturn } from 'react-hook-form';

import { cn } from '@/lib/utils';

import {
  FieldWrapper,
  type FieldWrapperPassThroughProps,
} from './field-wrapper';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> &
  FieldWrapperPassThroughProps & {
    className?: string;
    registration: Partial<UseFormRegisterReturn>;
  };

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, registration, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const isPassword = type === 'password';
    const isDate = type === 'date';
    const isTime = type === 'time';
    const isIOS = React.useMemo(() => {
      if (typeof navigator === 'undefined') {
        return false;
      }

      return (
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      );
    }, []);
    const shouldHideNativePickerIndicator = (isDate || isTime) && !isIOS;
    const inputType = isPassword && showPassword ? 'text' : type;

    const togglePasswordVisibility = (
      e: React.MouseEvent<HTMLButtonElement>,
    ) => {
      e.stopPropagation();
      setShowPassword(!showPassword);
    };

    return (
      <FieldWrapper label={label} error={error}>
        <div className='relative'>
          <style>{`
            input:-webkit-autofill,
            input:-webkit-autofill:hover,
            input:-webkit-autofill:focus,
            input:-webkit-autofill:active {
              -webkit-background-clip: text;
              -webkit-text-fill-color: var(--foreground) !important;
              transition: background-color 5000s ease-in-out 0s;
              box-shadow: inset 0 0 20px 20px hsl(var(--background) / 0.05) !important;
            }
          `}</style>
          <input
            type={inputType}
            className={cn(
              'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex h-12 w-full min-w-0 rounded-xl border px-4 py-3 text-base outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
              'bg-transparent dark:bg-white/5 dark:backdrop-blur-[20px]',
              'border-input dark:border-white/10',
              'shadow-none dark:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1)]',
              'transition-all duration-200',
              'hover:border-border dark:hover:border-white/20 hover:bg-transparent dark:hover:bg-white/10',
              'focus:border-primary/50 focus:bg-transparent dark:focus:bg-white/10 focus:shadow-none dark:focus:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_4px_4px_0px_rgba(0,0,0,0.05),0px_10px_10px_0px_rgba(0,0,0,0.1),0_0_0_3px_rgba(27,100,211,0.1)]',
              'aria-invalid:border-destructive/50 aria-invalid:bg-transparent dark:aria-invalid:bg-destructive/5',
              'text-foreground dark:text-white max-w-full',
              isPassword && 'pr-12',
              isIOS &&
                (isDate || isTime) &&
                '[&::-webkit-date-and-time-value]:min-w-0 [&::-webkit-datetime-edit]:min-w-0 [&::-webkit-datetime-edit]:w-full',
              shouldHideNativePickerIndicator &&
                '[&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-3 [&::-webkit-calendar-picker-indicator]:w-5 [&::-webkit-calendar-picker-indicator]:h-5 [&::-webkit-calendar-picker-indicator]:cursor-pointer',
              className,
            )}
            ref={ref}
            {...registration}
            {...props}
          />
          {isPassword && (
            <button
              type='button'
              className='absolute inset-y-0 right-0 flex items-center pr-4 text-muted-foreground hover:text-foreground transition-colors'
              onClick={togglePasswordVisibility}
              onMouseDown={(e) => e.preventDefault()}
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className='h-5 w-5' />
              ) : (
                <Eye className='h-5 w-5' />
              )}
            </button>
          )}
          {isDate && !isIOS && (
            <CalendarIcon className='absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none' />
          )}
          {isTime && !isIOS && (
            <ClockIcon className='absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none' />
          )}
        </div>
      </FieldWrapper>
    );
  },
);
Input.displayName = 'Input';

export { Input };
