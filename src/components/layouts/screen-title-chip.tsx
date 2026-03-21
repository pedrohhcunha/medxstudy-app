import * as React from 'react';

import { cn } from '@/lib/utils';

type ScreenTitleChipProps = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  iconClassName: string;
  className?: string;
};

export function ScreenTitleChip({
  label,
  icon: Icon,
  iconClassName,
  className,
}: ScreenTitleChipProps) {
  return (
    <div className={cn('flex min-w-0 items-center gap-2', className)}>
      <div
        className={cn(
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
          iconClassName,
        )}
      >
        <Icon className='h-4 w-4' />
      </div>
      <span className='truncate text-sm font-semibold tracking-[-0.01em] text-foreground'>
        {label}
      </span>
    </div>
  );
}
