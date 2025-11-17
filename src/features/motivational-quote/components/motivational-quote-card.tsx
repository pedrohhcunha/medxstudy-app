import { useSidebar } from '@/components/ui/sidebar';
import { Spinner } from '@/components/ui/spinner';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { Idea01Icon } from 'hugeicons-react';
import { useDailyMotivationalQuote } from '../hooks/use-daily-motivational-quote';

export function MotivationalQuoteCard() {
  const { quote, isLoading } = useDailyMotivationalQuote();
  const { state, isMobile } = useSidebar();
  const isCollapsed = state === 'collapsed' && !isMobile;

  if (isLoading && !quote) {
    return (
      <div className='w-full p-2 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:items-center'>
        <div className='group-data-[collapsible=icon]:hidden w-full flex justify-center'>
          <Spinner size='sm' />
        </div>
        <div className='hidden group-data-[collapsible=icon]:block'>
          <Spinner size='sm' />
        </div>
      </div>
    );
  }

  if (!quote) {
    return null;
  }

  const cardContent = (
    <div
      className={cn(
        'relative flex flex-col items-start gap-2 w-full p-3 px-4 rounded-md transition-all duration-75',
        // Background when expanded - only apply when not collapsed
        !isCollapsed &&
          'bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5',
        !isCollapsed && 'border border-primary/20',
        !isCollapsed &&
          'hover:from-primary/10 hover:via-primary/15 hover:to-primary/10',
        // Remove all background and border when collapsed
        isCollapsed && 'bg-transparent border-0',
        'group-data-[collapsible=icon]:p-2',
        'group-data-[collapsible=icon]:justify-center',
        'group-data-[collapsible=icon]:items-center',
        'group-data-[collapsible=icon]:w-auto',
        'group-data-[collapsible=icon]:aspect-square',
        'group-data-[collapsible=icon]:min-w-[2.5rem]',
        'group-data-[collapsible=icon]:min-h-[2.5rem]',
        isCollapsed && 'cursor-pointer'
      )}
    >
      <Idea01Icon
        className={cn(
          'size-4 text-primary shrink-0',
          'group-data-[collapsible=icon]:size-5',
          'group-data-[collapsible=icon]:mt-0',
          'group-data-[collapsible=icon]:text-muted-foreground',
          'group-data-[collapsible=icon]:hover:text-white'
        )}
      />
      <div className='group-data-[collapsible=icon]:hidden flex-1 min-w-0 w-full'>
        <p className='text-xs text-sidebar-foreground/90 leading-relaxed whitespace-normal break-words'>
          {quote}
        </p>
      </div>
    </div>
  );

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{cardContent}</TooltipTrigger>
        <TooltipContent side='right' align='center' className='max-w-xs'>
          <p className='text-xs leading-relaxed whitespace-normal'>{quote}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return cardContent;
}
