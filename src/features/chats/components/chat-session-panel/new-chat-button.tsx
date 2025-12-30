import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

type NewChatButtonProps = {
  onClick: () => void;
};

export function NewChatButton({ onClick }: NewChatButtonProps) {
  return (
    <Button size='icon' onClick={onClick} title='Novo chat'>
      <Plus className='h-4 w-4' />
    </Button>
  );
}
