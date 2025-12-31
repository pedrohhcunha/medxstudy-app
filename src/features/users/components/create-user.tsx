import { PlusSignIcon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormDialog,
  Input,
  Select,
  ImageInput,
} from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';
import { Role } from '@/types/api';
import { getRoleLabel } from '@/lib/utils';

import { createUserInputSchema, useCreateUser } from '../api/create-user';
import { NON_STUDENT_ROLES } from '../lib/constants';

export const CreateUser = () => {
  const createUserMutation = useCreateUser({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Usuário criado com sucesso',
        });
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDialog
        isDone={createUserMutation.isSuccess}
        triggerButton={
          <Button leftIcon={<PlusSignIcon className='size-4' />}>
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
          options={{
            defaultValues: {
              role: Role.USER,
              email: '',
              fullName: '',
              avatarUrl: '',
            },
          }}
          schema={createUserInputSchema}
        >
          {({ register, formState, watch, setValue }) => {
            const avatarUrl = watch('avatarUrl');

            return (
              <>
                <div className='space-y-4'>
                  <ImageInput
                    label='Avatar'
                    error={formState.errors['avatarUrl']}
                    value={avatarUrl}
                    onChange={(url) => setValue('avatarUrl', url || '')}
                  />
                  <Input
                    label='Nome completo *'
                    placeholder='Digite o nome completo do usuário'
                    error={formState.errors['fullName']}
                    registration={register('fullName')}
                  />
                  <Input
                    label='Email *'
                    placeholder='exemplo@email.com'
                    error={formState.errors['email']}
                    registration={register('email')}
                  />
                  <Select
                    label='Cargo *'
                    error={formState.errors['role']}
                    registration={register('role')}
                    options={NON_STUDENT_ROLES.map((role) => ({
                      label: getRoleLabel(role),
                      value: role,
                    }))}
                    defaultValue={Role.USER}
                  />
                </div>
              </>
            );
          }}
        </Form>
      </FormDialog>
    </Authorization>
  );
};
