import { Alert01Icon, File02Icon } from 'hugeicons-react';

type EmptyStateProps = {
  message: string;
  variant?: 'default' | 'error';
};

export function EmptyState({ message, variant = 'default' }: EmptyStateProps) {
  const Icon = variant === 'error' ? Alert01Icon : File02Icon;

  return (
    <div className='flex flex-col items-center justify-center py-8 px-4 text-center'>
      <Icon className='w-12 h-12 text-muted-foreground mb-2' />
      <p className='text-sm text-muted-foreground'>{message}</p>
    </div>
  );
}
