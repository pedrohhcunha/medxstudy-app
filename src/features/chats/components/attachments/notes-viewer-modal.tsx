import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { NoteIcon } from 'hugeicons-react';
import { MarkdownRenderer } from '../chat-interface/markdown-renderer';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { Spinner } from '@/components/ui/spinner';
import type { Note } from '@/types/api';

type NotesViewerModalProps = Note;

export const NotesViewerModal = NiceModal.create(
  (note: NotesViewerModalProps) => {
    const { data: fetchedNote } = useGetNote(note._id);
    const { visible, remove } = useModal();

    const title = note.title || 'Anotação';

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
              {fetchedNote?.content ? (
                <div className='prose prose-sm dark:prose-invert max-w-none'>
                  <MarkdownRenderer
                    content={fetchedNote?.content}
                    className='text-sm'
                  />
                </div>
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
