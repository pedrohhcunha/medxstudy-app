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
    <div className='mb-3 first:mt-0'>
      <div className='px-3 py-1 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider flex items-center flex-shrink-0'>
        {dayLabel}
      </div>
      <div className='space-y-0.5'>
        {notes.map((note, index) => (
          <NoteSessionItem
            key={note._id}
            note={note}
            onClick={() => onNoteClick(note._id)}
            isActive={activeNoteId === note._id}
            onNoteClick={onNoteClick}
            activeNoteId={activeNoteId}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
