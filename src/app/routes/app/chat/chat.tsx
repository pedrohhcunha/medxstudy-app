import { ContentLayout } from '@/components/layouts';
import { ChatInferface } from '@/features/chats/components/chat-interface';
import backgroundPattern from '@/assets/images/medx-background-pattern.png';

const ChatRoute = () => {
  return (
    <ContentLayout title='Chat'>
      <div className='flex flex-col h-[calc(100vh-150px)] overflow-y-scroll'>
        <img
          src={backgroundPattern}
          alt=''
          className='absolute right-0 -bottom-10 h-[90vh] pointer-events-none select-none opacity-40'
        />
        <ChatInferface />
      </div>
    </ContentLayout>
  );
};

export default ChatRoute;
