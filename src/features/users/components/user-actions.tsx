import { Link } from 'react-router';
import { MoreHorizontal, Eye } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { paths } from '@/config/paths';
import { ActionItem } from '@/components/ui/table/action-item';
import { type User } from '@/types/api';

import { DeleteUser } from './delete-user';
import { UpdateUser } from './update-user';
import { ResendPassword } from './resend-password';

interface UserActionsProps {
  user: User;
}

export const UserActions = ({ user }: UserActionsProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='ghost' size='icon'>
          <MoreHorizontal className='h-4 w-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-48 p-1' align='end'>
        <ActionItem>
          <Link
            to={paths.app.user.getHref(user.id.toString())}
            className='flex flex-row items-center justify-start gap-2 w-full'
          >
            <Eye className='h-4 w-4' />
            Visualizar
          </Link>
        </ActionItem>

        <UpdateUser userId={user.id} user={user} />
        <DeleteUser id={user.id} />
        <ResendPassword userId={user.id} />
      </PopoverContent>
    </Popover>
  );
};
