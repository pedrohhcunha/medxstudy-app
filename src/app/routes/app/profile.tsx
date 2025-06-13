import { useState } from 'react';
import { IconCheck, IconEdit } from '@tabler/icons-react';

import { ContentLayout } from '@/components/layouts';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Form, Input, ImageInput } from '@/components/ui/form';

import { useUser, useUpdateAuthenticatedUser } from '@/lib/auth';
import { getInitials, getFirstAndLastWord, getRoleLabel } from '@/lib/utils';
import { Role } from '@/types/api';

import {
  useUpdateUser,
  updateUserInputSchema,
} from '@/features/users/api/update-user';
import { toast } from 'sonner';

const ProfileData = ({
  setIsEditing,
}: {
  setIsEditing: (value: boolean) => void;
}) => {
  const { data: user } = useUser();
  return (
    <Card className='w-full p-4'>
      <CardHeader className='pt-2'>
        <div className='flex items-center gap-4'>
          <Avatar>
            <AvatarImage src={user?.avatarUrl} />
            <AvatarFallback className='border border-border'>
              {user?.fullName ? getInitials(user.fullName) : ''}
            </AvatarFallback>
          </Avatar>
          <div className='flex flex-row flex-1 justify-between items-center'>
            <span className='text-xl font-bold'>
              {getFirstAndLastWord(user?.fullName ?? '')}
            </span>
            <span className='text-xs text-muted-foreground'>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => setIsEditing(true)}
                title='Editar Perfil'
                className='w-fit'
              >
                <div className='flex items-center gap-1'>
                  <span>Editar</span>
                  <IconEdit className='size-4' />
                </div>
              </Button>
            </span>
          </div>
        </div>
      </CardHeader>
      <hr />
      <CardContent className='pt-6 pb-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          <div className='space-y-1 min-w-fit'>
            <span className='text-sm font-semibold text-muted-foreground'>
              Email
            </span>
            <p className='text-sm break-all'>{user?.email}</p>
          </div>
          <div className='space-y-1'>
            <span className='text-sm font-semibold text-muted-foreground'>
              Tipo
            </span>
            <p className='text-sm'>{getRoleLabel(user?.role ?? Role.USER)}</p>
          </div>
          <div className='space-y-1 md:col-span-2 lg:col-span-1'>
            <span className='text-sm font-semibold text-muted-foreground'>
              Criado em
            </span>
            <p className='text-sm'>
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('pt-BR')
                : ''}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ProfileEdit = ({
  setIsEditing,
}: {
  setIsEditing: (value: boolean) => void;
}) => {
  const { data: user } = useUser();
  const updateAuthenticatedUser = useUpdateAuthenticatedUser();

  const updateUserMutation = useUpdateUser({
    mutationConfig: {
      onSuccess: (updatedUser) => {
        updateAuthenticatedUser(updatedUser);

        toast.success('Perfil atualizado com sucesso');
        setIsEditing(false);
      },
    },
  });

  return (
    <Card className='w-full p-4'>
      <CardHeader className='pt-2'>
        <div className='flex items-center gap-4'>
          <Avatar>
            <AvatarImage src={user?.avatarUrl} />
            <AvatarFallback className='border border-border'>
              {user?.fullName ? getInitials(user.fullName) : ''}
            </AvatarFallback>
          </Avatar>
          <div className='flex flex-row flex-1 justify-between items-center'>
            <span className='text-xl font-bold'>{user?.fullName ?? ''}</span>
            <span className='text-xs text-muted-foreground'>
              <Button
                variant='ghost'
                size='icon'
                type='button'
                isLoading={updateUserMutation.isPending}
                title='Cancelar Edição'
                onClick={() => setIsEditing(false)}
                className='w-fit'
              >
                <div className='flex items-center gap-1 text-muted-foreground hover:text-destructive'>
                  <span>Cancelar</span>
                  {/* <IconCancel className='size-4' /> */}
                </div>
              </Button>
              <Button
                variant='ghost'
                size='icon'
                form='update-user'
                type='submit'
                isLoading={updateUserMutation.isPending}
                title='Salvar Perfil'
                className='w-fit'
              >
                <div className='flex items-center gap-1'>
                  <span className='text-primary'>Salvar</span>
                  <IconCheck className='size-4 text-primary' />
                </div>
              </Button>
            </span>
          </div>
        </div>
      </CardHeader>
      <hr />
      <CardContent className='pt-6 pb-6'>
        <Form
          id='update-user'
          onSubmit={(data) => {
            updateUserMutation.mutate({
              data,
              userId: user!.id,
            });
          }}
          options={{
            defaultValues: {
              fullName: user!.fullName,
              email: user!.email,
              role: user!.role,
              avatarUrl: user?.avatarUrl,
            },
          }}
          schema={updateUserInputSchema}
        >
          {({ register, formState, watch, setValue }) => {
            const avatarUrl = watch('avatarUrl');

            return (
              <div className='space-y-4'>
                <ImageInput
                  label='Avatar'
                  error={formState.errors['avatarUrl']}
                  value={avatarUrl}
                  onChange={(url) => setValue('avatarUrl', url || '')}
                />
                <Input
                  label='Nome completo'
                  error={formState.errors['fullName']}
                  registration={register('fullName')}
                />
                <Input
                  label='Email'
                  error={formState.errors['email']}
                  registration={register('email')}
                  disabled
                />
                {/* <Select
                  label='Cargo'
                  error={formState.errors['role']}
                  registration={register('role')}
                  options={Object.values(Role).map((role) => ({
                    label: role.replace('_', ' '),
                    value: role,
                  }))}
                /> */}
              </div>
            );
          }}
        </Form>
      </CardContent>
    </Card>
  );
};

const ProfileRoute = () => {
  const [isEditing, setIsEditing] = useState<boolean>(false);

  return (
    <ContentLayout title='Perfil do Usuário'>
      <div className='flex pb-2 items-center gap-2'>
        {!isEditing && <ProfileData setIsEditing={setIsEditing} />}
        {isEditing && <ProfileEdit setIsEditing={setIsEditing} />}
      </div>
    </ContentLayout>
  );
};

export default ProfileRoute;
