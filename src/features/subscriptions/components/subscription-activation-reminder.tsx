import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Alert02Icon, CreditCardIcon } from 'hugeicons-react';

type SubscriptionActivationReminderProps = {
  className?: string;
  description?: string;
  onActivate?: () => void;
  actionLabel?: string;
  isLoading?: boolean;
};

export const SubscriptionActivationReminder = ({
  className,
  description,
  onActivate,
  actionLabel = 'Ativar assinatura',
  isLoading = false,
}: SubscriptionActivationReminderProps) => {
  const reminderDescription = useMemo(
    () =>
      description ??
      'Você não possui uma assinatura ativa. Para continuar usando os recursos da plataforma, por favor, ative sua assinatura.',
    [description]
  );

  return (
    <Card className={cn('w-full', className)}>
      <CardContent className='flex flex-col items-center p-6 pt-8 text-center'>
        <div className='mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10'>
          <Alert02Icon className='size-7 text-primary' />
        </div>

        <h2 className='mb-2 text-xl font-semibold'>Ative sua assinatura</h2>

        <p className='text-muted-foreground mb-4'>{reminderDescription}</p>

        <div className='flex w-full flex-col gap-2'>
          <Button onClick={onActivate} disabled={isLoading} className='w-full'>
            <span className='flex items-center justify-center gap-2'>
              <CreditCardIcon className='size-4' />
              {isLoading ? 'Redirecionando...' : actionLabel}
            </span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
