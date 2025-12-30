import { MoreHorizontalIcon, ViewIcon } from 'hugeicons-react';
import { Link } from 'react-router';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { paths } from '@/config/paths';
import { ActionItem } from '@/components/ui/table/action-item';
import type { Faq } from '../api/get-faqs';

import { DeleteFaq } from './delete-faq';
import { UpdateFaq } from './update-faq';

interface FaqActionsProps {
  faq: Faq;
}

export const FaqActions = ({ faq }: FaqActionsProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='ghost' size='icon'>
          <MoreHorizontalIcon className='h-4 w-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-48 p-1' align='end'>
        <ActionItem>
          <Link
            to={paths.app.faq.getHref(faq._id)}
            className='flex flex-row items-center justify-start gap-2 w-full'
          >
            <ViewIcon className='h-4 w-4' />
            Visualizar
          </Link>
        </ActionItem>

        <UpdateFaq faqId={faq._id} faq={faq} />
        <DeleteFaq id={faq._id} />
      </PopoverContent>
    </Popover>
  );
};
