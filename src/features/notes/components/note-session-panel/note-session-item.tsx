import {
  File02Icon,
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
};

export function NoteSessionItem({
  note,
  onClick,
  isActive,
  depth = 0,
  onNoteClick,
  activeNoteId,
  onDelete,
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

  //Indentação progressiva (mais a direita da nota pai)
  const paddingLeft = depth * 16 + 8;

  return (
    <div>
      <div
        onClick={onClick}
        className={cn(
          'py-1.5 pr-2 cursor-pointer hover:bg-muted/50 transition-colors',
          'flex items-center gap-2 group/note h-10 shrink-0 rounded-md',
          isActive &&
            'bg-primary/10 hover:bg-primary/15 border border-primary/20',
        )}
        style={{ paddingLeft: `${paddingLeft}px` }}
      >
        <button
          onClick={handleToggle}
          className={cn(
            'shrink-0 w-4 h-4 flex items-center justify-center rounded transition-all',
            'group/arrow hover:bg-primary/20',
            !hasChildren && 'invisible',
          )}
          aria-label={isExpanded ? 'Recolher' : 'Expandir'}
          disabled={!hasChildren}
        >
          {hasChildren &&
            (isExpanded ? (
              <ArrowDown01Icon className='w-3 h-3 text-muted-foreground group-hover/arrow:text-primary transition-colors' />
            ) : (
              <ArrowRight01Icon className='w-3 h-3 text-muted-foreground group-hover/arrow:text-primary transition-colors' />
            ))}
        </button>

        <div className='shrink-0 w-7 h-7 rounded-md bg-gradient-to-r from-gray-200/40 to-gray-300/40 dark:from-gray-600/40 dark:to-gray-900/40 flex items-center justify-center overflow-hidden transition-all'>
          <File02Icon className='w-4 h-4 text-muted-foreground' />
        </div>

        <div className='flex-1 min-w-0'>
          <p
            className={cn(
              'text-sm truncate leading-tight',
              isActive ? 'text-primary font-medium' : 'text-muted-foreground',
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
          {children.map((child) => (
            <NoteSessionItem
              key={child._id}
              note={child}
              onClick={() => onNoteClick && onNoteClick(child._id)}
              isActive={activeNoteId === child._id}
              depth={depth + 1}
              onNoteClick={onNoteClick}
              activeNoteId={activeNoteId}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
