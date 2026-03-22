import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Form, Input, Select } from '@/components/ui/form';
import { toast } from '@/components/ui/sonner';
import { StudentSemester } from '@/types/api';
import { Tick02Icon } from 'hugeicons-react';
import { useQueryClient } from '@tanstack/react-query';

import {
  updateStudentInputSchema,
  useUpdateStudent,
} from '@/features/student/api/update-student';
import { useUser } from '@/lib/auth';

type StudentProfileEditProps = {
  setIsEditing: (value: boolean) => void;
};

export const StudentProfileEdit = ({
  setIsEditing,
}: StudentProfileEditProps) => {
  const { data: user } = useUser();
  const student = user?.studentId;
  const queryClient = useQueryClient();

  const updateStudentMutation = useUpdateStudent({
    mutationConfig: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['authenticated-user'],
        });
        toast.success('Sucesso!', {
          description: 'Dados do estudante atualizados com sucesso',
        });
        setIsEditing(false);
      },
    },
  });

  const semesterOptions = Object.values(StudentSemester).map((semester) => ({
    label: `${semester} semestre`,
    value: semester,
  }));

  return (
    <Card className='w-full p-4'>
      <CardHeader className='pt-2'>
        <div className='flex items-center gap-4'>
          <div className='flex flex-row flex-1 justify-between items-center'>
            <span className='text-xl font-bold'>Editar dados do estudante</span>
            <span className='text-xs text-muted-foreground'>
              <Button
                variant='ghost'
                size='icon'
                type='button'
                title='Cancelar Edição'
                onClick={() => setIsEditing(false)}
                className='w-fit'
              >
                <div className='flex items-center gap-1 text-muted-foreground hover:text-destructive'>
                  <span>Cancelar</span>
                </div>
              </Button>
              <Button
                variant='ghost'
                size='icon'
                form='update-student'
                type='submit'
                isLoading={updateStudentMutation.isPending}
                title='Salvar dados do estudante'
                className='w-fit'
              >
                <div className='flex items-center gap-1'>
                  <span className='text-primary'>Salvar</span>
                  <Tick02Icon className='size-4 text-primary' />
                </div>
              </Button>
            </span>
          </div>
        </div>
      </CardHeader>
      <hr />
      <CardContent className='pt-6 pb-6'>
        <Form
          id='update-student'
          onSubmit={(data) => {
            if (!student) return;
            updateStudentMutation.mutate({ data });
          }}
          options={{
            defaultValues: {
              fullName: user?.fullName ?? '',
              phone: student?.phone ?? '',
              university: student?.university ?? '',
              semester: student?.semester,
            },
          }}
          schema={updateStudentInputSchema}
        >
          {({ register, formState }) => (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
              <Input
                label='Nome completo'
                error={formState.errors['fullName']}
                registration={register('fullName')}
                className='sm:col-span-2 lg:col-span-1'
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
                label='Semestre'
                error={formState.errors['semester']}
                registration={register('semester')}
                options={semesterOptions}
                placeholder='Selecione o semestre'
                className='sm:col-span-2 lg:col-span-1'
              />
            </div>
          )}
        </Form>
      </CardContent>
    </Card>
  );
};
