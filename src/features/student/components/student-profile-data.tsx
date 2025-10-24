import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useUser } from '@/lib/auth';
import { IconEdit } from '@tabler/icons-react';

type StudentProfileDataProps = {
  setIsEditing: (value: boolean) => void;
};

export const StudentProfileData = ({
  setIsEditing,
}: StudentProfileDataProps) => {
  const { data: user } = useUser();
  const student = user?.studentId;

  return (
    <Card className='w-full p-4'>
      <CardHeader className='pt-2'>
        <div className='flex items-center gap-4'>
          <div className='flex flex-row flex-1 justify-between items-center'>
            <span className='text-xl font-bold'>Dados do Estudante</span>
            <span className='text-xs text-muted-foreground'>
              <Button
                variant='ghost'
                size='icon'
                type='button'
                title='Editar dados do estudante'
                onClick={() => setIsEditing(true)}
                className='w-fit'
              >
                <div className='flex items-center gap-1'>
                  <span className='text-primary'>Editar</span>
                  <IconEdit className='size-4 text-primary' />
                </div>
              </Button>
            </span>
          </div>
        </div>
      </CardHeader>
      <hr />
      <CardContent className='pt-6 pb-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-sm'>
          <div>
            <div className='text-muted-foreground'>Curso</div>
            <div className='font-medium'>{student?.course || '-'}</div>
          </div>
          <div>
            <div className='text-muted-foreground'>Semestre</div>
            <div className='font-medium'>{student?.semester || '-'}</div>
          </div>
          <div>
            <div className='text-muted-foreground'>Estado</div>
            <div className='font-medium'>{student?.state || '-'}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
