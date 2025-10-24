import { Edit } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { Form, FormDialog, Input, Select } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';
import { BRAZILIAN_STATES } from '@/lib/states';
import { type Student } from '@/types/api';

import {
  updateStudentInputSchema,
  useUpdateStudent,
} from '@/features/student/api/update-student';

type UpdateStudentProps = {
  studentId: number;
  student: Student;
};

export const UpdateStudent = ({ studentId, student }: UpdateStudentProps) => {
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
          <Button variant='ghost' size='sm' icon={<Edit className='h-4 w-4' />}>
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
              studentId,
            });
          }}
          options={{
            defaultValues: {
              fullName: student.userId.fullName,
              course: student.course,
              semester: student.semester,
              state: student.state as any,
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
                    label='Curso'
                    error={formState.errors['course']}
                    registration={register('course')}
                  />
                  <Input
                    label='Semestre'
                    error={formState.errors['semester']}
                    registration={register('semester')}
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
