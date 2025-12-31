import { PlusSignIcon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { Form, FormDialog, Input, Select } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';
import { BRAZILIAN_STATES } from '@/lib/states';

import {
  createStudentInputSchema,
  useCreateStudent,
} from '../api/create-student';

export const CreateStudent = () => {
  const createStudentMutation = useCreateStudent({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Estudante criado com sucesso',
        });
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDialog
        isDone={createStudentMutation.isSuccess}
        triggerButton={
          <Button size='sm' leftIcon={<PlusSignIcon className='size-4' />}>
            Criar estudante
          </Button>
        }
        title='Criar estudante'
        submitButton={
          <Button
            type='submit'
            isLoading={createStudentMutation.isPending}
            form='create-student'
          >
            Criar
          </Button>
        }
      >
        <Form
          id='create-student'
          onSubmit={(values) => {
            createStudentMutation.mutate(values);
          }}
          options={{
            defaultValues: {
              fullName: '',
              email: '',
              password: '',
              course: '',
              semester: '',
              state: 'SP' as const,
            },
          }}
          schema={createStudentInputSchema}
        >
          {({ register, formState }) => {
            return (
              <>
                <div className='space-y-4'>
                  <Input
                    label='Nome completo *'
                    error={formState.errors['fullName']}
                    registration={register('fullName')}
                  />
                  <Input
                    label='Email *'
                    error={formState.errors['email']}
                    registration={register('email')}
                    type='email'
                  />
                  <Input
                    label='Senha *'
                    error={formState.errors['password']}
                    registration={register('password')}
                    type='password'
                  />
                  <Input
                    label='Curso *'
                    error={formState.errors['course']}
                    registration={register('course')}
                  />
                  <Input
                    label='Semestre *'
                    error={formState.errors['semester']}
                    registration={register('semester')}
                  />
                  <Select
                    label='Estado *'
                    error={formState.errors['state']}
                    registration={register('state')}
                    options={BRAZILIAN_STATES}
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
