import { File02Icon, NoteIcon } from 'hugeicons-react';
import { cn } from '@/lib/utils';
import { NotesViewerModal } from './notes-viewer-modal';
import { useModal } from '@ebay/nice-modal-react';
import { DocumentsViewerModal } from './documents-viewer-modal';
import type { Document, Note } from '@/types/api';

type AttachmentItem = Document & Note;

type AttachmentsSliderProps = {
  documents: Document[];
  notes: Note[];
  className?: string;
};

export const AttachmentsSlider = ({
  documents,
  notes,
  className,
}: AttachmentsSliderProps) => {
  const attachments: AttachmentItem[] = [...documents, ...notes] as any;

  const notesModal = useModal(NotesViewerModal);
  const documentsModal = useModal(DocumentsViewerModal);

  if (attachments.length === 0) return null;

  return (
    <>
      <div
        className={cn(
          'w-full scrollbar-none outline-none',
          attachments.length > 3
            ? 'overflow-x-auto select-none'
            : 'flex flex-wrap',
          className,
        )}
      >
        <div
          className={cn(
            'flex gap-2 min-w-min flex-nowrap',
            attachments.length > 3 ? 'pb-1' : 'flex-wrap',
          )}
        >
          {attachments.map((item) => {
            const label = item?.fileName || item.title || 'Anexo';
            const truncatedLabel =
              label.length > 20 ? `${label.slice(0, 20)}…` : label;

            return (
              <button
                key={item._id}
                type='button'
                onClick={() =>
                  !!item?.fileName
                    ? documentsModal.show(item as Document)
                    : notesModal.show(item as Note)
                }
                className={cn(
                  'shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium w-fit',
                  'bg-muted/80 hover:bg-muted text-muted-foreground hover:text-foreground',
                  'transition-colors cursor-pointer border border-border/50 whitespace-nowrap',
                )}
                title={label}
              >
                {item?.fileName ? (
                  <File02Icon className='h-3.5 w-3.5 shrink-0' />
                ) : (
                  <NoteIcon className='h-3.5 w-3.5 shrink-0' />
                )}
                <span className='truncate max-w-[120px]'>{truncatedLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
