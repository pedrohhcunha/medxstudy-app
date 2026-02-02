import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  ArrowReloadVerticalIcon,
  ArrowRight02Icon,
  ExpandParagraphIcon,
  MenuCollapseIcon,
  SquareArrowShrink02Icon,
} from 'hugeicons-react';

const REWRITE_OPTIONS = [
  {
    label: 'Mais detalhes',
    value: 'Responda com mais detalhes e explicações.',
    icon: <ExpandParagraphIcon />,
  },
  {
    label: 'Mais conciso',
    value: 'Responda de forma mais concisa e direta.',
    icon: <MenuCollapseIcon />,
  },
  {
    label: 'Resumir',
    value: 'Responda de forma mais resumida.',
    icon: <SquareArrowShrink02Icon />,
  },
] as const;

export const ReloadAiResponse = ({
  id,
  reloadMessage,
}: {
  id: string;
  reloadMessage: (id: string, details: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [customInstruction, setCustomInstruction] = useState('');

  const handleOptionSelect = (value: string) => {
    reloadMessage(id, value);
    setOpen(false);
  };

  const handleCustomSubmit = () => {
    const trimmed = customInstruction.trim();
    if (trimmed) {
      reloadMessage(id, trimmed);
      setCustomInstruction('');
      setOpen(false);
    }
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          className='h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors rounded-lg'
          title='Reescrever mensagem'
        >
          <ArrowReloadVerticalIcon className='h-3.5 w-3.5' />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-64'>
        {REWRITE_OPTIONS.map(({ label, value, icon }) => (
          <DropdownMenuItem
            key={value}
            onClick={() => handleOptionSelect(value)}
          >
            <span className='size-4'>{icon}</span>
            {label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <div className='px-2 py-2 space-y-2 flex flex-row'>
          <div className='flex flex-col items-start justify-center w-[80%]'>
            <Input
              placeholder='Digite sua instrução...'
              value={customInstruction}
              onChange={(e) => setCustomInstruction(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleCustomSubmit();
                }
              }}
              className='h-8 text-sm'
            />
          </div>
          <Button
            size='icon-sm'
            className='rounded-full ml-2'
            variant='outline'
            onClick={handleCustomSubmit}
            disabled={!customInstruction.trim()}
          >
            <ArrowRight02Icon />
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
