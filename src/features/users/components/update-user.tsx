import { PencilEdit01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormDialog,
  Input,
  Select,
  ImageInput,
} from '@/components/ui/form';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Authorization, ROLES } from '@/lib/authorization';
import { Role, type User } from '@/types/api';
import { getRoleLabel } from '@/lib/utils';

import { useUpdateUser, updateUserInputSchema } from '../api/update-user';

type UpdateUserProps = {
  userId: string;
  user: User;
};

export const UpdateUser = ({ userId, user }: UpdateUserProps) => {
  const nonStudentRoles = [Role.ADMINISTRATOR, Role.USER];
  const updateUserMutation = useUpdateUser({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Usuário atualizado com sucesso',
        });
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDialog
        isDone={updateUserMutation.isSuccess}
        triggerButton={
          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
            <PencilEdit01Icon className='h-4 w-4 mr-2' />
            Editar
          </DropdownMenuItem>
        }
        title='Editar usuário'
        description='Atualize as informações do usuário abaixo'
        submitButton={
          <Button
            type='submit'
            isLoading={updateUserMutation.isPending}
            form='update-user'
          >
            Salvar alterações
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
            defaultValues: {
              ...user,
              avatarUrl: user.avatarUrl,
            },
          }}
          schema={updateUserInputSchema}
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
                    label='Nome completo'
                    error={formState.errors['fullName']}
                    registration={register('fullName')}
                  />
                  <Select
                    label='Cargo'
                    error={formState.errors['role']}
                    registration={register('role')}
                    options={nonStudentRoles.map((role) => ({
                      label: getRoleLabel(role),
                      value: role,
                    }))}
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
