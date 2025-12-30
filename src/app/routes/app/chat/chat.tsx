import { ContentLayout } from '@/components/layouts';
import { ChatInferface } from '@/features/chats/components/chat-interface';
import backgroundPattern from '@/assets/images/medx-background-pattern.png';
import { useParams } from 'react-router';

const ChatRoute = () => {
  const { sessionId } = useParams<{ sessionId?: string }>();

  return (
    <ContentLayout title='Chat'>
      <div className='relative flex flex-col h-[calc(100vh-50px)]'>
        <img
          src={backgroundPattern}
          alt=''
          className='absolute right-0 -bottom-10 h-[90vh] pointer-events-none select-none opacity-40 z-0'
        />
        <div className='relative z-10 h-full'>
          <ChatInferface currentSessionId={sessionId} />
        </div>
      </div>
    </ContentLayout>
  );
};

export default ChatRoute;
