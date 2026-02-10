import { ViewIcon, MoreVerticalIcon } from 'hugeicons-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Document } from '@/types/api';

import { DeleteDocument } from './delete-document';
import { DocumentViewDialog } from './document-view-dialog';

interface DocumentActionsProps {
  document: Document;
}

export const DocumentActions = ({ document }: DocumentActionsProps) => {
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' size='icon-sm'>
            <MoreVerticalIcon className='size-4' />
            <span className='sr-only'>Abrir menu de ações</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-48'>
          <DropdownMenuItem onClick={() => setViewDialogOpen(true)}>
            <ViewIcon className='size-4 mr-2' />
            Visualizar
          </DropdownMenuItem>

          <DropdownMenuSeparator />
          <DeleteDocument id={document._id} fileName={document.fileName} />
        </DropdownMenuContent>
      </DropdownMenu>

      <DocumentViewDialog
        document={document}
        open={viewDialogOpen}
        onOpenChange={setViewDialogOpen}
      />
    </>
  );
};
