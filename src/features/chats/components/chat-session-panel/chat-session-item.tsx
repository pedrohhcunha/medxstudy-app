import { cn } from '@/lib/utils';
import type { ChatSession } from '@/types/api';
import { ChatMode } from '@/types/api';
import {
  BrainIcon,
  BubbleChatIcon,
  TestTube01Icon,
  TextCheckIcon,
} from 'hugeicons-react';
import { DeleteChatSession } from '../delete-chat-session';

type ChatSessionItemProps = {
  session: ChatSession;
  onClick: () => void;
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
      onClick={onClick}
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
        {getChatModeIcon(session.mode)}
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

function getChatModeIcon(mode: ChatMode) {
  switch (mode) {
    case ChatMode.THINK:
      return <BrainIcon className='size-3.5 text-blue-400 opacity-60' />;
    case ChatMode.TEST:
      return <TextCheckIcon className='size-3.5 text-green-400 opacity-60' />;
    case ChatMode.SIM:
      return <TestTube01Icon className='size-3.5 text-purple-400 opacity-60' />;
    case ChatMode.DEFAULT:
    default:
      return <BubbleChatIcon className='size-3.5 opacity-60' />;
  }
}
