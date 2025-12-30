import { ViewIcon, MoreHorizontalIcon } from 'hugeicons-react';
import { Link } from 'react-router';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ActionItem } from '@/components/ui/table/action-item';
import { paths } from '@/config/paths';
import { UserStatus, type User } from '@/types/api';

import { DeleteUser } from './delete-user';
import { ResendPassword } from './resend-password';
import { UpdateUser } from './update-user';

interface UserActionsProps {
  user: User;
}

export const UserActions = ({ user }: UserActionsProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='ghost' size='icon'>
          <MoreHorizontalIcon className='h-4 w-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-48 p-1' align='end'>
        <ActionItem>
          <Link
            to={paths.app.user.getHref(user._id)}
            className='flex flex-row items-center justify-start gap-2 w-full'
          >
            <ViewIcon className='h-4 w-4' />
            Visualizar
          </Link>
        </ActionItem>

        <UpdateUser userId={user._id} user={user} />
        <DeleteUser id={user._id} />
        {user.status !== UserStatus.ACTIVE && (
          <ResendPassword userId={user._id} />
        )}
      </PopoverContent>
    </Popover>
  );
};
