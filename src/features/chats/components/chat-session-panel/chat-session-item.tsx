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
        'relative px-3 py-2 cursor-pointer transition-colors',
        'flex items-center gap-2.5 group/chat shrink-0 rounded-lg',
        'animate-in fade-in-0 slide-in-from-left-2 duration-300 fill-mode-both',
        isActive ? 'bg-primary/8 hover:bg-primary/12' : 'hover:bg-muted/50',
      )}
    >
      {isActive && (
        <div className='absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary' />
      )}
      <div className='flex-1 min-w-0'>
        <p
          className={cn(
            'text-[13px] truncate leading-snug',
            isActive ? 'text-primary font-medium' : 'text-foreground/70',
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
        <DeleteChatSession
          id={session._id}
          mode={session.mode}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
