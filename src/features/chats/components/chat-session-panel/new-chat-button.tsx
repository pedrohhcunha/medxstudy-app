import { Button } from '@/components/ui/button';
import { PlusSignIcon } from 'hugeicons-react';

type NewChatButtonProps = {
  onClick: () => void;
};

export function NewChatButton({ onClick }: NewChatButtonProps) {
  return (
    <Button size='icon' onClick={onClick} title='Novo chat'>
      <PlusSignIcon className='h-4 w-4' />
    </Button>
  );
}
