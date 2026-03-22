import { ContentLayout } from '@/components/layouts';
import { useParams, Link, useNavigate } from 'react-router';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { useCreateNote } from '@/features/notes/api/use-create-note';
import { NoteInferface } from '@/features/notes/components/note-interface';
import { useUpdateNote } from '@/features/notes/api/use-update-note';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import {
  ArrowRight01Icon,
  File02Icon,
  PlusSignIcon,
  Tick01Icon,
} from 'hugeicons-react';
import { useState, useEffect, useRef } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import { ChildrenNotesSection } from '@/features/notes/components/children-notes-section';
import { cn } from '@/lib/utils';
import { paths } from '@/config/paths';

const BreadcrumbAncestors = ({
  noteId,
  studentId,
}: {
  noteId: string;
  studentId: string;
}) => {
  const { data: note } = useGetNote(noteId);

  if (!note) return <span className='opacity-40'>...</span>;

  return (
    <>
      {note.parentId && (
        <>
          <BreadcrumbAncestors noteId={note.parentId} studentId={studentId} />
          <ArrowRight01Icon className='size-3 shrink-0' />
        </>
      )}
      <Link
        to={paths.student.notes.getHref(studentId, noteId)}
        className='hover:text-foreground transition-colors truncate max-w-40'
      >
        {note.title || 'Sem título'}
      </Link>
    </>
  );
};

const NotesRoute = () => {
  const { noteId, studentId } = useParams<{
    noteId?: string;
    studentId: string;
  }>();
  const navigate = useNavigate();
  const { mutateAsync: createNote, isPending: isCreating } = useCreateNote();

  const handleAutoCreate = async () => {
    try {
      const note = await createNote({ title: 'Novo resumo' });
      navigate(paths.student.notes.getHref(studentId!, note._id));
    } catch {}
  };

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

          <div className='text-center space-y-4 max-w-sm'>
            <h2 className='text-xl font-semibold text-foreground tracking-tight'>
              Nenhum resumo selecionado
            </h2>
            <p className='text-sm text-muted-foreground leading-relaxed'>
              Escolha um resumo na lista ao lado ou crie o seu primeiro agora.
            </p>
            <Button
              leftIcon={<PlusSignIcon className='size-4' />}
              onClick={handleAutoCreate}
              isLoading={isCreating}
            >
              Criar meu primeiro resumo
            </Button>
          </div>
        </div>
      </ContentLayout>
    );
  }

  return <NoteContent noteId={noteId} />;
};

// Componente separado para o conteúdo do resumo
const NoteContent = ({ noteId }: { noteId: string }) => {
  const { studentId } = useParams<{ studentId: string }>();
  const { data: note, isLoading } = useGetNote(noteId);
  const { mutateAsync: updateNote, isPending } = useUpdateNote(noteId);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saved, setSaved] = useState(false);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasPendingRef = useRef(false);

  const debouncedTitle = useDebounce(title, 1000);
  const debouncedContent = useDebounce(content, 2000);

  // Sincronizar com dados da nota
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note?._id]);

  // Detecta transição isPending true → false para mostrar "Salvo"
  useEffect(() => {
    if (wasPendingRef.current && !isPending) {
      setSaved(true);
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
      savedTimerRef.current = setTimeout(() => setSaved(false), 2000);
    }
    wasPendingRef.current = isPending;
  }, [isPending]);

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
          {isPending && (
            <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
              <Spinner className='w-3 h-3' />
              <span>Salvando...</span>
            </div>
          )}
          {!isPending && saved && (
            <div
              className={cn(
                'flex items-center gap-1.5 text-xs text-muted-foreground transition-opacity duration-500',
              )}
            >
              <Tick01Icon className='w-3.5 h-3.5 text-green-500' />
              <span>Salvo</span>
            </div>
          )}
        </div>
      }
    >
      <div className='flex flex-col'>
        <div className='px-12 py-6 shrink-0'>
          {/* Breadcrumb */}
          {note.parentId && (
            <div className='flex items-center gap-1 text-xs text-muted-foreground mb-3 flex-wrap'>
              <BreadcrumbAncestors
                noteId={note.parentId}
                studentId={studentId!}
              />
              <ArrowRight01Icon className='size-3 shrink-0' />
              <span className='text-foreground/70 truncate max-w-40'>
                {title || 'Sem título'}
              </span>
            </div>
          )}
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
