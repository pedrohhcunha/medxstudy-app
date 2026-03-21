import backgroundPattern from '@/assets/images/medx-background-pattern.png';
import { ContentLayout } from '@/components/layouts';
import { ChatInferface } from '@/features/chats/components/chat-interface';
import type { ChatMode } from '@/types/api';
import { getChatModeLabel } from '@/features/chats/chat-mode-config';
import { useParams, useSearchParams } from 'react-router';

const ChatRoute = () => {
  const { sessionId, mode } = useParams<{
    sessionId?: string;
    mode?: ChatMode;
  }>();
  const [searchParams] = useSearchParams();
  const initialNoteId = searchParams.get('noteId') ?? undefined;

  return (
    <ContentLayout title={getChatModeLabel(mode)}>
      <div className='relative flex flex-col flex-1 min-h-0 overflow-hidden'>
        <img
          src={backgroundPattern}
          alt=''
          className='absolute right-0 bottom-0 h-[78vh] pointer-events-none select-none opacity-[0.14] z-0'
        />
        <div className='relative z-10 flex flex-col flex-1 min-h-0'>
          <ChatInferface
            currentSessionId={sessionId}
            chatMode={mode}
            initialNoteId={initialNoteId}
          />
        </div>
      </div>
    </ContentLayout>
  );
};

export default ChatRoute;
