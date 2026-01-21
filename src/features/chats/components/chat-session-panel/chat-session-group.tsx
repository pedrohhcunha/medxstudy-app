import type { ChatSession } from '@/types/api';
import { parseISO } from 'date-fns';
import { ChatSessionItem } from './chat-session-item';
import { formatDayLabel } from './utils';

type ChatSessionGroupProps = {
  dayKey: string;
  sessions: ChatSession[];
  onSessionClick: (sessionId: string) => void;
  activeSessionId?: string;
};

export function ChatSessionGroup({
  dayKey,
  sessions,
  onSessionClick,
  activeSessionId,
}: ChatSessionGroupProps) {
  const date = parseISO(dayKey);
  const dayLabel = formatDayLabel(date);

  return (
    <div className='mb-2 first:mt-0'>
      <div className='px-2 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide h-6 flex items-center flex-shrink-0'>
        {dayLabel}
      </div>
      <div className='space-y-0'>
        {sessions.map((session, index) => (
          <ChatSessionItem
            key={session._id}
            session={session}
            onClick={() => onSessionClick(session._id)}
            isActive={activeSessionId === session._id}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
