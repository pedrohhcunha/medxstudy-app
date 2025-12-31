import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDate, getInitials, getRoleLabel } from '@/lib/utils';
import { useGetUser } from '../api/get-user';
import {
  UserIcon,
  ShieldKeyIcon,
  Calendar01Icon,
  Clock01Icon,
  AlertCircleIcon,
} from 'hugeicons-react';

interface UserViewDialogProps {
  userId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UserViewDialog({
  userId,
  open,
  onOpenChange,
}: UserViewDialogProps) {
  const userQuery = useGetUser({ userId });
  const user = userQuery.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-xl'>
        {userQuery.isLoading && (
          <div className='flex h-96 w-full items-center justify-center'>
            <Spinner size='lg' />
          </div>
        )}

        {userQuery.isError && (
          <div className='flex h-48 w-full items-center justify-center'>
            <p className='text-destructive'>Erro ao carregar usuário</p>
          </div>
        )}

        {user && (
          <div className='space-y-6'>
            {/* Header com Avatar e Nome */}
            <DialogHeader>
              <div className='flex items-start gap-4'>
                <Avatar className='h-14 w-14'>
                  <AvatarImage src={user.avatarUrl} alt={user.fullName} />
                  <AvatarFallback className='text-lg font-medium bg-muted'>
                    {getInitials(user.fullName)}
                  </AvatarFallback>
                </Avatar>

                <div className='flex-1 space-y-2'>
                  <DialogTitle className='text-xl font-semibold'>
                    {user.fullName}
                  </DialogTitle>
                  <p className='text-sm text-muted-foreground'>{user.email}</p>
                  <div className='flex gap-2'>
                    <Badge
                      variant={
                        user.role === 'ADMINISTRATOR' ? 'default' : 'secondary'
                      }
                    >
                      {getRoleLabel(user.role)}
                    </Badge>
                    <Badge variant='success' dot>
                      Ativo
                    </Badge>
                  </div>
                </div>
              </div>
            </DialogHeader>

            {/* Informações da Conta */}
            <div className='space-y-3'>
              <div className='flex items-center gap-2'>
                <UserIcon className='h-4 w-4 text-muted-foreground' />
                <h3 className='text-sm font-semibold'>Informações da Conta</h3>
              </div>

              <div className='flex items-center gap-3 pl-6'>
                <Calendar01Icon className='h-4 w-4 text-muted-foreground' />
                <div className='flex-1 flex justify-between items-center'>
                  <span className='text-sm text-muted-foreground'>
                    Data de Criação
                  </span>
                  <span className='text-sm font-medium'>
                    {formatDate(user.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Segurança e Acesso */}
            <div className='space-y-3'>
              <div className='flex items-center gap-2'>
                <ShieldKeyIcon className='h-4 w-4 text-muted-foreground' />
                <h3 className='text-sm font-semibold'>Segurança e Acesso</h3>
              </div>

              {user.lastLogin && (
                <div className='flex items-center gap-3 pl-6'>
                  <Clock01Icon className='h-4 w-4 text-muted-foreground' />
                  <div className='flex-1 flex justify-between items-center'>
                    <span className='text-sm text-muted-foreground'>
                      Último Login
                    </span>
                    <span className='text-sm font-medium'>
                      {formatDate(user.lastLogin.toString())}
                    </span>
                  </div>
                </div>
              )}

              <div className='flex items-center gap-3 pl-6'>
                <AlertCircleIcon className='h-4 w-4 text-muted-foreground' />
                <div className='flex-1 flex justify-between items-center'>
                  <span className='text-sm text-muted-foreground'>
                    Tentativas Falhadas
                  </span>
                  <span className='text-sm font-medium'>
                    {user.failedLoginAttempts}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
