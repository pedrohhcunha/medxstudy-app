import { IconPlus } from '@tabler/icons-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Form, FormDrawer, Input, Select } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';
import { Role } from '@/types/api';

import { createUserInputSchema, useCreateUser } from '../api/create-user';

export const CreateUser = () => {
  const createUserMutation = useCreateUser({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Usuário criado com sucesso');
      },
      onError: (error) => {
        toast.error(error.message);
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDrawer
        isDone={createUserMutation.isSuccess}
        triggerButton={
          <Button size='sm' icon={<IconPlus className='size-4' />}>
            Criar usuário
          </Button>
        }
        title='Criar usuário'
        submitButton={
          <Button
            type='submit'
            isLoading={createUserMutation.isPending}
            form='create-user'
          >
            Criar
          </Button>
        }
      >
        <Form
          id='create-user'
          onSubmit={(values) => {
            createUserMutation.mutate(values);
          }}
          schema={createUserInputSchema}
        >
          {({ register, formState }) => (
            <>
              <Input
                label='Nome completo'
                error={formState.errors['fullName']}
                registration={register('fullName')}
              />
              <Input
                label='Email'
                error={formState.errors['email']}
                registration={register('email')}
              />
              <Select
                label='Cargo'
                error={formState.errors['role']}
                registration={register('role')}
                options={Object.values(Role).map((role) => ({
                  label: role.replace('_', ' '),
                  value: role,
                }))}
                defaultValue={Role.USER}
              />
            </>
          )}
        </Form>
      </FormDrawer>
    </Authorization>
  );
};
