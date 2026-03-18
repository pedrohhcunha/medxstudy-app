import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

import { Spinner } from './spinner';

const buttonVariants = cva(
  'cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:cursor-not-allowed relative overflow-hidden border',
  {
    variants: {
      variant: {
        // Botão Primário - Destaque principal com gradiente pronunciado
        primary:
          'bg-gradient-to-b from-primary via-primary to-primary/90 text-primary-foreground border-primary/30 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.08)] shadow-primary/25 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.12)] hover:shadow-primary/35 active:brightness-95 active:shadow-[0_1px_2px_rgba(0,0,0,0.05)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 disabled:brightness-100 disabled:shadow-sm disabled:cursor-not-allowed',

        // Botão Secundário - Alternativa elegante e moderna
        secondary:
          'bg-gradient-to-b from-muted via-muted/95 to-muted/90 text-foreground border-border shadow-[0_1px_2px_rgba(0,0,0,0.04),0_2px_6px_rgba(0,0,0,0.06)] hover:brightness-105 hover:border-border/80 hover:shadow-[0_2px_4px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.08)] active:brightness-95 active:shadow-[0_1px_2px_rgba(0,0,0,0.04)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60 disabled:brightness-100 disabled:shadow-sm disabled:cursor-not-allowed',

        // Botão Destrutivo - Crítico com gradiente vermelho pronunciado
        destructive:
          'bg-gradient-to-b from-destructive via-destructive to-destructive/90 text-destructive-foreground border-destructive/30 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.08)] shadow-destructive/25 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.12)] hover:shadow-destructive/35 active:brightness-95 active:shadow-[0_1px_2px_rgba(0,0,0,0.05)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destructive disabled:opacity-60 disabled:brightness-100 disabled:shadow-sm disabled:cursor-not-allowed',

        // Botão Outline - Borda destacada com efeito sutil
        outline:
          'bg-gradient-to-b from-background to-background/95 border-input shadow-[0_1px_2px_rgba(0,0,0,0.03),0_2px_4px_rgba(0,0,0,0.04)] hover:bg-accent hover:text-accent-foreground hover:border-accent-foreground/20 hover:brightness-105 hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.06)] active:brightness-95 active:shadow-[0_1px_2px_rgba(0,0,0,0.03)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60 disabled:brightness-100 disabled:shadow-sm disabled:cursor-not-allowed',

        // Botão Ghost - Minimalista e sutil
        ghost:
          'border-transparent hover:bg-accent/80 hover:text-accent-foreground hover:brightness-105 active:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/50 disabled:opacity-50 disabled:brightness-100 disabled:cursor-not-allowed',

        // Botão Link - Texto simples
        link: 'border-transparent text-primary underline-offset-4 hover:underline hover:brightness-110 active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50 disabled:opacity-50 disabled:brightness-100 disabled:cursor-not-allowed',

        // Botão Success - Positivo com gradiente verde pronunciado
        success:
          'bg-gradient-to-b from-green-600 via-green-600 to-green-600/90 text-white border-green-700/30 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.08)] shadow-green-600/25 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.12)] hover:shadow-green-600/35 active:brightness-95 active:shadow-[0_1px_2px_rgba(0,0,0,0.05)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 disabled:opacity-60 disabled:brightness-100 disabled:shadow-sm disabled:cursor-not-allowed',

        // Botão Warning - Alerta com gradiente amarelo/laranja pronunciado
        warning:
          'bg-gradient-to-b from-amber-500 via-amber-500 to-amber-500/90 text-white border-amber-600/30 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.08)] shadow-amber-500/25 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.12)] hover:shadow-amber-500/35 active:brightness-95 active:shadow-[0_1px_2px_rgba(0,0,0,0.05)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:opacity-60 disabled:brightness-100 disabled:shadow-sm disabled:cursor-not-allowed',
      },
      size: {
        xs: 'h-7 px-2.5 text-[11px] rounded-md gap-1.5',
        sm: 'h-8 px-3 text-xs rounded-md gap-1.5',
        default: 'h-9 px-4 text-xs rounded-lg gap-2',
        lg: 'h-10 px-6 text-sm rounded-lg gap-2',
        xl: 'h-11 px-8 text-sm rounded-lg gap-2.5',
        icon: 'size-9 rounded-lg',
        'icon-sm': 'size-8 rounded-md',
        'icon-xs': 'size-7 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      children,
      isLoading,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';
    const isDisabled = disabled || isLoading;

    // Para botões de ícone, não renderizar children se não existir
    const isIconButton = size?.includes('icon');

    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          disabled={isDisabled}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={isDisabled}
        {...props}
      >
        {isLoading ? (
          <>
            <Spinner size='sm' className='text-current' />
            {!isIconButton && children && <span>{children}</span>}
          </>
        ) : (
          <>
            {leftIcon && (
              <span className='inline-flex items-center justify-center'>
                {leftIcon}
              </span>
            )}
            {!isIconButton && children && <span>{children}</span>}
            {isIconButton && children}
            {rightIcon && (
              <span className='inline-flex items-center justify-center'>
                {rightIcon}
              </span>
            )}
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
