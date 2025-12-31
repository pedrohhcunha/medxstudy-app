import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  variant?: 'default' | 'gradient';
}

export const EmptyState = ({
  icon,
  title,
  description,
  action,
  className,
  variant = 'gradient',
}: EmptyStateProps) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 px-4',
        className,
      )}
    >
      {variant === 'gradient' ? (
        <div className='relative mb-8'>
          {/* Animated gradient circles with staggered animations */}
          <div className='absolute inset-0 flex items-center justify-center'>
            <div
              className='absolute w-40 h-40 rounded-full bg-primary/5 animate-pulse'
              style={{ animationDuration: '3s' }}
            />
            <div
              className='absolute w-32 h-32 rounded-full bg-primary/10 animate-pulse'
              style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}
            />
            <div
              className='absolute w-24 h-24 rounded-full bg-primary/15 animate-pulse'
              style={{ animationDuration: '2s', animationDelay: '0.6s' }}
            />
          </div>

          {/* Icon container with subtle gradient and shadow */}
          <div className='relative z-10 flex items-center justify-center w-28 h-28 rounded-full bg-linear-to-br from-primary/20 via-primary/10 to-transparent backdrop-blur-sm border border-primary/20 shadow-xl'>
            {icon ? (
              <div
                className='text-primary animate-pulse'
                style={{ animationDuration: '2s' }}
              >
                {icon}
              </div>
            ) : (
              <div className='w-14 h-14 rounded-full bg-primary/10 animate-pulse' />
            )}
          </div>

          {/* Decorative floating dots */}
          <div
            className='absolute -top-4 -right-4 w-3 h-3 rounded-full bg-primary/30 animate-bounce'
            style={{ animationDuration: '3s' }}
          />
          <div
            className='absolute -bottom-2 -left-6 w-2 h-2 rounded-full bg-primary/40 animate-bounce'
            style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}
          />
          <div
            className='absolute top-1/2 -right-8 w-2.5 h-2.5 rounded-full bg-primary/20 animate-bounce'
            style={{ animationDuration: '2.8s', animationDelay: '0.8s' }}
          />
        </div>
      ) : (
        <div className='mb-6'>
          {icon && <div className='text-muted-foreground'>{icon}</div>}
        </div>
      )}

      <div className='text-center space-y-3 max-w-md'>
        <h3 className='text-xl font-semibold text-foreground tracking-tight'>
          {title}
        </h3>
        {description && (
          <p className='text-sm text-muted-foreground leading-relaxed'>
            {description}
          </p>
        )}
      </div>

      {action && <div className='mt-8'>{action}</div>}
    </div>
  );
};
