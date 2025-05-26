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
          {({ register, formState, watch }) => {
            const fileList = watch('avatarFile') as FileList | undefined;
            const previewUrl = fileList?.[0]
              ? URL.createObjectURL(fileList[0])
              : null;

            return (
              <>
                <div className='space-y-4'>
                  <div className='space-y-2'>
                    <Input
                      type='file'
                      accept='image/*'
                      label='Avatar'
                      placeholder='Selecione um arquivo'
                      error={formState.errors['avatarFile']}
                      registration={register('avatarFile')}
                    />
                    {previewUrl && (
                      <div className='mt-2'>
                        <img
                          src={previewUrl}
                          alt='Avatar preview'
                          className='h-20 w-20 rounded-full object-cover'
                          onLoad={() => URL.revokeObjectURL(previewUrl)}
                        />
                      </div>
                    )}
                  </div>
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
                </div>
              </>
            );
          }}
        </Form>
      </FormDrawer>
    </Authorization>
  );
};
