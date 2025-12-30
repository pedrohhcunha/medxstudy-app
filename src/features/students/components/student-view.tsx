import { ViewIcon } from 'hugeicons-react';

import { GradientDialog } from '@/components/ui/dialog/gradient-dialog';
import { ActionItem } from '@/components/ui/table/action-item';
import { type Student } from '@/types/api';
import { formatDate } from '@/lib/utils';

interface StudentViewProps {
  student: Student;
}

export const StudentView = ({ student }: StudentViewProps) => {
  return (
    <GradientDialog
      title='Visualizar Estudante'
      trigger={
        <ActionItem>
          <div className='flex flex-row items-center justify-start gap-2 w-full'>
            <ViewIcon className='h-4 w-4' />
            Visualizar
          </div>
        </ActionItem>
      }
    >
      <div className='space-y-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='space-y-4'>
            <div>
              <label className='text-sm font-medium text-muted-foreground'>
                Nome Completo
              </label>
              <p className='text-sm font-medium'>{student.userId.fullName}</p>
            </div>
            <div>
              <label className='text-sm font-medium text-muted-foreground'>
                Email
              </label>
              <p className='text-sm font-medium'>{student.userId.email}</p>
            </div>
            <div>
              <label className='text-sm font-medium text-muted-foreground'>
                Universidade
              </label>
              <p className='text-sm font-medium'>{student.university}</p>
            </div>
          </div>
          <div className='space-y-4'>
            <div>
              <label className='text-sm font-medium text-muted-foreground'>
                Telefone
              </label>
              <p className='text-sm font-medium'>{student.phone}</p>
            </div>
            <div>
              <label className='text-sm font-medium text-muted-foreground'>
                Estado
              </label>
              <p className='text-sm font-medium'>{student.state}</p>
            </div>
            <div>
              <label className='text-sm font-medium text-muted-foreground'>
                Criado em
              </label>
              <p className='text-sm font-medium'>
                {formatDate(student.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {student.preferences && (
          <div className='border-t pt-4'>
            <h4 className='text-sm font-medium mb-3'>Preferências</h4>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='text-sm font-medium text-muted-foreground'>
                  Notificações por Email
                </label>
                <p className='text-sm font-medium'>
                  {student.preferences.emailNotifications
                    ? 'Ativado'
                    : 'Desativado'}
                </p>
              </div>
              {student.preferences.timezone && (
                <div>
                  <label className='text-sm font-medium text-muted-foreground'>
                    Fuso Horário
                  </label>
                  <p className='text-sm font-medium'>
                    {student.preferences.timezone}
                  </p>
                </div>
              )}
              {student.preferences.language && (
                <div>
                  <label className='text-sm font-medium text-muted-foreground'>
                    Idioma
                  </label>
                  <p className='text-sm font-medium'>
                    {student.preferences.language}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </GradientDialog>
  );
};
