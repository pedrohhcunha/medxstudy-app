import { IconPencil } from '@tabler/icons-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  FileUpload,
  Form,
  FormDrawer,
  Input,
  Select,
} from '@/components/ui/form';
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
            defaultValues: {
              ...user,
              avatarFile: undefined,
              avatarUrl: user.avatarUrl ?? null,
            },
          }}
          schema={updateUserInputSchema}
        >
          {({ register, formState, watch, setValue }) => {
            const fileList = watch('avatarFile') as FileList | undefined;
            const avatarUrl = watch('avatarUrl');
            const previewUrl = fileList?.[0]
              ? URL.createObjectURL(fileList[0])
              : avatarUrl;

            return (
              <>
                <div className='space-y-4'>
                  <FileUpload
                    label='Avatar'
                    error={formState.errors['avatarFile']}
                    registration={register('avatarFile')}
                    preview={previewUrl}
                    onRemove={() => {
                      const input = document.querySelector(
                        'input[name="avatarFile"]',
                      ) as HTMLInputElement;
                      if (input) {
                        input.value = '';
                        input.dispatchEvent(
                          new Event('change', { bubbles: true }),
                        );
                      }
                      setValue('avatarUrl', null);
                    }}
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
                  />
                  <Select
                    label='Cargo'
                    error={formState.errors['role']}
                    registration={register('role')}
                    options={Object.values(Role).map((role) => ({
                      label: role.replace('_', ' '),
                      value: role,
                    }))}
                  />
                </div>
              </>
            );
          }}
        </Form>
      </FormDrawer>
    </Authorization>
  );
};
