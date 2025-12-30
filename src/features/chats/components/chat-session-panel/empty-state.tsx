type EmptyStateProps = {
  message: string;
  variant?: 'default' | 'error';
};

export function EmptyState({ message, variant = 'default' }: EmptyStateProps) {
  return (
    <div
      className={`p-4 text-sm text-center ${
        variant === 'error' ? 'text-destructive' : 'text-muted-foreground'
      }`}
    >
      {message}
    </div>
  );
}
