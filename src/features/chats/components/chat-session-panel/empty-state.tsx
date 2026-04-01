import { Alert01Icon, Message01Icon } from 'hugeicons-react';

type EmptyStateProps = {
  message: string;
  description?: string;
  variant?: 'default' | 'error';
};

export function EmptyState({
  message,
  description,
  variant = 'default',
}: EmptyStateProps) {
  const Icon = variant === 'error' ? Alert01Icon : Message01Icon;
  const color = variant === 'error' ? 'red' : 'primary';

  return (
    <div className='flex flex-col items-center justify-center py-10 px-4'>
      <div className='relative mb-4'>
        <div className='absolute inset-0 flex items-center justify-center'>
          <div
            className={`absolute w-16 h-16 rounded-full bg-${color}/5 animate-pulse`}
            style={{ animationDuration: '3s' }}
          />
          <div
            className={`absolute w-11 h-11 rounded-full bg-${color}/10 animate-pulse`}
            style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}
          />
        </div>
        <div
          className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-linear-to-br from-${color}/20 via-${color}/10 to-transparent border border-${color}/15`}
        >
          <Icon className={`size-5 text-${color}/60`} />
        </div>
      </div>
      <p className='text-xs font-medium text-foreground/70'>{message}</p>
      {description && (
        <p className='text-[11px] text-muted-foreground mt-0.5 text-center'>
          {description}
        </p>
      )}
    </div>
  );
}
