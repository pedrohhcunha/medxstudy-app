import { IconPencil } from '@tabler/icons-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Form, FormDrawer, Input, Select } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';
import { Role, type User } from '@/types/api';

import { useUpdateUser, updateUserInputSchema } from '../api/update-user';

type UpdateUserProps = {
  userId: number;
  user: User;
};

export const UpdateUser = ({ userId, user }: UpdateUserProps) => {
  const updateUserMutation = useUpdateUser({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Usuário atualizado com sucesso');
      },
      onError: (error) => {
        console.error(error);
        toast.error('Erro ao atualizar usuário');
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDrawer
        isDone={updateUserMutation.isSuccess}
        triggerButton={
          <Button size='icon' variant='ghost'>
            <IconPencil className='size-4' />
          </Button>
        }
        title='Editar usuário'
        submitButton={
          <Button
            type='submit'
            isLoading={updateUserMutation.isPending}
            form='update-user'
          >
            Salvar
          </Button>
        }
      >
        <Form
          id='update-user'
          onSubmit={(data) => {
            updateUserMutation.mutate({
              data,
              userId,
            });
          }}
          options={{
            defaultValues: user,
          }}
          schema={updateUserInputSchema}
        >
          {({ register, formState }) => (
            <>
              <Input
                name='fullName'
                label='Nome completo'
                registration={register('fullName')}
                error={formState.errors.fullName}
              />
              <Input
                name='email'
                label='Email'
                registration={register('email')}
                error={formState.errors.email}
              />
              <Select
                label='Cargo'
                options={Object.values(Role).map((role) => ({
                  label: role,
                  value: role,
                }))}
                registration={register('role')}
                error={formState.errors.role}
              />
            </>
          )}
        </Form>
      </FormDrawer>
    </Authorization>
  );
};
