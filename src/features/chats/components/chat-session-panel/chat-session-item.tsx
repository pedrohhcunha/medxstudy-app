import logo from '@/assets/images/medx.png';
import { cn } from '@/lib/utils';
import type { ChatSession } from '@/types/api';
import { DeleteChatSession } from '../delete-chat-session';

type ChatSessionItemProps = {
  session: ChatSession;
  onClick: (session: ChatSession) => void;
  isActive?: boolean;
  onDelete?: () => void;
  index?: number;
};

export function ChatSessionItem({
  session,
  onClick,
  isActive,
  onDelete,
  index = 0,
}: ChatSessionItemProps) {
  return (
    <div
      onClick={() => onClick(session)}
      style={{
        animationDelay: `${index * 50}ms`,
      }}
      className={cn(
        'px-2 py-1.5 cursor-pointer hover:bg-muted/50 transition-colors',
        'flex items-center gap-2 group/chat h-10 shrink-0 rounded-md',
        'animate-in fade-in-0 slide-in-from-left-2 duration-300 fill-mode-both',
        isActive &&
          'bg-primary/10 hover:bg-primary/15 border border-primary/20',
      )}
    >
      <div className='shrink-0 w-7 h-7 rounded-md bg-linear-to-r from-gray-200/40 to-gray-300/40 dark:from-gray-600/40 dark:to-gray-900/40 flex items-center justify-center overflow-hidden transition-all'>
        <img
          src={logo}
          alt='MedX'
          className='w-3 h-3 object-contain chat-logo-filter opacity-40'
        />
      </div>
      <div className='flex-1 min-w-0 max-w-50'>
        <p
          className={cn(
            'text-sm truncate leading-tight',
            isActive ? 'text-primary font-medium' : 'text-muted-foreground',
          )}
        >
          {session.title}
        </p>
      </div>
      <div
        className={cn(
          'shrink-0 transition-all duration-150',
          'opacity-0 group-hover/chat:opacity-100',
        )}
      >
        <DeleteChatSession id={session._id} onDelete={onDelete} />
      </div>
    </div>
  );
}
