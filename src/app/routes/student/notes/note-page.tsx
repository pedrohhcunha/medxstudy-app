import { Link, useParams } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { NoteInferface } from '@/features/notes/components/note-interface';
import { Editable } from '@/features/notes/components/editable';
import { useUpdateNote } from '@/features/notes/api/use-update-note';
import { Spinner } from '@/components/ui/spinner';

const NoteRoute = () => {
  const { noteId } = useParams();
  const { data: user } = useUser();
  const { data: note, isLoading } = useGetNote(noteId!);
  const { mutateAsync: editTitle } = useUpdateNote(noteId!);
  const studentId = user?.studentId?._id;

  if (isLoading) {
    return (
      <div className='w-full h-full flex items-center justify-center'>
        <Spinner />
      </div>
    );
  }

  if (!note) {
    return (
      <div className='w-full h-full flex items-center justify-center'>
        Anotação não encontrada, tente recarregar a página
      </div>
    );
  }

  return (
    <>
      <ContentLayout
        title={
          <Editable
            initialValue={note.title}
            onSave={async (title) => {
              await editTitle({ title });
            }}
          />
        }
      >
        <Button variant='outline' size='sm' className='mb-6' asChild>
          <Link
            to={paths.student.notes.getHref(studentId!)}
            className='flex items-center gap-2'
          >
            <ChevronLeft className='h-4 w-4' />
            Voltar para listagem de anotações
          </Link>
        </Button>
        <NoteInferface originalContent={note.content} noteId={note._id} />
      </ContentLayout>
    </>
  );
};

export default NoteRoute;
