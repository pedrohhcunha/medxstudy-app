import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useUser } from '@/lib/auth';
import { PencilEdit01Icon } from 'hugeicons-react';

type StudentProfileDataProps = {
  setIsEditing: (value: boolean) => void;
};

export const StudentProfileData = ({
  setIsEditing,
}: StudentProfileDataProps) => {
  const { data: user } = useUser();
  const student = user?.studentId;

  return (
    <Card className='w-full border shadow-sm'>
      <CardHeader className='pb-6'>
        <div className='flex items-center justify-between'>
          <div>
            <h3 className='text-lg font-semibold'>Dados do Estudante</h3>
            <p className='text-xs text-muted-foreground mt-0.5'>
              Informações acadêmicas
            </p>
          </div>
          <Button
            variant='ghost'
            size='sm'
            type='button'
            title='Editar dados do estudante'
            onClick={() => setIsEditing(true)}
            className='h-9'
            leftIcon={<PencilEdit01Icon className='size-4' />}
          >
            Editar
          </Button>
        </div>
      </CardHeader>
      <CardContent className='pb-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <div className='space-y-1.5'>
            <div className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
              Telefone
            </div>
            <div className='text-sm font-medium'>{student?.phone || '-'}</div>
          </div>
          <div className='space-y-1.5'>
            <div className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
              Universidade
            </div>
            <div className='text-sm font-medium'>
              {student?.university || '-'}
            </div>
          </div>
          <div className='space-y-1.5'>
            <div className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
              Estado
            </div>
            <div className='text-sm font-medium'>{student?.state || '-'}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
