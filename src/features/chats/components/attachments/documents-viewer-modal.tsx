import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { NoteIcon } from 'hugeicons-react';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Spinner } from '@/components/ui/spinner';
import type { Document } from '@/types/api';
import { useGetDocument } from '@/features/documents/hooks/use-get-document';

type DocumentsViewerModalProps = Document;

export const DocumentsViewerModal = NiceModal.create(
  (document: DocumentsViewerModalProps) => {
    const { data: fetchedDocument } = useGetDocument({ id: document._id });
    const { visible, remove } = useModal();

    const title = document.fileName || 'Documento';

    return (
      <Dialog open={visible} onOpenChange={remove}>
        <DialogContent className='max-w-2xl max-h-[85vh] flex flex-col'>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2'>
              <NoteIcon className='h-5 w-5 shrink-0' />
              {title}
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className='flex-1 pr-4 -mr-4 min-h-[200px]'>
            <div className='rounded-lg bg-muted/50 p-4 text-sm'>
              {fetchedDocument?.metadata?.temporaryContent ? (
                <>{fetchedDocument?.metadata?.temporaryContent}</>
              ) : (
                <Spinner />
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    );
  },
);
