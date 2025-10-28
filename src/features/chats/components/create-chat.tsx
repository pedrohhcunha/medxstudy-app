import { IconPlus } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';

import { Authorization, ROLES } from '@/lib/authorization';
import { NavLink } from 'react-router';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';

export const CreateChat = () => {
  const { data: user } = useUser();

  if (!user?.studentId?._id) {
    return null;
  }

  return (
    <Authorization allowedRoles={[ROLES.STUDENT]}>
      <NavLink to={paths.student.chat.getHref(user?.studentId?._id)}>
        <Button size='sm' icon={<IconPlus className='size-4' />}>
          Iniciar novo chat
        </Button>
      </NavLink>
    </Authorization>
  );
};
