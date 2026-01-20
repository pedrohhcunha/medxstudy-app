import { Badge } from '@/components/ui/badge';
import {
  GradientDialog,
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
  Mail01Icon,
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
    <GradientDialog 
      open={open} 
      onOpenChange={onOpenChange}
      title='Detalhes do Usuário'
      trigger={<></>}
    >
      <div className='space-y-4'>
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
          <>
            {/* Header com Avatar e Nome */}
            <div className='flex items-start gap-4 pb-4 border-b'>
                <Avatar className='h-15 w-15'>
                  <AvatarImage src={user.avatarUrl} alt={user.fullName} />
                  <AvatarFallback className='text-lg font-medium bg-muted'>
                    {getInitials(user.fullName)}
                  </AvatarFallback>
                </Avatar>

                <div className='flex-1 space-y-2'>
                  <h2 className='text-lg font-semibold truncate'>
                    {user.fullName}
                  </h2>

                  <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                    <Mail01Icon className='size-4' />
                    <span className='truncate'>{user.email}</span>
                  </div>
                  
                  <div className='flex gap-2 pt-1'>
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

            {/* Informações da Conta */}
            <div className='space-y-3'>
              <div className='flex items-center gap-2'>
                <UserIcon className='size-4 text-muted-foreground' />
                <h3 className='text-sm font-semibold'>Informações da Conta</h3>
              </div>

              <div className='flex items-center gap-3 pl-6'>
                <Calendar01Icon className='size-4 text-muted-foreground' />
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
            <div className='space-y-3 mt-5'>
              <div className='flex items-center gap-2'>
                <ShieldKeyIcon className='size-4 text-muted-foreground' />
                <h3 className='text-sm font-semibold'>Segurança e Acesso</h3>
              </div>

              {user.lastLogin && (
                <div className='flex items-center gap-3 pl-6'>
                  <Clock01Icon className='size-4 text-muted-foreground' />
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
                <AlertCircleIcon className='size-4 text-muted-foreground' />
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
          </>
        )}
      </div>
    </GradientDialog>
  );
}
