import { PlusSignIcon } from 'hugeicons-react';
import { Button } from '@/components/ui/button';

type NewNoteButtonProps = {
  onClick: () => void;
};

export function NewNoteButton({ onClick }: NewNoteButtonProps) {
  return (
    <Button size='icon' className='shrink-0' onClick={onClick}>
      <PlusSignIcon className='w-4 h-4' />
    </Button>
  );
}
