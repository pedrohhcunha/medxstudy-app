import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { ChatMode } from '@/types/api';
import {
  ArrowDown01Icon,
  BrainIcon,
  BubbleChatIcon,
  TestTube01Icon,
  TextCheckIcon,
} from 'hugeicons-react';

const CHAT_MODES = Object.values(ChatMode);

type ChatModeBadgeProps = {
  mode?: ChatMode;
  setMode: (mode: ChatMode) => void;
};

export const ChatModeBadge = ({ mode, setMode }: ChatModeBadgeProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Badge
          variant='outline'
          className='cursor-pointer gap-1 px-2.5 py-1 hover:bg-muted/50 transition-colors rounded-lg'
        >
          <span className='text-sm text-foreground/80 font-medium'>
            {ChatModeBadgeContent(mode)}
          </span>
          <ArrowDown01Icon className='size-3.5 text-muted-foreground' />
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='start' className='min-w-[10rem]'>
        <DropdownMenuLabel className='text-muted-foreground text-xs font-normal'>
          Modos de chat
        </DropdownMenuLabel>
        {CHAT_MODES.map((chatMode) => (
          <DropdownMenuItem onClick={() => setMode(chatMode)} key={chatMode}>
            {ChatModeBadgeContent(chatMode)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const ChatModeBadgeContent = (mode?: ChatMode) => {
  const colors = {
    [ChatMode.THINK]: 'text-purple-400',
    [ChatMode.TEST]: 'text-amber-400',
    [ChatMode.SIM]: 'text-green-400',
    [ChatMode.DEFAULT]: 'text-foreground',
  };
  const color = (mode && colors[mode]) || 'text-foreground';

  const icons = {
    [ChatMode.THINK]: <BrainIcon className='size-3.5 text-purple-400' />,
    [ChatMode.TEST]: <TextCheckIcon className='size-3.5 text-amber-400' />,
    [ChatMode.SIM]: <TestTube01Icon className='size-3.5 text-green-400' />,
    [ChatMode.DEFAULT]: <BubbleChatIcon className='size-3.5 text-foreground' />,
  };
  const icon = (mode && icons[mode]) || (
    <BubbleChatIcon className='size-3.5 text-foreground' />
  );

  return (
    <div className='flex items-center gap-1'>
      <span
        className={cn('flex items-center gap-1', color, 'text-sm font-medium')}
      >
        {icon}
        {chatModeLabel(mode)}
      </span>
    </div>
  );
};

const chatModeLabel = (mode?: ChatMode) => {
  const modes = {
    [ChatMode.THINK]: 'Think',
    [ChatMode.TEST]: 'Test',
    [ChatMode.SIM]: 'Sim',
    [ChatMode.DEFAULT]: 'Flow',
  };

  return (mode && modes[mode]) || 'Flow';
};
