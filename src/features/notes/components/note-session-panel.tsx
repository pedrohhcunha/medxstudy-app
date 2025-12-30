import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useGetStudentNotes } from '../api/use-get-student-notes';
import { NoteSessionGroup } from './note-session-panel/note-session-group';
import { NoteSessionsLoading } from './note-session-panel/note-sessions-loading';
import { EmptyState } from './note-session-panel/empty-state';
import { NewNoteButton } from './note-session-panel/new-note-button';
import { SearchInput } from './note-session-panel/search-input';
import { useNoteSearch } from './note-session-panel/use-note-search';
import { groupNotesByDay, sortGroupKeys } from './note-session-panel/utils';
import { useCreateNote } from '../api/use-create-note';
import { toast } from '@/components/ui/sonner';

export default function NoteSessionsPanel() {
  const { data: user } = useUser();
  const navigate = useNavigate();
  const { noteId } = useParams();
  const { search, setSearch, debouncedSearch } = useNoteSearch();
  const { mutateAsync: createNote, isPending: isCreating } = useCreateNote();

  const {
    data: notes,
    isLoading,
    isError,
  } = useGetStudentNotes({
    page: 1,
    filters: debouncedSearch,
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
        title: 'Nova anotação',
        content: '',
      });

      navigate(paths.student.notes.getHref(user.studentId._id, note._id));
    } catch (err: any) {
      console.error('Falha ao criar anotação', err?.message);
      toast.error('Erro ao criar anotação');
    }
  };

  return (
    <div className='flex flex-col h-full border-r border-border/40 p-4 gap-4 w-67.5 shrink-0'>
      <div className='flex gap-2'>
        <SearchInput value={search} onChange={setSearch} />
        <NewNoteButton onClick={handleNewNote} disabled={isCreating} />
      </div>

      <div className='flex-1 overflow-y-auto'>
        {isLoading && <NoteSessionsLoading />}

        {isError && <EmptyState message='Erro ao carregar' variant='error' />}

        {!notes?.data?.length && !isLoading && (
          <EmptyState message='Nenhuma anotação criada' />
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
