import { Badge } from '@/components/ui/badge';

export enum SubscriptionStatus {
  Active = 'active',
  Inactive = 'inactive',
  PastDue = 'past_due',
  Canceled = 'canceled',
  Unpaid = 'unpaid',
  Trialing = 'trialing',
  IncompleteExpired = 'incomplete_expired',
}

const SUBSCRIPTION_STATUS_LABELS: Record<string, string> = {
  active: 'Ativa',
  inactive: 'Inativa',
  past_due: 'Vencida',
  canceled: 'Cancelada',
  unpaid: 'Inadimplente',
  trialing: 'Em Teste',
  incomplete_expired: 'Expirada',
};

const SUBSCRIPTION_STATUS_VARIANTS: Record<
  string,
  'success' | 'destructive' | 'warning' | 'secondary' | 'outline' | 'info'
> = {
  active: 'success',
  inactive: 'warning',
  past_due: 'warning',
  canceled: 'destructive',
  unpaid: 'destructive',
  trialing: 'info',
  incomplete_expired: 'outline',
};

type SubscriptionStatusBadgeProps = {
  status?: string;
};

export const SubscriptionStatusBadge = ({
  status,
}: SubscriptionStatusBadgeProps) => {
  if (!status) {
    return (
      <Badge variant='outline' className='font-normal'>
        Nenhuma
      </Badge>
    );
  }

  const label = SUBSCRIPTION_STATUS_LABELS[status] || status;
  const variant = SUBSCRIPTION_STATUS_VARIANTS[status] || 'secondary';

  return (
    <Badge variant={variant} className='font-normal'>
      {label}
    </Badge>
  );
};
