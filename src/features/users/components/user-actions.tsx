import { ViewIcon, MoreVerticalIcon } from 'hugeicons-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UserStatus, type User } from '@/types/api';

import { DeleteUser } from './delete-user';
import { ResendPassword } from './resend-password';
import { UpdateUser } from './update-user';
import { UserViewDialog } from './user-view-dialog';

interface UserActionsProps {
  user: User;
}

export const UserActions = ({ user }: UserActionsProps) => {
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' size='icon' className='h-8 w-8'>
            <MoreVerticalIcon className='h-4 w-4' />
            <span className='sr-only'>Abrir menu de ações</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-48'>
          <DropdownMenuItem onClick={() => setViewDialogOpen(true)}>
            <ViewIcon className='h-4 w-4 mr-2' />
            Visualizar
          </DropdownMenuItem>

          <UpdateUser userId={user._id} user={user} />

          <DropdownMenuSeparator />

          <DeleteUser id={user._id} />

          {user.status !== UserStatus.ACTIVE && (
            <ResendPassword userId={user._id} />
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <UserViewDialog
        userId={user._id}
        open={viewDialogOpen}
        onOpenChange={setViewDialogOpen}
      />
    </>
  );
};
