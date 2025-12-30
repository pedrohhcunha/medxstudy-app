import { ContentLayout } from '@/components/layouts';
import { useParams } from 'react-router';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { NoteInferface } from '@/features/notes/components/note-interface';
import { Editable } from '@/features/notes/components/editable';
import { useUpdateNote } from '@/features/notes/api/use-update-note';
import { Spinner } from '@/components/ui/spinner';
import { File02Icon } from 'hugeicons-react';

const NotesRoute = () => {
  const { noteId } = useParams<{ noteId?: string }>();

  // Se não há noteId, mostra estado vazio
  if (!noteId) {
    return (
      <ContentLayout title='Anotações'>
        <div className='flex flex-col items-center justify-center h-full p-8'>
          <File02Icon className='w-16 h-16 text-muted-foreground mb-4' />
          <h2 className='text-2xl font-semibold mb-2'>
            Selecione uma anotação
          </h2>
          <p className='text-muted-foreground text-center max-w-md'>
            Escolha uma anotação da lista ao lado para visualizá-la e editá-la,
            ou crie uma nova anotação clicando no botão +
          </p>
        </div>
      </ContentLayout>
    );
  }

  return <NoteContent noteId={noteId} />;
};

// Componente separado para o conteúdo da nota
const NoteContent = ({ noteId }: { noteId: string }) => {
  const { data: note, isLoading } = useGetNote(noteId);
  const { mutateAsync: editTitle } = useUpdateNote(noteId);

  if (isLoading) {
    return (
      <ContentLayout title='Anotações' hideTitle>
        <div className='w-full h-full flex items-center justify-center'>
          <Spinner />
        </div>
      </ContentLayout>
    );
  }

  if (!note) {
    return (
      <ContentLayout title='Anotações' hideTitle>
        <div className='w-full h-full flex items-center justify-center'>
          Anotação não encontrada, tente recarregar a página
        </div>
      </ContentLayout>
    );
  }

  return (
    <ContentLayout title={note.title} hideTitle>
      <div className='flex flex-col h-full'>
        <div className='border-b border-border/40 px-12 py-6'>
          <Editable
            initialValue={note.title}
            onSave={async (title) => {
              await editTitle({ title });
            }}
            className='text-4xl font-bold'
          />
        </div>
        <div className='flex-1 overflow-hidden'>
          <NoteInferface originalContent={note.content} noteId={note._id} />
        </div>
      </div>
    </ContentLayout>
  );
};

export default NotesRoute;
