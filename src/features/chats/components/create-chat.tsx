import { IconPlus } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';

import { Authorization, ROLES } from '@/lib/authorization';
import { NavLink } from 'react-router';
import { paths } from '@/config/paths';

export const CreateChat = () => {
  const navigateToChat = () => {
    console.log('bom dia');
  };

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <NavLink  to={`/app/${paths.app.chat.path}`}>
        <Button
          onClick={navigateToChat}
          size='sm'
          icon={<IconPlus className='size-4' />}
        >
          Iniciar novo chat
        </Button>
      </NavLink>
    </Authorization>
  );
};
