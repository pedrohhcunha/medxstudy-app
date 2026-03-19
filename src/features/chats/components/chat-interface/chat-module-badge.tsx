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
import { ArrowDown01Icon } from 'hugeicons-react';
import { CHAT_MODES, getChatModeMeta } from '@/features/chats/chat-mode-config';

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
  const meta = getChatModeMeta(mode);
  const Icon = meta.icon;

  return (
    <div className='flex items-center gap-1'>
      <span
        className={cn(
          'flex items-center gap-1',
          meta.colorClassName,
          'text-sm font-medium',
        )}
      >
        <Icon className={cn('size-3.5', meta.colorClassName)} />
        {meta.label}
      </span>
    </div>
  );
};
