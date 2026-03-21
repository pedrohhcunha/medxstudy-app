import { compareDesc } from 'date-fns';
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  PlusSignIcon,
} from 'hugeicons-react';
import { cn } from '@/lib/utils';
import type { Note } from '@/types/api';
import { useState } from 'react';
import { useGetChildrenNotes } from '../../api/use-get-children-notes';
import { Spinner } from '@/components/ui/spinner';
import { useCreateNote } from '../../api/use-create-note';
import { toast } from '@/components/ui/sonner';
import { useNavigate } from 'react-router';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { DeleteNote } from '../delete-note';

type NoteSessionItemProps = {
  note: Note;
  onClick: () => void;
  isActive?: boolean;
  depth?: number;
  onNoteClick?: (noteId: string) => void;
  activeNoteId?: string;
  onDelete?: () => void;
  index?: number;
};

export function NoteSessionItem({
  note,
  onClick,
  isActive,
  depth = 0,
  onNoteClick,
  activeNoteId,
  onDelete,
  index = 0,
}: NoteSessionItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = note.children && note.children.length > 0;
  const navigate = useNavigate();
  const { data: user } = useUser();

  const { data: children, isLoading } = useGetChildrenNotes(
    isExpanded ? note._id : null,
  );

  const { mutateAsync: createNote, isPending: isCreating } = useCreateNote();

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  const handleCreateChild = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!user?.studentId?._id) {
      toast.error('Usuário não encontrado');
      return;
    }

    try {
      const childNote = await createNote({
        title: 'Nova anotação',
        content: '',
        parentId: note._id,
      });

      toast.success('Nova anotação criada com sucesso');
      setIsExpanded(true);
      navigate(paths.student.notes.getHref(user.studentId._id, childNote._id));
    } catch (error) {
      console.error('Erro ao criar anotação:', error);
      toast.error('Erro ao criar anotação');
    }
  };

  return (
    <div>
      <div
        onClick={onClick}
        style={{
          paddingLeft: `${12 + depth * 16}px`,
          animationDelay: `${index * 50}ms`,
        }}
        className={cn(
          'relative pr-3 py-2 cursor-pointer transition-colors',
          'flex items-center gap-1 group/note shrink-0 rounded-lg',
          'animate-in fade-in-0 slide-in-from-left-2 duration-300 fill-mode-both',
          isActive ? 'bg-primary/8 hover:bg-primary/12' : 'hover:bg-muted/50',
        )}
      >
        {isActive && (
          <div className='absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary' />
        )}
        <button
          onClick={handleToggle}
          className={cn(
            'cursor-pointer shrink-0 w-6 h-6 flex items-center justify-center rounded-md transition-all',
            'group/arrow hover:bg-primary/20',
            !hasChildren && 'invisible',
          )}
          aria-label={isExpanded ? 'Recolher' : 'Expandir'}
          disabled={!hasChildren}
        >
          {hasChildren &&
            (isExpanded ? (
              <ArrowDown01Icon className='size-5 text-muted-foreground group-hover/arrow:text-primary transition-colors' />
            ) : (
              <ArrowRight01Icon className='size-5 text-muted-foreground group-hover/arrow:text-primary transition-colors' />
            ))}
        </button>

        <div className='flex-1 min-w-0'>
          <p
            className={cn(
              'text-[13px] truncate leading-snug',
              isActive ? 'text-primary font-medium' : 'text-foreground/70',
            )}
          >
            {note.title}
          </p>
        </div>

        <div
          className={cn(
            'shrink-0 flex items-center gap-1',
            'transition-all duration-150',
            'opacity-0 group-hover/note:opacity-100',
          )}
        >
          <button
            onClick={handleCreateChild}
            disabled={isCreating}
            className={cn(
              'w-7 h-7 flex items-center justify-center rounded',
              'hover:bg-primary/20 text-muted-foreground hover:text-primary',
            )}
            aria-label='Adicionar anotação'
            title='Adicionar anotação'
          >
            {isCreating ? (
              <Spinner size='sm' />
            ) : (
              <PlusSignIcon className='w-3.5 h-3.5' />
            )}
          </button>

          <DeleteNote id={note._id} onDelete={onDelete} />
        </div>

        {isLoading && <Spinner size='sm' className='shrink-0' />}
      </div>

      {isExpanded && children && children.length > 0 && (
        <div className='space-y-0'>
          {[...children]
            .sort((a, b) =>
              compareDesc(new Date(a.createdAt), new Date(b.createdAt)),
            )
            .map((child) => (
              <NoteSessionItem
                key={child._id}
                note={child}
                onClick={() => onNoteClick && onNoteClick(child._id)}
                isActive={activeNoteId === child._id}
                depth={depth + 1}
                onNoteClick={onNoteClick}
                activeNoteId={activeNoteId}
                onDelete={onDelete}
                index={0}
              />
            ))}
        </div>
      )}
    </div>
  );
}
