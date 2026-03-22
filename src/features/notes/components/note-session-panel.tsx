import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useGetRootNotes } from '../api/use-get-root-notes';
import { NoteSessionGroup } from './note-session-panel/note-session-group';
import { NoteSessionsLoading } from './note-session-panel/note-sessions-loading';
import { EmptyState } from './note-session-panel/empty-state';
import { SearchInput } from './note-session-panel/search-input';
import { useNoteSearch } from './note-session-panel/use-note-search';
import { groupNotesByDay, sortGroupKeys } from './note-session-panel/utils';
import { useCreateNote } from '../api/use-create-note';
import { toast } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { ScreenTitleChip } from '@/components/layouts/screen-title-chip';
import { Cancel01Icon, NotebookIcon, PlusSignIcon } from 'hugeicons-react';
import { useSessionsPanelStore } from '@/features/chats/stores/sessions-panel-store';

export default function NoteSessionsPanel() {
  const { data: user } = useUser();
  const navigate = useNavigate();
  const { noteId } = useParams();
  const { search, setSearch, debouncedSearch } = useNoteSearch();
  const { mutateAsync: createNote, isPending: isCreating } = useCreateNote();
  const closePanel = useSessionsPanelStore((s) => s.close);

  const {
    data: notes,
    isLoading,
    isError,
  } = useGetRootNotes({
    page: 1,
    search: debouncedSearch,
  });

  const groupedNotes = useMemo(() => {
    if (!notes?.data) return {};
    return groupNotesByDay(notes.data);
  }, [notes?.data]);

  const sortedGroupKeys = useMemo(() => {
    return sortGroupKeys(Object.keys(groupedNotes));
  }, [groupedNotes]);

  const handleNoteClick = (selectedNoteId: string) => {
    if (user?.studentId?._id) {
      navigate(paths.student.notes.getHref(user.studentId._id, selectedNoteId));
    }
  };

  const handleNewNote = async () => {
    if (!user?.studentId?._id) return;

    try {
      const note = await createNote({
        title: 'Novo resumo',
        content: '',
      });

      navigate(paths.student.notes.getHref(user.studentId._id, note._id));
    } catch (err: any) {
      console.error('Falha ao criar resumo', err?.message);
      toast.error('Erro ao criar resumo');
    }
  };

  return (
    <div className='flex flex-col h-full w-67.5 shrink-0'>
      <div className='flex items-center justify-between px-4 pt-4 pb-2'>
        <ScreenTitleChip
          label='Resumos'
          icon={NotebookIcon}
          iconClassName='bg-sky-500/10 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400'
        />

        <div className='flex items-center gap-0.5'>
          <Button
            variant='ghost'
            size='icon'
            onClick={handleNewNote}
            disabled={isCreating}
            className='h-7 w-7 text-muted-foreground hover:text-foreground'
            title='Novo resumo'
          >
            <PlusSignIcon className='h-4 w-4' />
          </Button>
          <Button
            variant='ghost'
            size='icon'
            onClick={closePanel}
            className='h-7 w-7 text-muted-foreground hover:text-foreground'
            title='Fechar painel'
          >
            <Cancel01Icon className='h-3.5 w-3.5' />
          </Button>
        </div>
      </div>

      <div className='px-4 pb-3 pt-1'>
        <SearchInput value={search} onChange={setSearch} />
      </div>

      <div className='flex-1 overflow-y-auto px-2 pb-4'>
        {isLoading && <NoteSessionsLoading />}

        {isError && (
          <EmptyState
            message='Erro ao carregar'
            description='Tente recarregar a página'
            variant='error'
          />
        )}

        {!sortedGroupKeys.length && !isLoading && !isError && (
          <EmptyState
            message='Nenhum resumo'
            description='Crie seu primeiro resumo com o botão +'
          />
        )}

        {sortedGroupKeys.map((dayKey) => (
          <NoteSessionGroup
            key={dayKey}
            dayKey={dayKey}
            notes={groupedNotes[dayKey]}
            onNoteClick={handleNoteClick}
            activeNoteId={noteId}
          />
        ))}
      </div>
    </div>
  );
}
