import { Link, useParams } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { NoteInferface } from '@/features/notes/components/note-interface';

const NoteRoute = () => {
  const { noteId } = useParams();
  const { data: user } = useUser();
  const { data: note } = useGetNote(noteId!);
  const studentId = user?.studentId?._id;

  if (!note) {
    return <div>nao tem</div>;
  }

  return (
    <>
      <ContentLayout title={note.title}>
        <Button variant='outline' size='sm' className='mb-6' asChild>
          <Link
            to={paths.student.notes.getHref(studentId!)}
            className='flex items-center gap-2'
          >
            <ChevronLeft className='h-4 w-4' />
            Voltar para listagem de notas
          </Link>
        </Button>
        <NoteInferface originalContent={note.content} noteId={note._id} />
      </ContentLayout>
    </>
  );
};

export default NoteRoute;
