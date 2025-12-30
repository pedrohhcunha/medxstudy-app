import { PlusSignIcon } from 'hugeicons-react';
import { Button } from '@/components/ui/button';

type NewNoteButtonProps = {
  onClick: () => void;
  disabled?: boolean;
};

export function NewNoteButton({ onClick, disabled }: NewNoteButtonProps) {
  return (
    <Button
      size='icon'
      className='shrink-0'
      onClick={onClick}
      disabled={disabled}
      title='Nova anotação'
    >
      <PlusSignIcon className='w-4 h-4' />
    </Button>
  );
}
