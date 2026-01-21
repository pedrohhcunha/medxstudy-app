import { useGetChildrenNotes } from '../api/use-get-children-notes';
import { Spinner } from '@/components/ui/spinner';
import { useNavigate } from 'react-router';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';
import { LinkSquare02Icon } from 'hugeicons-react';
import { cn } from '@/lib/utils';

type ChildrenNotesSectionProps = {
  noteId: string;
};

export const ChildrenNotesSection = ({ noteId }: ChildrenNotesSectionProps) => {
  const { data: children, isLoading } = useGetChildrenNotes(noteId);
  const { data: user } = useUser();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className='flex items-center gap-2 text-sm text-muted-foreground'>
        <Spinner className='w-3 h-3' />
        <span>Carregando anotações...</span>
      </div>
    );
  }

  if (!children || children.length === 0) {
    return null;
  }

  const handleNoteClick = (childNoteId: string) => {
    if (user?.studentId?._id) {
      navigate(paths.student.notes.getHref(user.studentId._id, childNoteId));
    }
  };

  return (
    <div className='px-12 py-3 border-t border-border/40'>
      <div className='flex items-center gap-2 mb-3'>
        <LinkSquare02Icon className='w-3 h-3 text-muted-foreground' />
        <h3 className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
          Anotações relacionadas ({children.length})
        </h3>
      </div>

      <div className='flex gap-3 overflow-x-auto pb-3'>
        {children.map((child) => (
          <button
            key={child._id}
            onClick={() => handleNoteClick(child._id)}
            className={cn(
              'group flex items-start gap-2 p-2 rounded-lg border border-border/40',
              'hover:border-primary/50 hover:bg-accent/50',
              'transition-all duration-200',
              'text-left w-64 shrink-0',
            )}
          >
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-medium truncate group-hover:text-primary transition-colors'>
                {child.title || 'Sem título'}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
