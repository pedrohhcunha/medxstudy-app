import { Settings01Icon } from 'hugeicons-react';
import { toast } from '@/components/ui/sonner';

import { Button } from '@/components/ui/button';
import { Form, FormDialog, Select } from '@/components/ui/form';
import { Authorization, ROLES } from '@/lib/authorization';
import { type Student } from '@/types/api';

import {
  updateStudentStatusInputSchema,
  useUpdateStudentStatus,
} from '../api/update-student-status';
import { ActionItem } from '@/components/ui/table/action-item';

type UpdateStudentStatusProps = {
  studentId: number;
  student: Student;
};

export const UpdateStudentStatus = ({
  studentId,
  student,
}: UpdateStudentStatusProps) => {
  const updateStudentStatusMutation = useUpdateStudentStatus({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Sucesso!', {
          description: 'Status do estudante atualizado com sucesso',
        });
      },
    },
  });

  return (
    <Authorization allowedRoles={[ROLES.ADMINISTRATOR]}>
      <FormDialog
        isDone={updateStudentStatusMutation.isSuccess}
        triggerButton={
          <ActionItem>
            <Settings01Icon className='h-4 w-4' />
            Alterar status
          </ActionItem>
        }
        title='Atualizar status do estudante'
        submitButton={
          <Button
            type='submit'
            isLoading={updateStudentStatusMutation.isPending}
            form='update-student-status'
          >
            Atualizar
          </Button>
        }
      >
        <Form
          id='update-student-status'
          onSubmit={(data) => {
            updateStudentStatusMutation.mutate({
              data,
              studentId,
            });
          }}
          options={{
            defaultValues: {
              status: 'ACTIVE' as const,
            },
          }}
          schema={updateStudentStatusInputSchema}
        >
          {({ register, formState }) => {
            const statusOptions = [
              { label: 'Onboarding', value: 'ONBOARDING' },
              { label: 'Ativo', value: 'ACTIVE' },
              { label: 'Inativo', value: 'INACTIVE' },
            ];

            return (
              <>
                <div className='space-y-4'>
                  <div className='rounded-lg bg-gray-50 p-3'>
                    <p className='text-sm text-gray-600'>
                      <strong>Estudante:</strong> {student.userId.fullName} (
                      {student.userId.email})
                    </p>
                    <p className='text-sm text-gray-600'>
                      <strong>Universidade:</strong> {student.university} -{' '}
                      {student.state}
                    </p>
                  </div>
                  <Select
                    label='Status *'
                    error={formState.errors['status']}
                    registration={register('status')}
                    options={statusOptions}
                    defaultValue='ACTIVE'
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
