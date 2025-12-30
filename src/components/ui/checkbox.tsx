import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Tick02Icon as CheckIcon } from 'hugeicons-react';

import { cn } from '@/lib/utils';

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot='checkbox'
      className={cn(
        'peer size-5 shrink-0 rounded-md border outline-none disabled:cursor-not-allowed disabled:opacity-50',
        'bg-white/5 backdrop-blur-[20px]',
        'border-white/10',
        'shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.05)]',
        'transition-all duration-200',
        'hover:border-white/20 hover:bg-white/10',
        'focus:border-primary/50 focus:shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.05),0_0_0_3px_rgba(27,100,211,0.1)]',
        'data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground',
        'data-[state=checked]:shadow-[0_0_15px_rgba(27,100,211,0.3)]',
        'aria-invalid:border-destructive/50 aria-invalid:bg-destructive/5',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot='checkbox-indicator'
        className='flex items-center justify-center text-current transition-none'
      >
        <CheckIcon className='size-4' />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
