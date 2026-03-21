import { Badge } from '@/components/ui/badge';
import { type UserStatus } from '@/types/api';
import { STUDENT_STATUS_BADGE_VARIANTS } from '../lib/constants';
import { getStudentStatusLabel } from '../lib/utils';

type StudentStatusBadgeProps = {
  status?: UserStatus;
};

export const StudentStatusBadge = ({ status }: StudentStatusBadgeProps) => {
  if (!status) {
    return <Badge variant='secondary'>Desconhecido</Badge>;
  }

  const badgeVariant = STUDENT_STATUS_BADGE_VARIANTS[status] || 'secondary';
  const badgeText = getStudentStatusLabel(status);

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
