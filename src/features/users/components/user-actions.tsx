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
import { useUser } from '@/lib/auth';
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
  const { data: currentUser } = useUser();

  const canDelete = currentUser && currentUser._id !== user._id;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' size='icon-sm'>
            <MoreVerticalIcon className='size-4' />
            <span className='sr-only'>Abrir menu de ações</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-48'>
          <DropdownMenuItem onClick={() => setViewDialogOpen(true)}>
            <ViewIcon className='size-4 mr-2' />
            Visualizar
          </DropdownMenuItem>

          <UpdateUser userId={user._id} user={user} />

          {user.status !== UserStatus.ACTIVE && (
            <ResendPassword userId={user._id} />
          )}

          {canDelete && (
            <>
              <DropdownMenuSeparator />
              <DeleteUser id={user._id} />
            </>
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
