import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  NoteIcon,
  Calendar03Icon,
  UserIcon,
  ArrowRight01Icon,
} from 'hugeicons-react';
import { MarkdownRenderer } from '../chat-interface/markdown-renderer';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useGetNote } from '@/features/notes/api/use-get-note';
import { Spinner } from '@/components/ui/spinner';
import type { Note } from '@/types/api';
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';

type NotesViewerModalProps = Note;

export const NotesViewerModal = NiceModal.create(
  (note: NotesViewerModalProps) => {
    const { data: fetchedNote, isLoading, isError } = useGetNote(note._id);
    const { visible, remove } = useModal();

    const currentNote = (fetchedNote as any)?.data || fetchedNote || note;
    const title = currentNote.title || 'Resumo';

    const handleGoToNote = () => {
      if (currentNote.createdBy?.studentId) {
        remove();
        window.location.href = paths.student.notes.getHref(
          currentNote.createdBy.studentId,
          currentNote._id,
        );
      }
    };

    return (
      <Dialog open={visible} onOpenChange={remove}>
        <DialogContent className='max-w-2xl max-h-[85vh] flex flex-col'>
          <DialogHeader className='pr-8'>
            <div className='flex items-center justify-between gap-4'>
              <DialogTitle className='flex items-start gap-2 text-base font-semibold truncate'>
                <NoteIcon className='h-5 w-5 shrink-0 text-amber-500 mt-0.5' />
                <span className='truncate'>{title}</span>
              </DialogTitle>
              {currentNote.createdBy?.studentId && (
                <Button
                  variant='outline'
                  size='sm'
                  className='h-8 text-xs shrink-0 px-3 flex flex-row items-center gap-1.5 whitespace-nowrap overflow-visible'
                  onClick={handleGoToNote}
                >
                  <span className='hidden sm:inline-block'>Ir para nota</span>
                  <span className='sm:hidden inline-block'>Ver nota</span>
                  <ArrowRight01Icon className='size-3.5 shrink-0 inline-block' />
                </Button>
              )}
            </div>
          </DialogHeader>

          <ScrollArea className='flex-1 pr-4 -mr-4 min-h-[200px]'>
            <div className='flex flex-col gap-4'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border border-border/50 bg-muted/30'>
                <div className='flex items-center gap-2 text-sm'>
                  <Calendar03Icon className='size-4 text-muted-foreground' />
                  <span className='text-muted-foreground'>Criada em:</span>
                  <span className='font-medium'>
                    {new Date(currentNote.createdAt).toLocaleDateString(
                      'pt-BR',
                    )}
                  </span>
                </div>
                {currentNote.createdBy?.fullName && (
                  <div className='flex items-center gap-2 text-sm'>
                    <UserIcon className='size-4 text-muted-foreground' />
                    <span className='text-muted-foreground'>Autor:</span>
                    <span className='font-medium'>
                      {currentNote.createdBy.fullName}
                    </span>
                  </div>
                )}
              </div>

              <div className='rounded-lg bg-muted/50 p-4 text-sm'>
                <h4 className='text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3'>
                  Conteúdo da Nota
                </h4>
                {isLoading ? (
                  <div className='flex items-center justify-center py-10'>
                    <Spinner />
                  </div>
                ) : isError ? (
                  <div className='text-center py-10 text-destructive'>
                    Erro ao carregar o conteúdo da nota.
                  </div>
                ) : currentNote.content ? (
                  <div className='prose prose-sm dark:prose-invert max-w-none'>
                    <MarkdownRenderer
                      content={currentNote.content}
                      className='text-sm'
                    />
                  </div>
                ) : (
                  <div className='text-center py-10 text-muted-foreground italic'>
                    Esta nota não possui conteúdo.
                  </div>
                )}
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    );
  },
);
