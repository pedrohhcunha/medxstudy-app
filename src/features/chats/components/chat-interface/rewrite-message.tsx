import { Button } from '@/components/ui/button';
import { RefreshIcon } from 'hugeicons-react';
import { useChatStore } from '../../stores/chat-store';

type RewriteMessageProps = {
  regenerateMessage: (regenerateSessionId: string) => void;
};

export const RewriteMessage = ({ regenerateMessage }: RewriteMessageProps) => {
  const { sessionId } = useChatStore();

  return (
    <div className='flex justify-start'>
      <Button
        variant='outline'
        size='sm'
        onClick={() => regenerateMessage(sessionId!)}
      >
        <RefreshIcon className='w-4 h-4' />
        Reescrever mensagem
      </Button>
    </div>
  );
};
