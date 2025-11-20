import { ContentLayout } from '@/components/layouts';
import { ChatInferface } from '@/features/chats/components/chat-interface';

const ChatRoute = () => {
  return (
    <ContentLayout title='Chat'>
      <div className='flex flex-col h-[calc(100vh-150px)] overflow-y-scroll'>
        <ChatInferface />
      </div>
    </ContentLayout>
  );
};

export default ChatRoute;
