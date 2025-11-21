import { Spinner } from '@/components/ui/spinner';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Idea01Icon } from 'hugeicons-react';
import { useDailyMotivationalQuote } from '../hooks/use-daily-motivational-quote';

export function MotivationalQuoteCard() {
  const { quote, isLoading } = useDailyMotivationalQuote();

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
    <div className='flex items-center justify-center w-full p-2 flex items-center gap-2'>
      <Idea01Icon className='size-5 text-primary shrink-0' />
    </div>
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>{cardContent}</TooltipTrigger>
      <TooltipContent side='right' align='center' className='max-w-xs'>
        <p className='text-xs leading-relaxed whitespace-normal'>{quote}</p>
      </TooltipContent>
    </Tooltip>
  );
}
