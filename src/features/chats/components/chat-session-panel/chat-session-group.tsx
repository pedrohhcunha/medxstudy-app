import type { ChatSession } from '@/types/api';
import { parseISO } from 'date-fns';
import { ChatSessionItem } from './chat-session-item';
import { formatDayLabel } from './utils';

type ChatSessionGroupProps = {
  dayKey: string;
  sessions: ChatSession[];
  onSessionClick: (session: ChatSession) => void;
  activeSessionId?: string;
  streamingSessionIds?: Set<string>;
};

export function ChatSessionGroup({
  dayKey,
  sessions,
  onSessionClick,
  activeSessionId,
  streamingSessionIds,
}: ChatSessionGroupProps) {
  const date = parseISO(dayKey);
  const dayLabel = formatDayLabel(date);

  return (
    <div className='mb-3 first:mt-0'>
      <div className='px-3 py-1 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider flex items-center shrink-0'>
        {dayLabel}
      </div>
      <div className='space-y-0.5'>
        {sessions.map((session, index) => (
          <ChatSessionItem
            key={session._id}
            session={session}
            onClick={onSessionClick}
            isActive={activeSessionId === session._id}
            isStreaming={streamingSessionIds?.has(session._id)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
