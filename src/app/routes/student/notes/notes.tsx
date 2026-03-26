import { ContentLayout } from '@/components/layouts';
import { useParams, Link, useNavigate, useBlocker } from 'react-router';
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
  Alert02Icon,
} from 'hugeicons-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import { ChildrenNotesSection } from '@/features/notes/components/children-notes-section';
import { cn } from '@/lib/utils';
import { paths } from '@/config/paths';
import { useNoteEditorStore } from '@/features/notes/stores/note-editor-store';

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
              Escolha um resumo na lista ao lado ou crie um novo agora.
            </p>
            <Button
              leftIcon={<PlusSignIcon className='size-4' />}
              onClick={handleAutoCreate}
              isLoading={isCreating}
            >
              Criar um novo resumo
            </Button>
          </div>
        </div>
      </ContentLayout>
    );
  }

  return <NoteContent key={noteId} noteId={noteId} />;
};

// Componente separado para o conteúdo do resumo
const NoteContent = ({ noteId }: { noteId: string }) => {
  const { studentId } = useParams<{ studentId: string }>();
  const { data: note, isLoading } = useGetNote(noteId);
  const { mutateAsync: updateNote } = useUpdateNote(noteId);
  const draft = useNoteEditorStore((state) => state.notes[noteId]);
  const hydrateNote = useNoteEditorStore((state) => state.hydrateNote);
  const setDraftTitle = useNoteEditorStore((state) => state.setDraftTitle);
  const setDraftContent = useNoteEditorStore((state) => state.setDraftContent);
  const commitServerPatch = useNoteEditorStore(
    (state) => state.commitServerPatch,
  );
  const setSaving = useNoteEditorStore((state) => state.setSaving);
  const setError = useNoteEditorStore((state) => state.setError);

  const title = draft?.title ?? '';
  const content = draft?.content ?? '';
  const serverTitle = draft?.serverTitle ?? '';
  const serverContent = draft?.serverContent ?? '';
  const isHydrated = draft?.isHydrated ?? false;
  const isSaving = draft?.isSaving ?? false;
  const isDirty = draft?.dirty ?? false;
  const saveError = draft?.error;

  const [saved, setSaved] = useState(false);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveRequestSeqRef = useRef(0);
  const isHandlingBlockedNavigationRef = useRef(false);
  const titleDebounceReadyRef = useRef(false);
  const contentDebounceReadyRef = useRef(false);

  const debouncedTitle = useDebounce(title, 1000);
  const debouncedContent = useDebounce(content, 2000);

  useEffect(() => {
    titleDebounceReadyRef.current = false;
    contentDebounceReadyRef.current = false;
  }, [noteId]);

  useEffect(() => {
    if (!isHydrated) return;
    if (debouncedTitle === title) {
      titleDebounceReadyRef.current = true;
    }
  }, [debouncedTitle, title, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    if (debouncedContent === content) {
      contentDebounceReadyRef.current = true;
    }
  }, [debouncedContent, content, isHydrated]);

  const savePatch = useCallback(
    async (patch: { title?: string; content?: string }) => {
      const current = useNoteEditorStore.getState().notes[noteId];
      if (!current?.isHydrated) return true;

      const payload: { title?: string; content?: string } = {};
      if (patch.title !== undefined && patch.title !== current.serverTitle) {
        payload.title = patch.title;
      }
      if (
        patch.content !== undefined &&
        patch.content !== current.serverContent
      ) {
        payload.content = patch.content;
      }

      if (Object.keys(payload).length === 0) return true;

      const requestSeq = ++saveRequestSeqRef.current;
      setSaving(noteId, true);
      setError(noteId, null);

      try {
        await updateNote(payload);

        if (requestSeq !== saveRequestSeqRef.current) {
          return true;
        }

        commitServerPatch(noteId, payload);
        setSaving(noteId, false);
        setSaved(true);

        if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
        savedTimerRef.current = setTimeout(() => setSaved(false), 2000);

        return true;
      } catch {
        if (requestSeq === saveRequestSeqRef.current) {
          setSaving(noteId, false);
          setError(noteId, 'Falha ao salvar. Tente novamente.');
        }

        return false;
      }
    },
    [noteId, updateNote, setSaving, setError, commitServerPatch],
  );

  const flushDraft = useCallback(async () => {
    const current = useNoteEditorStore.getState().notes[noteId];
    if (!current?.isHydrated) return true;

    return savePatch({
      title: current.title,
      content: current.content,
    });
  }, [noteId, savePatch]);

  const shouldBlockNavigation = isDirty || isSaving;
  const blocker = useBlocker(shouldBlockNavigation);

  // Sincroniza snapshot inicial da nota no store
  useEffect(() => {
    if (!note) return;

    if (!draft?.isHydrated) {
      hydrateNote(noteId, note.title, note.content);
    }
  }, [
    noteId,
    note?._id,
    note?.title,
    note?.content,
    hydrateNote,
    draft?.isHydrated,
  ]);

  // Limpa timer local
  useEffect(() => {
    return () => {
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current);
      }
    };
  }, []);

  // Auto-save do título
  useEffect(() => {
    if (!isHydrated || !note) return;
    if (!titleDebounceReadyRef.current) return;
    if (debouncedTitle !== title) return;
    if (debouncedTitle === serverTitle) return;
    void savePatch({ title: debouncedTitle });
  }, [debouncedTitle, title, serverTitle, isHydrated, note, savePatch]);

  // Auto-save do conteúdo
  useEffect(() => {
    if (!isHydrated || !note) return;
    if (!contentDebounceReadyRef.current) return;
    if (debouncedContent !== content) return;
    if (debouncedContent === serverContent) return;
    void savePatch({ content: debouncedContent });
  }, [debouncedContent, content, serverContent, isHydrated, note, savePatch]);

  // Salva ao sair da tela
  useEffect(() => {
    return () => {
      void flushDraft();
    };
  }, [flushDraft]);

  // Bloqueia navegação com alterações pendentes e salva antes de liberar
  useEffect(() => {
    if (blocker.state !== 'blocked') return;
    if (isHandlingBlockedNavigationRef.current) return;

    isHandlingBlockedNavigationRef.current = true;

    const run = async () => {
      const savedSuccessfully = await flushDraft();

      if (savedSuccessfully) {
        blocker.proceed();
      } else {
        window.alert(
          'Não foi possível salvar suas alterações. Corrija a conexão e tente novamente.',
        );
        blocker.reset();
      }

      isHandlingBlockedNavigationRef.current = false;
    };

    void run();
  }, [blocker, flushDraft]);

  // Bloqueia fechar/recarregar com alterações pendentes
  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!shouldBlockNavigation) return;

      void flushDraft();

      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [shouldBlockNavigation, flushDraft]);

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
          {isSaving && (
            <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
              <Spinner className='w-3 h-3' />
              <span>Salvando...</span>
            </div>
          )}
          {!isSaving && !!saveError && (
            <div className='flex items-center gap-1.5 text-xs text-destructive'>
              <Alert02Icon className='w-3.5 h-3.5' />
              <span>{saveError}</span>
            </div>
          )}
          {!isSaving && !saveError && saved && (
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
      <div className='flex h-full min-h-0 flex-col'>
        <div className='shrink-0 px-4 py-4 sm:px-12 sm:py-6'>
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
            onChange={(e) => setDraftTitle(noteId, e.target.value)}
            placeholder='Novo resumo'
            className='w-full border-none bg-transparent text-3xl font-bold outline-none focus:outline-none sm:text-4xl'
          />
        </div>

        {/* Editor de conteúdo */}
        <div className='w-full flex-1 min-h-0'>
          <NoteInferface
            originalContent={content}
            onChange={(newContent) => setDraftContent(noteId, newContent)}
          />
        </div>

        {/* Resumos relacionados */}
        <ChildrenNotesSection noteId={noteId} />
      </div>
    </ContentLayout>
  );
};

export default NotesRoute;
