import { ContentLayout } from '@/components/layouts';
import { useParams, useNavigate } from 'react-router';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { NoteInferface } from '@/features/notes/components/note-interface';
import { useUpdateNote } from '@/features/notes/api/use-update-note';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { paths } from '@/config/paths';
import { ChatMode } from '@/types/api';
import { File02Icon, Message01Icon } from 'hugeicons-react';
import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import { ChildrenNotesSection } from '@/features/notes/components/children-notes-section';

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

const CHAT_MODE_OPTIONS: { label: string; mode: ChatMode }[] = [
  { label: 'DNX', mode: ChatMode.DEFAULT },
  { label: 'Sim', mode: ChatMode.SIM },
  { label: 'Think', mode: ChatMode.THINK },
  { label: 'Test', mode: ChatMode.TEST },
];

// Componente separado para o conteúdo da nota
const NoteContent = ({ noteId }: { noteId: string }) => {
  const { studentId } = useParams<{ studentId: string }>();
  const navigate = useNavigate();
  const { data: note, isLoading } = useGetNote(noteId);
  const { mutateAsync: updateNote, isPending } = useUpdateNote(noteId);

  const handleStartConversation = (mode: ChatMode) => {
    if (!studentId) return;
    navigate(paths.student.chat.getHref(studentId, mode, undefined, noteId));
  };

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const debouncedTitle = useDebounce(title, 1000);
  const debouncedContent = useDebounce(content, 2000);

  // Sincronizar com dados da nota
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note?._id]);

  // Auto-save do título
  useEffect(() => {
    if (!note || !title || title === note.title) return;

    updateNote({ title });
  }, [debouncedTitle]);

  // Auto-save do conteúdo
  useEffect(() => {
    if (!note || content === note.content) return;

    updateNote({ content });
  }, [debouncedContent]);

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
    <ContentLayout
      title={title || 'Sem título'}
      rightContent={
        <div className='flex items-center gap-2'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='outline' size='sm' className='gap-2'>
                <span className='text-sm flex items-center gap-2'>
                  <Message01Icon className='size-4' />
                  Conversar
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              {CHAT_MODE_OPTIONS.map(({ label, mode }) => (
                <DropdownMenuItem
                  key={mode}
                  onClick={() => handleStartConversation(mode)}
                >
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {isPending && (
            <div className='flex items-center gap-2 text-sm text-muted-foreground'>
              <Spinner className='w-4 h-4' />
              <span>Salvando...</span>
            </div>
          )}
        </div>
      }
    >
      <div className='flex flex-col h-[calc(100vh-50px)]'>
        <div className='px-12 py-6 shrink-0'>
          <input
            type='text'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder='Nova anotação'
            className='text-4xl font-bold w-full bg-transparent border-none outline-none focus:outline-none'
          />
        </div>

        {/* Editor de conteúdo */}
        <div className='overflow-hidden w-full h-full'>
          <NoteInferface
            originalContent={content}
            onChange={(newContent) => setContent(newContent)}
          />
        </div>

        {/* Anotações filhas */}
        <ChildrenNotesSection noteId={noteId} />
      </div>
    </ContentLayout>
  );
};

export default NotesRoute;
