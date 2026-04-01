import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Calendar03Icon,
  File02Icon,
  Link01Icon,
  DatabaseIcon,
  Pdf01Icon,
  Mic01Icon,
  Image01Icon,
} from 'hugeicons-react';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Spinner } from '@/components/ui/spinner';
import type { Document } from '@/types/api';
import { useGetDocument } from '@/features/documents/hooks/use-get-document';
import { Button } from '@/components/ui/button';

type DocumentsViewerModalProps = Document;

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

function getFileIcon(fileName: string) {
  const ext = fileName.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'pdf') return Pdf01Icon;
  if (['mp3', 'wav', 'webm', 'm4a', 'ogg', 'flac'].includes(ext))
    return Mic01Icon;
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext))
    return Image01Icon;
  return File02Icon;
}

export const DocumentsViewerModal = NiceModal.create(
  (document: DocumentsViewerModalProps) => {
    const {
      data: fetchedDocument,
      isLoading,
      isError,
    } = useGetDocument({
      id: document._id,
    });
    const { visible, remove } = useModal();

    const doc = (fetchedDocument as any)?.data || fetchedDocument;
    const currentDoc = doc || document;
    const title = currentDoc?.fileName || 'Documento';
    const Icon = getFileIcon(title);

    return (
      <Dialog open={visible} onOpenChange={remove}>
        <DialogContent className='max-w-2xl max-h-[85vh] flex flex-col'>
          <DialogHeader className='pr-8'>
            <DialogTitle className='flex items-start gap-2 text-base font-semibold'>
              <Icon className='h-5 w-5 shrink-0 text-primary mt-0.5' />
              <span className='break-all line-clamp-2 sm:line-clamp-none'>
                {title}
              </span>
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className='flex-1 pr-4 -mr-4 min-h-[200px]'>
            <div className='flex flex-col gap-4'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border border-border/50 bg-muted/30'>
                <div className='flex items-center gap-2 text-sm'>
                  <Calendar03Icon className='size-4 text-muted-foreground' />
                  <span className='text-muted-foreground'>Upload:</span>
                  <span className='font-medium'>
                    {new Date(currentDoc.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <div className='flex items-center gap-2 text-sm'>
                  <File02Icon className='size-4 text-muted-foreground' />
                  <span className='text-muted-foreground'>Tamanho:</span>
                  <span className='font-medium'>
                    {formatBytes(currentDoc.fileSize)}
                  </span>
                </div>
                <div className='flex items-center gap-2 text-sm'>
                  <DatabaseIcon className='size-4 text-muted-foreground' />
                  <span className='text-muted-foreground'>Tipo:</span>
                  <span className='font-medium'>{currentDoc.fileType}</span>
                </div>
                <div className='flex items-center gap-2 text-sm overflow-hidden'>
                  <Link01Icon className='size-4 text-muted-foreground shrink-0' />
                  <a
                    href={currentDoc.fileUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-blue-500 hover:underline truncate'
                  >
                    Abrir arquivo original
                  </a>
                </div>
              </div>

              <div className='rounded-lg bg-muted/50 p-4 text-sm'>
                <h4 className='text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3'>
                  Conteúdo Extraído
                </h4>
                {isLoading ? (
                  <div className='flex items-center justify-center py-10'>
                    <Spinner />
                  </div>
                ) : isError ? (
                  <div className='text-center py-10 text-destructive'>
                    Erro ao carregar o conteúdo do documento.
                  </div>
                ) : doc?.metadata?.temporaryContent ? (
                  <div className='whitespace-pre-wrap leading-relaxed'>
                    {doc.metadata.temporaryContent}
                  </div>
                ) : (
                  <div className='flex flex-col items-center justify-center py-10 gap-3'>
                    <div className='text-center text-muted-foreground italic'>
                      Este documento não possui conteúdo textual extraído.
                    </div>
                    <Button
                      variant='outline'
                      size='sm'
                      onClick={() => window.open(currentDoc.fileUrl, '_blank')}
                    >
                      Baixar Arquivo
                    </Button>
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
