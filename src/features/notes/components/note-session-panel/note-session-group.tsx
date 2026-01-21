import type { Note } from '@/types/api';
import { parseISO } from 'date-fns';
import { NoteSessionItem } from './note-session-item';
import { formatDayLabel } from '@/features/chats/components/chat-session-panel/utils';

type NoteSessionGroupProps = {
  dayKey: string;
  notes: Note[];
  onNoteClick: (noteId: string) => void;
  activeNoteId?: string;
};

export function NoteSessionGroup({
  dayKey,
  notes,
  onNoteClick,
  activeNoteId,
}: NoteSessionGroupProps) {
  const date = parseISO(dayKey);
  const dayLabel = formatDayLabel(date);

  return (
    <div className='mb-2 first:mt-0'>
      <div className='px-2 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide h-6 flex items-center shrink-0'>
        {dayLabel}
      </div>
      <div className='space-y-0'>
        {notes.map((note) => (
          <NoteSessionItem
            key={note._id}
            note={note}
            onClick={() => onNoteClick(note._id)}
            isActive={activeNoteId === note._id}
            onNoteClick={onNoteClick}
            activeNoteId={activeNoteId}
          />
        ))}
      </div>
    </div>
  );
}
