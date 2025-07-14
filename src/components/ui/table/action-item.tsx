import { Button } from '@/components/ui/button';

type ActionItemProps = {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
};

export const ActionItem = ({
  children,
  onClick,
  disabled,
}: ActionItemProps) => {
  return (
    <Button
      size='sm'
      variant='ghost'
      className='flex flex-row items-center w-full p-1'
      asChild
      onClick={onClick ?? (() => {})}
      disabled={disabled}
    >
      <div className='flex flex-row items-center justify-start gap-2 w-full'>
        {children}
      </div>
    </Button>
  );
};
