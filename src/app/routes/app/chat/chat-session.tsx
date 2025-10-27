import { Link, useParams } from 'react-router';

import { ContentLayout } from '@/components/layouts';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { paths } from '@/config/paths';
import { ChatInferface } from '@/features/chats/components/chat-inferface';

const ChatRoute = () => {
  const { chatSession } = useParams();

  return (
    <>
      <ContentLayout title='Chat'>
        <Button variant='outline' size='sm' className='mb-6' asChild>
          <Link
            to={paths.app.chats.getHref()}
            className='flex items-center gap-2'
          >
            <ChevronLeft className='h-4 w-4' />
            Voltar para listagem de chats
          </Link>
        </Button>
        <ChatInferface currentSessionId={chatSession} />
      </ContentLayout>
    </>
  );
};

export default ChatRoute;
