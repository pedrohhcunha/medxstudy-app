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
      <ContentLayout title='Resumos'>
        <div className='flex flex-col items-center justify-center h-full p-8'>
          {/* Gradient circles */}
          <div className='relative mb-8'>
            <div className='absolute inset-0 flex items-center justify-center'>
              <div
                className='absolute w-40 h-40 rounded-full bg-primary/5 animate-pulse'
                style={{ animationDuration: '3s' }}
              />
              <div
                className='absolute w-32 h-32 rounded-full bg-primary/10 animate-pulse'
                style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}
              />
              <div
                className='absolute w-24 h-24 rounded-full bg-primary/15 animate-pulse'
                style={{ animationDuration: '2s', animationDelay: '0.6s' }}
              />
            </div>
            <div className='relative z-10 flex items-center justify-center w-28 h-28 rounded-full bg-linear-to-br from-primary/20 via-primary/10 to-transparent backdrop-blur-sm border border-primary/20 shadow-xl'>
              <File02Icon
                className='w-12 h-12 text-primary animate-pulse'
                style={{ animationDuration: '2s' }}
              />
            </div>
            <div
              className='absolute -top-4 -right-4 w-3 h-3 rounded-full bg-primary/30 animate-bounce'
              style={{ animationDuration: '3s' }}
            />
            <div
              className='absolute -bottom-2 -left-6 w-2 h-2 rounded-full bg-primary/40 animate-bounce'
              style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}
            />
            <div
              className='absolute top-1/2 -right-8 w-2.5 h-2.5 rounded-full bg-primary/20 animate-bounce'
              style={{ animationDuration: '2.8s', animationDelay: '0.8s' }}
            />
          </div>

          <div className='text-center space-y-3 max-w-md'>
            <h2 className='text-xl font-semibold text-foreground tracking-tight'>
              Selecione um resumo
            </h2>
            <p className='text-sm text-muted-foreground leading-relaxed'>
              Escolha um resumo da lista ao lado para visualizá-lo e editá-lo,
              ou crie um novo resumo clicando no botão{' '}
              <span className='inline-flex items-center justify-center w-5 h-5 rounded bg-primary/15 text-primary text-xs font-bold align-middle'>
                +
              </span>
            </p>
          </div>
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

// Componente separado para o conteúdo do resumo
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
      <ContentLayout title='Resumos' hideTitle>
        <div className='w-full h-full flex items-center justify-center'>
          <Spinner />
        </div>
      </ContentLayout>
    );
  }

  if (!note) {
    return (
      <ContentLayout title='Resumos' hideTitle>
        <div className='w-full h-full flex items-center justify-center'>
          Resumo não encontrado, tente recarregar a página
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
      <div className='flex flex-col'>
        <div className='px-12 py-6 shrink-0'>
          <input
            type='text'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder='Novo resumo'
            className='text-4xl font-bold w-full bg-transparent border-none outline-none focus:outline-none'
          />
        </div>

        {/* Editor de conteúdo */}
        <div className='w-full'>
          <NoteInferface
            originalContent={content}
            onChange={(newContent) => setContent(newContent)}
          />
        </div>

        {/* Resumos relacionados */}
        <ChildrenNotesSection noteId={noteId} />
      </div>
    </ContentLayout>
  );
};

export default NotesRoute;
