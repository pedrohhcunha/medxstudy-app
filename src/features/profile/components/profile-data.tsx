import { PencilEdit01Icon } from 'hugeicons-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

import { useUser } from '@/lib/auth';
import { getFirstAndLastWord, getInitials, getRoleLabel } from '@/lib/utils';
import { Role } from '@/types/api';

interface ProfileDataProps {
  setIsEditing: (value: boolean) => void;
}

export const ProfileData = ({ setIsEditing }: ProfileDataProps) => {
  const { data: user } = useUser();
  const student = user?.studentId;
  const birthDateFormatted = student?.birthDate
    ? (() => {
        try {
          return new Date(student.birthDate).toLocaleDateString();
        } catch {
          return student.birthDate;
        }
      })()
    : '-';
  const studyMatrix =
    student?.studyMatrixDocumentId &&
    typeof student.studyMatrixDocumentId === 'object'
      ? student.studyMatrixDocumentId
      : undefined;

  return (
    <Card className='w-full border shadow-none dark:shadow-sm'>
      <CardHeader className='pb-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <Avatar className='w-11 h-11 ring-2 ring-primary/10'>
              <AvatarImage src={user?.avatarUrl} />
              <AvatarFallback className='bg-primary/10 text-primary font-semibold'>
                {user?.fullName ? getInitials(user.fullName) : ''}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className='text-lg font-semibold'>
                {getFirstAndLastWord(user?.fullName ?? '')}
              </h3>
              <p className='text-xs text-muted-foreground'>
                {getRoleLabel(user?.role ?? Role.USER)}
              </p>
            </div>
          </div>
          <Button
            variant='ghost'
            size='sm'
            onClick={() => setIsEditing(true)}
            title='Editar Perfil'
            className='h-9'
            leftIcon={<PencilEdit01Icon className='size-4' />}
          >
            Editar
          </Button>
        </div>
      </CardHeader>
      <CardContent className='pb-6'>
        <div className='space-y-6'>
          <div>
            <h4 className='text-md font-semibold mb-3 text-foreground/80'>
              Informações Pessoais
            </h4>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              <div className='space-y-1.5'>
                <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                  Email
                </span>
                <p className='text-sm font-medium break-all'>{user?.email}</p>
              </div>
              <div className='space-y-1.5'>
                <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                  Tipo
                </span>
                <p className='text-sm font-medium'>
                  {getRoleLabel(user?.role ?? Role.USER)}
                </p>
              </div>
              <div className='space-y-1.5'>
                <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                  Criado em
                </span>
                <p className='text-sm font-medium'>
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString('pt-BR')
                    : ''}
                </p>
              </div>
            </div>
          </div>

          {student && (
            <div>
              <h4 className='text-md font-semibold mb-3 text-foreground/80'>
                Informações Acadêmicas
              </h4>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                <div className='space-y-1.5'>
                  <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    Telefone
                  </span>
                  <p className='text-sm font-medium'>{student?.phone || '-'}</p>
                </div>
                <div className='space-y-1.5'>
                  <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    Universidade
                  </span>
                  <p className='text-sm font-medium'>
                    {student?.university || '-'}
                  </p>
                </div>
                <div className='space-y-1.5'>
                  <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    Como prefere ser chamado
                  </span>
                  <p className='text-sm font-medium'>
                    {student?.preferredName || '-'}
                  </p>
                </div>
                <div className='space-y-1.5'>
                  <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    Data de nascimento
                  </span>
                  <p className='text-sm font-medium'>{birthDateFormatted}</p>
                </div>
                <div className='space-y-1.5'>
                  <span className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    Semestre
                  </span>
                  <p className='text-sm font-medium'>
                    {student?.semester || '-'}
                  </p>
                </div>
              </div>

              <div className='mt-6'>
                <h4 className='text-sm font-medium'>Informações de estudo</h4>
                <div className='mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                  <div>
                    <div className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                      Objetivo / Contexto
                    </div>
                    <div className='text-sm font-medium'>
                      {student?.study?.objective || '-'}
                    </div>
                  </div>
                  <div>
                    <div className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                      Dificuldades
                    </div>
                    <div className='text-sm font-medium'>
                      {student?.study?.difficulties || '-'}
                    </div>
                  </div>
                  <div>
                    <div className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                      Matriz curricular
                    </div>
                    <div className='text-sm font-medium'>
                      {studyMatrix?.fileUrl ? (
                        <a
                          href={studyMatrix.fileUrl}
                          target='_blank'
                          className='all-unset transition-all duration-300 ease-in-out hover:text-primary'
                        >
                          {studyMatrix.fileName}
                        </a>
                      ) : (
                        '-'
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
