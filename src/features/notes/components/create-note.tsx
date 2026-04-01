import { PlusSignIcon } from 'hugeicons-react';
import { useState } from 'react';
import type React from 'react';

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

type CreateNoteProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
};

export const CreateNote = ({
  open,
  onOpenChange,
  children,
}: CreateNoteProps) => {
  const { data: user } = useUser();
  const { mutateAsync: createNote } = useCreateNote();
  const [title, setTitle] = useState('');
  const navigate = useNavigate();

  if (!user?.studentId?._id) return null;

  const handleCreate = async () => {
    try {
      const note = await createNote({ title });

      toast.success('Resumo criado');

      navigate(paths.student.notes.getHref(user!.studentId!._id, note._id));
      onOpenChange?.(false);
    } catch (err: any) {
      console.error('Falha ao criar resumo', err?.message);
    }
    setTitle('');
  };

  return (
    <Authorization allowedRoles={[ROLES.STUDENT]}>
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          {children ? (
            <span>{children}</span>
          ) : (
            <Button size='sm' leftIcon={<PlusSignIcon className='size-4' />}>
              Iniciar novo resumo
            </Button>
          )}
        </PopoverTrigger>
        <PopoverContent align='start' className='w-80'>
          <div className='flex flex-col gap-3'>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Título do resumo'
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
