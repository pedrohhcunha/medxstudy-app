import { useParams } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { ChatInferface } from '@/features/chats/components/chat-interface';

const ChatRoute = () => {
  const { chatSession } = useParams();

  return (
    <ContentLayout title='Chat'>
      <div className='flex flex-col h-[calc(100vh-150px)] overflow-y-scroll'>
        <ChatInferface currentSessionId={chatSession} />
      </div>
    </ContentLayout>
  );
};

export default ChatRoute;
