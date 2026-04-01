import { Badge } from '@/components/ui/badge';
import { type UserStatus } from '@/types/api';
import { USER_STATUS_BADGE_VARIANTS } from '../lib/constants';
import { getUserStatusLabel } from '../lib/utils';

type UserStatusBadgeProps = {
  status: UserStatus;
};

export const UserStatusBadge = ({ status }: UserStatusBadgeProps) => {
  const badgeVariant = USER_STATUS_BADGE_VARIANTS[status] || 'secondary';
  const badgeText = getUserStatusLabel(status);

  return (
    <Badge
      variant={
        badgeVariant as 'success' | 'destructive' | 'warning' | 'secondary'
      }
    >
      {badgeText}
    </Badge>
  );
};
