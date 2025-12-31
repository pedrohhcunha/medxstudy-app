import { PencilEdit01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { Form, FormDialog, Input, Select } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';
import { BRAZILIAN_STATES, type BrazilianStateCode } from '@/lib/states';
import { type Student } from '@/types/api';

import {
  updateStudentInputSchema,
  useUpdateStudent,
} from '@/features/student/api/update-student';

type UpdateStudentProps = {
  studentId: number;
  student: Student;
};

export const UpdateStudent = ({ student }: UpdateStudentProps) => {
  const updateStudentMutation = useUpdateStudent({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Estudante atualizado com sucesso',
        });
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDialog
        isDone={updateStudentMutation.isSuccess}
        triggerButton={
          <Button
            variant='ghost'
            size='sm'
            leftIcon={<PencilEdit01Icon className='h-4 w-4' />}
          >
            Editar
          </Button>
        }
        title='Editar estudante'
        submitButton={
          <Button
            type='submit'
            isLoading={updateStudentMutation.isPending}
            form='update-student'
          >
            Salvar
          </Button>
        }
      >
        <Form
          id='update-student'
          onSubmit={(data) => {
            updateStudentMutation.mutate({
              data,
            });
          }}
          options={{
            defaultValues: {
              fullName: student.userId.fullName,
              state: student.state as BrazilianStateCode,
              phone: student.phone,
              university: student.university,
            },
          }}
          schema={updateStudentInputSchema}
        >
          {({ register, formState }) => {
            return (
              <>
                <div className='space-y-4'>
                  <div className='rounded-lg bg-gray-50 p-3'>
                    <p className='text-sm text-gray-600'>
                      <strong>Email:</strong> {student.userId.email}
                    </p>
                  </div>
                  <Input
                    label='Nome completo'
                    error={formState.errors['fullName']}
                    registration={register('fullName')}
                  />
                  <Input
                    label='Telefone'
                    error={formState.errors['phone']}
                    registration={register('phone')}
                  />
                  <Input
                    label='Universidade'
                    error={formState.errors['university']}
                    registration={register('university')}
                  />
                  <Select
                    label='Estado'
                    error={formState.errors['state'] as any}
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
