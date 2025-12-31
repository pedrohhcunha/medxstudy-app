import { ViewIcon, MoreVerticalIcon } from 'hugeicons-react';
import { Link } from 'react-router';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { paths } from '@/config/paths';
import type { Faq } from '../api/get-faqs';

import { DeleteFaq } from './delete-faq';
import { UpdateFaq } from './update-faq';

interface FaqActionsProps {
  faq: Faq;
}

export const FaqActions = ({ faq }: FaqActionsProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon-sm'>
          <MoreVerticalIcon className='size-4' />
          <span className='sr-only'>Abrir menu de ações</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-48'>
        <DropdownMenuItem asChild>
          <Link
            to={paths.app.faq.getHref(faq._id)}
            className='flex items-center cursor-pointer'
          >
            <ViewIcon className='size-4 mr-2' />
            Visualizar
          </Link>
        </DropdownMenuItem>

        <UpdateFaq faqId={faq._id} faq={faq} />

        <DropdownMenuSeparator />

        <DeleteFaq id={faq._id} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
