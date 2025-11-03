import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

import { Authorization, ROLES } from '@/lib/authorization';
import { useUser } from '@/lib/auth';
import { useCreateNote } from '../api/use-create-note';
import { toast } from '@/components/ui/sonner';
import { useNavigate } from 'react-router';
import { paths } from '@/config/paths';

export const CreateNote = () => {
  const { data: user } = useUser();
  const { mutateAsync: createNote } = useCreateNote();
  const [title, setTitle] = useState('');
  const navigate = useNavigate();

  if (!user?.studentId?._id) return null;

  const handleCreate = async () => {
    try {
      const note = await createNote({ title });

      toast.success('Anotação criada');

      navigate(paths.student.note.getHref(user!.studentId!._id, note._id));
    } catch (err: any) {
      console.error('Falha ao criar anotação', err?.message);
    }
    setTitle('');
  };

  return (
    <Authorization allowedRoles={[ROLES.STUDENT]}>
      <Popover>
        <PopoverTrigger asChild>
          <Button size='sm' icon={<IconPlus className='size-4' />}>
            Iniciar nova anotação
          </Button>
        </PopoverTrigger>
        <PopoverContent align='start' className='w-80'>
          <div className='flex flex-col gap-3'>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Título da anotação'
            />
            <Button size='sm' onClick={handleCreate} disabled={!title.trim()}>
              Criar
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </Authorization>
  );
};
